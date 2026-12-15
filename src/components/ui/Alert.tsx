import type { ReactNode } from 'react'
import {
  CircleCheck,
  CircleX,
  TriangleAlert,
  Info,
  X,
} from 'lucide-react'

type AlertVariant = 'success' | 'error' | 'warning' | 'info'

interface AlertProps {
  variant?: AlertVariant
  title?: string
  children?: ReactNode
  onClose?: () => void
  className?: string
}

const variants = {
  success: {
    styles: 'border-green-200 bg-green-50 text-green-800',
    icon: CircleCheck,
  },
  error: {
    styles: 'border-red-200 bg-red-50 text-red-800',
    icon: CircleX,
  },
  warning: {
    styles: 'border-amber-200 bg-amber-50 text-amber-800',
    icon: TriangleAlert,
  },
  info: {
    styles: 'border-blue-200 bg-blue-50 text-blue-800',
    icon: Info,
  },
}

export default function Alert({
  variant = 'info',
  title,
  children,
  onClose,
  className = '',
}: AlertProps) {
  const config = variants[variant]
  const Icon = config.icon

  return (
    <div
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      className={`
        flex items-start gap-3 rounded-lg border p-4
        ${config.styles}
        ${className}
      `}
    >
      <Icon
        size={20}
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      />

      <div className="min-w-0 flex-1">

        {title && (
          <h3 className="text-sm font-bold">
            {title}
          </h3>
        )}

        {children && (
          <div className={`text-sm leading-6 ${title ? 'mt-1' : ''}`}>
            {children}
          </div>
        )}

      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق التنبيه"
          className="shrink-0 rounded p-1 hover:bg-black/5"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}