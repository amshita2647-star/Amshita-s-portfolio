'use client'

import { Award, BadgeCheck, Clock } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { WidgetCard } from './widget-card'

export function CertificationsWidget() {
  return (
    <WidgetCard className="md:col-span-2 lg:col-span-4" delay={0.05}>
      <div className="mb-5 flex items-center gap-2 text-muted-foreground">
        <Award className="size-4 text-primary" />
        <h3 className="font-mono text-xs uppercase tracking-widest">
          Certifications & Professional Programs
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => {
          const verified = cert.status === 'Verified'
          return (
            <div
              key={cert.title}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-secondary/40 p-4 transition-colors hover:border-primary/40"
            >
              <div>
                <p className="font-semibold leading-snug text-foreground">{cert.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">Issued by {cert.issuer}</p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                  verified
                    ? 'border-emerald/30 bg-emerald/10 text-emerald'
                    : 'border-primary/30 bg-primary/10 text-primary'
                }`}
              >
                {verified ? <BadgeCheck className="size-3.5" /> : <Clock className="size-3.5" />}
                {cert.status}
              </span>
            </div>
          )
        })}
      </div>
    </WidgetCard>
  )
}
