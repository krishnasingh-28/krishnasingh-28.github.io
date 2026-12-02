'use client'

import { useEffect, useRef, useState } from 'react'
import { loaderModules } from '@/lib/portfolio-data'

/**
 * Length of the module sequence, counted from when the loader first appeared.
 * Matches the 2.7s bar fill in globals.css; with the hold and fade the intro
 * runs about 3s on every device (longer only if the page isn't ready yet).
 */
const SEQUENCE_MS = 2700
/** Don't hold the page back for web fonts longer than this. */
const FONT_WAIT_CAP_MS = 1200
/** "System Ready" beat before fading out. */
const HOLD_MS = 300
/** Must match the `.loader` opacity transition in globals.css. */
const FADE_MS = 350
/** When the first module starts, in seconds. */
const FIRST_S = 0.2
/** Seconds each module spends "loading"; must match loader-dot-on / loader-blip in globals.css. */
const STEP_S = 0.5

type Phase = 'loading' | 'done' | 'leaving'

/**
 * Intro loader. Its progress is pure CSS (see globals.css), so it is visible and
 * moving from the first paint instead of sitting at 0% until JavaScript loads.
 * It plays a ~3s module sequence, and finishes once that has played and the page
 * is actually ready (hydrated + fonts); until then the last module keeps loading.
 */
export function Loader({
  onReveal,
  onComplete,
}: {
  /** Called as the loader starts fading out; the page should become visible. */
  onReveal: () => void
  /** Called once the fade has finished; the loader can unmount. */
  onComplete: () => void
}) {
  const [phase, setPhase] = useState<Phase>('loading')
  const barRef = useRef<HTMLDivElement>(null)
  const callbacks = useRef({ onReveal, onComplete })
  callbacks.current = { onReveal, onComplete }

  useEffect(() => {
    // Effects only run after hydration, so reaching here means the page is interactive.
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms))
      })

    // The CSS sequence started when the loader was first painted, which on a slow
    // connection is well after navigation start; finish relative to that.
    const fill = barRef.current?.getAnimations?.()[0]
    const shownAt = typeof fill?.startTime === 'number' ? fill.startTime : 0

    ;(async () => {
      await Promise.all([
        wait(Math.max(0, shownAt + SEQUENCE_MS - performance.now())),
        Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(FONT_WAIT_CAP_MS)]),
      ])
      if (cancelled) return
      setPhase('done')
      await wait(HOLD_MS)
      if (cancelled) return
      setPhase('leaving')
      callbacks.current.onReveal()
      await wait(FADE_MS)
      if (!cancelled) callbacks.current.onComplete()
    })()

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div
      className={`loader fixed inset-0 z-[100] flex items-center justify-center bg-background grain${
        phase !== 'loading' ? ' is-done' : ''
      }${phase === 'leaving' ? ' is-leaving' : ''}`}
    >
      <div className="w-full max-w-md px-8">
        <p className="loader-title mb-8 text-center font-mono text-xs uppercase tracking-[0.35em] text-gold">
          {phase === 'loading' ? 'AI System Initializing' : 'System Ready'}
        </p>

        <ul className="space-y-3">
          {loaderModules.map((mod, i) => {
            const on = FIRST_S + i * STEP_S
            return (
              <li
                key={mod.key}
                className="loader-item flex items-center justify-between font-mono text-sm"
                style={{ '--on': `${on}s`, '--done': `${on + STEP_S}s` } as React.CSSProperties}
              >
                <span className="flex items-center gap-3">
                  <span className="loader-dot inline-block h-1.5 w-1.5 rounded-full" />
                  <span className="text-foreground/80">Loading {mod.label}</span>
                </span>
                <span className="relative text-xs text-muted-foreground">
                  <span className="loader-wait absolute right-0">···</span>
                  <span className="loader-ok">OK</span>
                </span>
              </li>
            )
          })}
        </ul>

        <div className="mt-8">
          <div className="h-px w-full overflow-hidden bg-border">
            <div ref={barRef} className="loader-bar h-full w-full bg-gold" />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>modules</span>
            <span className="loader-pct" />
          </div>
        </div>
      </div>
    </div>
  )
}
