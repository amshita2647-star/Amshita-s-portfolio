'use client'

import { motion } from 'motion/react'
import { Cpu } from 'lucide-react'
import { techStack } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

export function TechStackWidget() {
  return (
    <WidgetCard className="md:col-span-2 lg:col-span-3" delay={0.05}>
      <div className="mb-5 flex items-center gap-2 text-muted-foreground">
        <Cpu className="size-4 text-primary" />
        <h3 className="font-mono text-xs uppercase tracking-widest">Tech Stack & Core Fundamentals</h3>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {Object.entries(techStack).map(([category, skills]) => (
          <div key={category}>
            <p className="mb-3 text-sm font-semibold text-foreground">{category}</p>
            <div className="space-y-3">
              {skills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{skill.name}</span>
                    <span className="font-mono text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-emerald"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + i * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  )
}
