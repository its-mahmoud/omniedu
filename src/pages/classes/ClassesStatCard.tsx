import type { ReactNode } from 'react'

interface ClassesStatCardProps {
  title: string
  value: string | number
  unit: string
  note: string
  noteIcon: ReactNode
  icon: ReactNode
  featured?: boolean
}

export default function ClassesStatCard({
  title,
  value,
  unit,
  note,
  noteIcon,
  icon,
  featured = false,
}: ClassesStatCardProps) {
  // The featured card is green with navy text, like the design reference.
  if (featured) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-brand bg-brand p-5 shadow-md">
        <div>
          <span className="text-sm font-semibold text-navy">
            {title}
          </span>

          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-navy">{value}</span>
            <span className="text-xs font-medium text-navy/80">{unit}</span>
          </div>

          <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-navy">
            {noteIcon}
            <span>{note}</span>
          </div>
        </div>

        <div className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-white/20 text-navy">
          {icon}
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-card p-5 shadow-card">
      <div>
        <span className="text-sm font-medium text-muted">
          {title}
        </span>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-ink">{value}</span>
          <span className="text-xs text-muted">{unit}</span>
        </div>

        <div className="mt-2 flex items-center gap-1 text-xs text-brand-dark">
          {noteIcon}
          <span>{note}</span>
        </div>
      </div>

      <div className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-chip text-ink">
        {icon}
      </div>
    </div>
  )
}