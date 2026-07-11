'use client'

import { motion } from 'motion/react'
import { ShieldCheck } from 'lucide-react'
import { readiness } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ReadinessWidget() {
  const progress = readiness.percent / 100
  const offset = CIRCUMFERENCE * (1 - progress)

  return (
    <WidgetCard className="lg:col-span-2" delay={0.1}>
      <div className="mb-4 flex items-center gap-2 text-muted-foreground">
        <ShieldCheck className="size-4 text-emerald" />
        <h3 className="font-mono text-xs uppercase tracking-widest">Reliability Check</h3>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative shrink-0">
          <svg width="128" height="128" viewBox="0 0 128 128" className="-rotate-90">
            <circle
              cx="64"
              cy="64"
              r={RADIUS}
              fill="none"
              stroke="var(--secondary)"
              strokeWidth="10"
            />
            <motion.circle
              cx="64"
              cy="64"
              r={RADIUS}
              fill="none"
              stroke="var(--emerald)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-emerald">{readiness.percent}%</span>
            <span className="text-xs text-muted-foreground">{readiness.label}</span>
          </div>
        </div>

        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-sm font-semibold text-emerald">
            <span className="size-2 rounded-full bg-emerald" />
            Status: {readiness.status}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Strong grasp of core fundamentals and consistent, dependable delivery — ready to
            contribute in a professional engineering team.
          </p>
        </div>
      </div>
    </WidgetCard>
  )
}
