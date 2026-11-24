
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
    <section className={`w-full bg-navy ${className}`}>
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 md:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>
            {breadcrumb && (
              <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                {breadcrumb}
              </div>
            )}

            <h1 className="text-2xl font-bold text-white md:text-3xl">
              {title}
            </h1>

            {description && (
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
                {description}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {actions}
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
