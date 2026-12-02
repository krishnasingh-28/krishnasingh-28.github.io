'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function FlowDiagram({
  stages,
  compact = false,
}: {
  stages: string[]
  compact?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  // Connector width in px (w-5 / w-8 below). The pulse travels from -10% to 110% of it
  // via transform, which never triggers a page layout (animating `left` did, every frame).
  const track = compact ? 20 : 32
  const from = -0.1 * track
  const to = 1.1 * track

  return (
    <div ref={ref} className="flex flex-wrap items-center gap-x-1 gap-y-3">
      {stages.map((stage, i) => (
        <div key={stage} className="flex items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ delay: i * 0.12, duration: 0.4 }}
            className={`relative rounded-lg border border-gold/25 bg-card/60 font-mono text-foreground/85 ${
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
            }`}
          >
            {stage}
          </motion.div>

          {i < stages.length - 1 && (
            <div className={`relative mx-1 h-px overflow-hidden bg-border ${compact ? 'w-5' : 'w-8'}`}>
              <motion.span
                className="absolute inset-y-0 left-0 w-2 rounded-full bg-gold"
                initial={{ x: from }}
                // only pulse while the diagram is on screen
                animate={inView ? { x: [from, to] } : { x: from }}
                transition={
                  inView
                    ? { repeat: Infinity, duration: 1.6, delay: i * 0.3, ease: 'easeInOut' }
                    : { duration: 0 }
                }
              />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
