'use client'

import { motion } from 'motion/react'
import { Code2 } from 'lucide-react'
import { problemSolving } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ProblemSolvingWidget() {
  const { totalSolved, milestone, platforms } = problemSolving
  const progress = totalSolved / milestone
  const offset = CIRCUMFERENCE * (1 - progress)

  return (
    <WidgetCard className="lg:col-span-2" delay={0.05}>
      <div className="mb-4 flex items-center gap-2 text-muted-foreground">
        <Code2 className="size-4 text-primary" />
        <h3 className="font-mono text-xs uppercase tracking-widest">Problem Solving</h3>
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
              stroke="var(--primary)"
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
            <span className="text-3xl font-bold text-glow-blue">{totalSolved}</span>
            <span className="text-xs text-muted-foreground">solved</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          {platforms.map((p) => (
            <div key={p.name} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{p.name}</span>
              <span className={p.color === 'emerald' ? 'font-semibold text-emerald' : 'font-semibold text-primary'}>
                {p.solved}
              </span>
            </div>
          ))}
          <div className="border-t border-border pt-3">
            <p className="text-xs text-muted-foreground">
              Next milestone:{' '}
              <span className="font-mono text-foreground">
                {totalSolved}/{milestone}
              </span>
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                whileInView={{ width: `${progress * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>
    </WidgetCard>
  )
}
