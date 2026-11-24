import type { ButtonHTMLAttributes } from 'react'

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
}

export default function IconButton({
  label,
  children,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      title={label}
      className={`
        inline-flex size-10 shrink-0 items-center
        justify-center rounded-lg
        text-muted transition-colors
        hover:bg-chip hover:text-ink
        disabled:cursor-not-allowed disabled:opacity-40
        ${className}
      `}
    >
      {children}
    </button>
  )
}