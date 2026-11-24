import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  description?: string
  error?: string
}

export default function Checkbox({
  label,
  description,
  error,
  id,
  disabled,
  className = '',
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const descriptionId = `${checkboxId}-description`
  const errorId = `${checkboxId}-error`
  let describedBy = ''

if (description) {
  describedBy = descriptionId
}

if (error) {
  describedBy += ` ${errorId}`
}

  return (
    <div className="flex flex-col gap-1">

      <label
        htmlFor={checkboxId}
        className={`
          flex items-start gap-3
          ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        `}
      >

        <input
          {...props}
          id={checkboxId}
          type="checkbox"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy.trim() || undefined}
          className={`
            mt-0.5 size-4 shrink-0 rounded
            accent-brand-dark
            disabled:cursor-not-allowed
            ${className}
          `}
        />

        {(label || description) && (
          <div className="flex flex-col gap-1">

            {label && (
              <span className="text-sm font-medium text-ink">
                {label}
              </span>
            )}

            {description && (
              <span
                id={descriptionId}
                className="text-xs text-muted"
              >
                {description}
              </span>
            )}

          </div>
        )}

      </label>

      {error && (
        <p id={errorId} className="text-xs text-error">
          {error}
        </p>
      )}

    </div>
  )
}