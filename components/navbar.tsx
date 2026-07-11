'use client'

import { motion } from 'motion/react'
import { Terminal } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

const nav = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 px-6 pt-4"
    >
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-border px-5 py-3">
        <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold">
          <Terminal className="size-4 text-primary" />
          {profile.name}
        </a>
        <div className="flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  )
}
