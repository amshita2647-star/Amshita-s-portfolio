'use client'

import { motion } from 'motion/react'
import { WelcomeWidget } from './welcome-widget'
import { ProblemSolvingWidget } from './problem-solving-widget'
import { ReadinessWidget } from './readiness-widget'
import { TechStackWidget } from './tech-stack-widget'
import { AdaptabilityWidget } from './adaptability-widget'
import { CertificationsWidget } from './certifications-widget'

export function Dashboard() {
  return (
    <section id="dashboard" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-sm text-primary">01 // Overview</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Who am I?
          </h2>
          <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {
              "I'm a curious learner at heart — someone who genuinely enjoys figuring out how things work and turning that curiosity into real skills. I'm constantly improving, taking on new challenges, and pushing myself to grow a little every day. This dashboard is a living snapshot of that journey."
            }
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <WelcomeWidget />
          <ProblemSolvingWidget />
          <ReadinessWidget />
          <TechStackWidget />
          <AdaptabilityWidget />
          <CertificationsWidget />
        </motion.div>
      </div>
    </section>
  )
}
