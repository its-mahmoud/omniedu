import type { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  icon: ReactNode
  description?: string
  progress?: number
  progressLabel?: string
  className?: string
}

export default function StatCard({
  title,
  value,
  icon,
  description,
  progress,
  progressLabel,
  className = '',
}: StatCardProps) {
  return (
    <div
      className={`
        flex flex-col justify-between
        rounded-xl border border-line bg-card p-5
        shadow-sm transition-shadow hover:shadow-md
        ${className}
      `}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm text-muted">
          {title}
        </span>

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-chip text-ink">
          {icon}
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="text-3xl font-bold leading-none text-ink">
          {value}
        </div>

        {description && (
          <span className="text-xs text-muted">
            {description}
          </span>
        )}
      </div>

      {progress !== undefined && (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-muted">
              {progressLabel}
            </span>

            <span className="font-bold text-ink">
              {progress}%
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}