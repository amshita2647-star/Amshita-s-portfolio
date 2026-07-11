'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, Sparkles } from 'lucide-react'
import { profile, typewriterWords } from '@/lib/portfolio-data'

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
          )
        },
        deleting ? 40 : 75,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words])

  return text
}

export function Hero() {
  const typed = useTypewriter(typewriterWords)

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      {/* ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-emerald/15 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
        >
          <Sparkles className="size-3.5 text-primary" />
          Open to Summer 2026 Internships
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-balance text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m <span className="text-primary text-glow-blue">{profile.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          A dedicated {profile.affiliation.toLowerCase()} at {profile.college}, focused on building
          robust, optimized software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 flex h-8 items-center font-mono text-base text-emerald md:text-lg"
        >
          <span className="text-muted-foreground">{'> '}</span>
          <span className="ml-2">{typed}</span>
          <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-emerald" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#dashboard"
            className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_-4px_var(--primary)] hover:brightness-110"
          >
            View Dashboard
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/40 px-6 py-3 font-medium text-foreground backdrop-blur transition-colors hover:bg-card"
          >
            See Projects
          </a>
        </motion.div>
      </div>
    </section>
  )
}
