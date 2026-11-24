import { useId, type ReactNode } from 'react'

interface CardProps {
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
  id?: string
}

export default function Card({
  title,
  description,
  action,
  children,
  className = '',
  contentClassName = '',
  id,
}: CardProps) {
  const titleId = useId()

  return (
    <section
      id={id}
      aria-labelledby={title ? titleId : undefined}
      className={`
        min-w-0 rounded-xl border border-line
        bg-card shadow-card
        ${className}
      `}
    >
      {(title || description || action) && (
        <header className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
          <div className="min-w-0">
            {title && (
              <h2 id={titleId} className="text-base font-bold text-ink">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-xs leading-5 text-muted">
                {description}
              </p>
            )}
          </div>

          {action}
        </header>
      )}

      <div className={`p-5 ${contentClassName}`}>
        {children}
      </div>
    </section>
  )
}