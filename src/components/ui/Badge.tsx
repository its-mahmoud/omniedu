import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'neutral'
  className?: string
}

const variants = {
  success: 'bg-brand/15 text-brand-dark',
  danger: 'bg-red-100 text-error',
  warning: 'bg-amber-100 text-amber-800',
  info: 'bg-blue-100 text-blue-700',
  neutral: 'bg-chip text-muted',
}

export default function Badge({
  children,
  variant = 'neutral',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center
        rounded px-2 py-0.5
        text-xs font-bold
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}