import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: ReactNode
}

export default function Input({
  label,
  error,
  helperText,
  icon,
  id,
  required,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`

  return (
    <div className="flex w-full flex-col gap-1.5">

      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-semibold text-ink"
        >
          {label}
          {required && <span className="ms-1 text-error">*</span>}
        </label>
      )}

      <div className="relative">

        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-muted"
          >
            {icon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error || helperText ? messageId : undefined
          }
          className={`
            min-h-11 w-full rounded-lg border bg-input
            px-3 py-2.5 text-sm text-ink
            outline-none transition-colors
            placeholder:text-muted
            disabled:cursor-not-allowed disabled:opacity-50
            ${icon ? 'ps-10' : ''}
            ${
              error
                ? 'border-error focus:border-error'
                : 'border-line focus:border-brand'
            }
            ${className}
          `}
        />

      </div>

      {(error || helperText) && (
        <p
          id={messageId}
          className={`text-xs ${error ? 'text-error' : 'text-muted'}`}
        >
          {error || helperText}
        </p>
      )}

    </div>
  )
}