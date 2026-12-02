'use client'

import { useEffect, useRef, useState } from 'react'
import { loaderModules } from '@/lib/portfolio-data'

/** Never show the loader for less than this (ms since navigation start), so it doesn't just flash. */
const MIN_VISIBLE_MS = 1000
/** Don't hold the page back for web fonts longer than this. */
const FONT_WAIT_CAP_MS = 1200
/** "System Ready" beat before fading out. */
const HOLD_MS = 250
/** Must match the `.loader` opacity transition in globals.css. */
const FADE_MS = 350
/** Seconds each module spends "loading"; must match loader-dot-on / loader-blip in globals.css. */
const STEP_S = 0.42

type Phase = 'loading' | 'done' | 'leaving'

/**
 * Intro loader. Its progress is pure CSS (see globals.css), so it is visible and
 * moving from the first paint instead of sitting at 0% until JavaScript loads.
 * It finishes as soon as the page is actually ready (hydrated + fonts), not on a
 * fixed timer.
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

    ;(async () => {
      await Promise.all([
        wait(Math.max(0, MIN_VISIBLE_MS - performance.now())),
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
            const on = 0.15 + i * STEP_S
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
            <div className="loader-bar h-full w-full bg-gold" />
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
