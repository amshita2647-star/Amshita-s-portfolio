'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, Grid2X2, Database } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { GithubIcon } from './brand-icons'
import { Reveal } from './reveal'

const icons = [Grid2X2, Database]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <p className="font-mono text-sm text-primary">02 // Work</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Systems engineered from the ground up with a focus on clean design and performance.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.a
                key={project.title}
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass group relative flex flex-col overflow-hidden rounded-2xl border border-border p-7 transition-colors hover:border-primary/40"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Icon className="size-6" />
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <span className="rounded-md bg-emerald/10 px-2 py-0.5 font-mono text-xs text-emerald">
                    {project.language}
                  </span>
                </div>

                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                    <GithubIcon className="size-4" />
                    Repository
                  </span>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
