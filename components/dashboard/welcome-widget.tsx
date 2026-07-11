'use client'

import { LayoutDashboard, Circle } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

export function WelcomeWidget() {
  return (
    <WidgetCard className="md:col-span-2 lg:col-span-4" interactive={false}>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <LayoutDashboard className="size-6" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Welcome
            </p>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              {profile.name} <span className="text-primary">// Developer Dashboard</span>
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-sm text-emerald sm:self-auto">
          <Circle className="size-2 animate-pulse fill-emerald" />
          Available for Internship
        </div>
      </div>
    </WidgetCard>
  )
}
