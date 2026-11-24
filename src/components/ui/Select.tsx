import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: SelectOption[]
  placeholder?: string
  error?: string
  helperText?: string
}

export default function Select({
  label,
  options,
  placeholder,
  error,
  helperText,
  id,
  required,
  className = '',
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const messageId = `${selectId}-message`

  return (
    <div className="flex w-full flex-col gap-1.5">

      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-semibold text-ink"
        >
          {label}
          {required && <span className="ms-1 text-error">*</span>}
        </label>
      )}

      <div className="relative">

        <select
          {...props}
          id={selectId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error || helperText ? messageId : undefined
          }
          className={`
            min-h-11 w-full appearance-none rounded-lg
            border bg-input py-2.5 ps-3 pe-10
            text-sm text-ink outline-none transition-colors
            disabled:cursor-not-allowed disabled:opacity-50
            ${
              error
                ? 'border-error focus:border-error'
                : 'border-line focus:border-brand'
            }
            ${className}
          `}
        >

          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}

        </select>

        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted"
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