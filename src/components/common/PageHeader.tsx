import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  breadcrumb?: ReactNode
  actions?: ReactNode
  className?: string
}

export default function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  className = '',
}: PageHeaderProps) {
  return (
    <header className={`mb-6 ${className}`}>

      {breadcrumb && (
        <nav
          aria-label="مسار الصفحة"
          className="mb-3 text-xs text-muted"
        >
          {breadcrumb}
        </nav>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-ink">
            {title}
          </h1>

          {description && (
            <p className="mt-1 text-sm leading-6 text-muted">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}

      </div>

    </header>
  )
}