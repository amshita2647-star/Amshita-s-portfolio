'use client'

import { Mail } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { Reveal } from './reveal'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'GitHub', value: 'View profile', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', value: 'Connect', href: profile.linkedin, Icon: LinkedinIcon },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border p-10 text-center sm:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]"
          />
          <div className="relative">
            <p className="font-mono text-sm text-primary">03 // Contact</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s build something reliable together.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I&apos;m actively seeking a Summer 2026 internship where I can contribute strong
              fundamentals and a dependable work ethic.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {links.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="glass group flex flex-col items-center gap-2 rounded-xl border border-border p-5 transition-all hover:-translate-y-1 hover:border-primary/40"
                >
                  <Icon className="size-5 text-primary transition-transform group-hover:scale-110" />
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {label}
                  </span>
                  <span className="text-sm font-medium text-foreground">{value}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            {profile.name} — {profile.college}
          </p>
          <p className="font-mono text-xs">Built with Next.js &amp; Framer Motion</p>
        </footer>
      </div>
    </section>
  )
}
