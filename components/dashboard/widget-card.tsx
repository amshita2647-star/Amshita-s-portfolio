'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function WidgetCard({
  children,
  className,
  delay = 0,
  interactive = true,
}: {
  children: ReactNode
  className?: string
  delay?: number
  interactive?: boolean
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      }}
      whileHover={interactive ? { y: -4 } : undefined}
      className={cn(
        'glass group relative overflow-hidden rounded-2xl border border-border p-6 transition-colors',
        interactive && 'hover:border-primary/40',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(400px circle at var(--x, 50%) 0%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%)',
        }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}
