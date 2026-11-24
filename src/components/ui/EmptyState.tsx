import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export default function EmptyState({
  title,
  description,
  icon,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`
        flex flex-col items-center justify-center
        px-6 py-12 text-center
        ${className}
      `}
    >
      <div
        aria-hidden="true"
        className="mb-4 flex size-16 items-center justify-center rounded-full bg-chip text-muted"
      >
        {icon ?? <Inbox size={30} />}
      </div>

      <h3 className="text-lg font-bold text-ink">
        {title}
      </h3>

      {description && (
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-5">
          {action}
        </div>
      )}
    </div>
  )
}