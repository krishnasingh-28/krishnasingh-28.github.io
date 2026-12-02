'use client'

import { useEffect, useRef, type RefObject } from 'react'

const ROWS = 7
/** Number of body segments, head included. */
const LENGTH = 7
/** Time to move one cell. */
const STEP_MS = 120
/** Pause off-screen between laps while the eaten days fade back in. */
const REST_MS = 1100

type Cell = { c: number; r: number }
const DIRS: [number, number][] = [
  [1, 0],
  [0, 1],
  [0, -1],
  [-1, 0],
]

/** Gold, bright at the head and deepening toward the tail. */
const segmentStyle = (k: number) => {
  const f = k / (LENGTH - 1)
  return {
    background: `oklch(${0.9 - f * 0.3} ${0.15 - f * 0.06} ${88 - f * 6})`,
    scale: 1 - f * 0.45,
  }
}

/**
 * A gold snake that slithers over the contribution heatmap and eats the days with
 * contributions, then leaves on the right; the days fade back in and it starts again.
 *
 * Rendered as an overlay on top of `gridRef` (the heatmap grid, one child per day,
 * laid out in columns of 7). Segments move with transforms only, eaten days are
 * marked with a CSS class, and the loop runs only while the grid is on screen and
 * not being hovered (hovering reveals the real data). Where the grid scrolls
 * sideways (phones), its scroller pans to follow the head. Skipped for reduced motion.
 */
export function ContributionSnake({
  gridRef,
  levels,
}: {
  gridRef: RefObject<HTMLDivElement | null>
  /** Contribution level per grid cell, in grid order (0 = none). */
  levels: number[]
}) {
  const layerRef = useRef<HTMLDivElement>(null)
  const segRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const grid = gridRef.current
    const layer = layerRef.current
    const wrap = layer?.parentElement
    if (!grid || !layer || !wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const count = levels.length
    const cols = Math.ceil(count / ROWS)
    const idx = (p: Cell) => p.c * ROWS + p.r
    const onGrid = (p: Cell) =>
      p.c >= 0 && p.c < cols && p.r >= 0 && p.r < ROWS && idx(p) < count

    // Measure the real cell size and spacing so the snake lines up at any font size.
    let ox = 0
    let oy = 0
    let pitchX = 14
    let pitchY = 14
    let cellSize = 10
    const measure = () => {
      const first = grid.children[0] as HTMLElement | undefined
      const below = grid.children[1] as HTMLElement | undefined
      const right = grid.children[ROWS] as HTMLElement | undefined
      if (!first) return
      ox = first.offsetLeft
      oy = first.offsetTop
      if (below) pitchY = below.offsetTop - first.offsetTop
      if (right) pitchX = right.offsetLeft - first.offsetLeft
      cellSize = first.offsetWidth
      const size = `${cellSize}px`
      segRefs.current.forEach((el) => {
        if (el) {
          el.style.width = size
          el.style.height = size
        }
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(grid)

    // ── eaten days ──
    const eaten = new Set<number>()
    const eat = (i: number) => {
      eaten.add(i)
      grid.children[i]?.classList.add('is-eaten')
    }
    const restore = () => {
      eaten.forEach((i) => grid.children[i]?.classList.remove('is-eaten'))
      eaten.clear()
    }

    // ── snake state ── (off-grid cells are allowed: it slides in from the left
    // and out to the right, clipped by the layer)
    const spawn = (): Cell[] => {
      const r = Math.floor(Math.random() * ROWS)
      return Array.from({ length: LENGTH }, (_, k) => ({ c: -1 - k, r }))
    }
    let body = spawn()
    let prev = body
    let phase: 'hunt' | 'exit' | 'rest' = 'hunt'
    let restUntil = 0

    /** First step of a shortest path from `from` to any cell matching `isGoal`. */
    const firstStep = (from: Cell, isGoal: (p: Cell) => boolean, blocked: Set<number>) => {
      const start = idx(from)
      const came = new Map<number, number>([[start, -1]])
      const queue: Cell[] = [from]
      for (let q = 0; q < queue.length; q++) {
        const cur = queue[q]
        if (q > 0 && isGoal(cur)) {
          let k = idx(cur)
          while (came.get(k) !== start) k = came.get(k)!
          return { c: Math.floor(k / ROWS), r: k % ROWS }
        }
        for (const [dc, dr] of DIRS) {
          const n = { c: cur.c + dc, r: cur.r + dr }
          if (!onGrid(n)) continue
          const k = idx(n)
          if (came.has(k) || blocked.has(k)) continue
          came.set(k, idx(cur))
          queue.push(n)
        }
      }
      return null
    }
    /** Path toward a goal, steering around its own body when it can. */
    const seek = (isGoal: (p: Cell) => boolean) => {
      const head = body[0]
      const blocked = new Set(body.slice(1, -1).filter(onGrid).map(idx))
      return firstStep(head, isGoal, blocked) ?? firstStep(head, isGoal, new Set())
    }

    const step = (now: number) => {
      // Settle the previous move first. A step that doesn't move must leave the snake
      // still; otherwise draw() replays the last move every step, which made the tail
      // flick in and out at the right edge between laps.
      prev = body
      if (phase === 'rest') {
        // Between laps the snake is gone: hide it once its exit glide has finished.
        layer.style.visibility = 'hidden'
        if (now < restUntil) return
        body = spawn()
        prev = body
        phase = 'hunt'
        layer.style.visibility = ''
        return
      }

      const head = body[0]
      let next: Cell | null = null
      if (!onGrid(head)) {
        next = { c: head.c + 1, r: head.r } // sliding in, or out after the last column
      } else {
        if (phase === 'hunt') {
          const food = new Set<number>()
          levels.forEach((l, i) => {
            if (l > 0 && !eaten.has(i)) food.add(i)
          })
          if (food.size) next = seek((p) => food.has(idx(p)))
          else phase = 'exit'
        }
        if (phase === 'exit') {
          next =
            head.c >= cols - 1
              ? { c: head.c + 1, r: head.r }
              : (seek((p) => p.c === cols - 1) ?? { c: head.c + 1, r: head.r })
        }
      }
      if (!next) return

      body = [next, ...body.slice(0, -1)]
      if (onGrid(next) && levels[idx(next)] > 0 && !eaten.has(idx(next))) eat(idx(next))

      if (phase === 'exit' && body.every((p) => p.c >= cols)) {
        phase = 'rest'
        restUntil = now + REST_MS
        restore()
      }
    }

    /** Positions every segment; returns the head's centre x within the grid. */
    const draw = (t: number) => {
      let headX = 0
      for (let k = 0; k < LENGTH; k++) {
        const a = prev[k] ?? body[k]
        const b = body[k]
        const x = ox + (a.c + (b.c - a.c) * t) * pitchX
        const y = oy + (a.r + (b.r - a.r) * t) * pitchY
        if (k === 0) headX = x + cellSize / 2
        const el = segRefs.current[k]
        if (el) el.style.transform = `translate(${x}px, ${y}px) scale(${segmentStyle(k).scale})`
      }
      return headX
    }

    // ── camera: on phones the grid is wider than the screen and scrolls sideways,
    // so pan it to keep the head in the middle of the view. A swipe by the visitor
    // takes over, and the camera resumes a few seconds after they let go. ──
    const scroller = wrap.parentElement
    let camX = scroller?.scrollLeft ?? 0
    let handsOffUntil = 0
    let lastFrame = 0
    const follow = (now: number, headX: number) => {
      if (!scroller) return
      const view = scroller.clientWidth
      const max = scroller.scrollWidth - view
      if (max <= 1 || now < handsOffUntil) {
        camX = scroller.scrollLeft
        return
      }
      // between laps, head back to the start so the next entrance is on screen
      let target = phase === 'rest' ? 0 : camX
      if (phase !== 'rest') {
        if (headX - camX < view * 0.3) target = headX - view * 0.3
        else if (headX - camX > view * 0.7) target = headX - view * 0.7
      }
      target = Math.min(max, Math.max(0, target))
      const dt = Math.min(0.05, (now - lastFrame) / 1000)
      camX += (target - camX) * (1 - Math.exp(-dt * 5))
      if (Math.abs(scroller.scrollLeft - camX) >= 0.5) scroller.scrollLeft = camX
    }
    const handsOff = () => {
      handsOffUntil = performance.now() + 3000
    }
    scroller?.addEventListener('touchstart', handsOff, { passive: true })
    scroller?.addEventListener('wheel', handsOff, { passive: true })
    scroller?.addEventListener('pointerdown', handsOff)

    // ── loop: only while on screen and not being hovered ──
    let raf = 0
    let last = 0
    let visible = false
    let peeking = false
    const frame = (now: number) => {
      if (!last || now - last > 1000) last = now - STEP_MS // resume without a burst of catch-up steps
      while (now - last >= STEP_MS) {
        step(now)
        last += STEP_MS
      }
      follow(now, draw((now - last) / STEP_MS))
      lastFrame = now
      raf = requestAnimationFrame(frame)
    }
    const sync = () => {
      const run = visible && !peeking
      if (run && !raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      } else if (!run && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(wrap)

    // Hovering the grid shows the real data: eaten days come back and the snake hides.
    const peek = (on: boolean) => () => {
      peeking = on
      wrap.classList.toggle('is-peeking', on)
      sync()
    }
    const onEnter = peek(true)
    const onLeave = peek(false)
    wrap.addEventListener('pointerenter', onEnter)
    wrap.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      wrap.removeEventListener('pointerenter', onEnter)
      wrap.removeEventListener('pointerleave', onLeave)
      scroller?.removeEventListener('touchstart', handsOff)
      scroller?.removeEventListener('wheel', handsOff)
      scroller?.removeEventListener('pointerdown', handsOff)
      wrap.classList.remove('is-peeking')
      layer.style.visibility = ''
      restore()
    }
  }, [gridRef, levels])

  return (
    <div ref={layerRef} className="snake-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: LENGTH }, (_, k) => {
        const { background } = segmentStyle(k)
        return (
          <span
            key={k}
            ref={(el) => {
              segRefs.current[k] = el
            }}
            className="absolute left-0 top-0 h-2.5 w-2.5 rounded-[3px] will-change-transform"
            style={{
              background,
              zIndex: LENGTH - k,
              // parked out of view until the loop places it
              transform: 'translate(-100px, 0)',
              boxShadow: k === 0 ? '0 0 10px oklch(0.85 0.14 85 / 0.75)' : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
