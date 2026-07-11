'use client'

import { motion } from 'motion/react'
import { Users } from 'lucide-react'
import { adaptabilitySkills } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

export function AdaptabilityWidget() {
  return (
    <WidgetCard className="lg:col-span-1 md:col-span-2" delay={0.1}>
      <div className="mb-5 flex items-center gap-2 text-muted-foreground">
        <Users className="size-4 text-purple" />
        <h3 className="font-mono text-xs uppercase tracking-widest">Workplace Adaptability</h3>
      </div>

      <div className="space-y-5">
        {adaptabilitySkills.map((skill, i) => (
          <div key={skill.name}>
            <p className="text-sm font-semibold text-foreground">{skill.name}</p>
            <p className="mb-2 text-xs leading-relaxed text-muted-foreground">{skill.description}</p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-purple"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12 }}
              />
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  )
}
