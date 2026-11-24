import { LoaderCircle } from 'lucide-react'

type SpinnerSize = 'sm' | 'md' | 'lg'

interface LoadingSpinnerProps {
  size?: SpinnerSize
  label?: string
  fullPage?: boolean
  className?: string
}

const sizes: Record<SpinnerSize, number> = {
  sm: 16,
  md: 24,
  lg: 40,
}

export default function LoadingSpinner({
  size = 'md',
  label,
  fullPage = false,
  className = '',
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      className={`
        flex flex-col items-center justify-center gap-3
        ${fullPage ? 'min-h-screen' : ''}
        ${className}
      `}
    >
      <LoaderCircle
        size={sizes[size]}
        aria-hidden="true"
        className="animate-spin text-brand-dark"
      />

      {label ? (
        <p className="text-sm text-muted">{label}</p>
      ) : (
        <span className="sr-only">جاري التحميل</span>
      )}
    </div>
  )
}