import { useId } from 'react'
import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

export default function Textarea({
  label,
  error,
  helperText,
  id,
  required,
  rows = 4,
  className = '',
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const messageId = `${textareaId}-message`

  return (
    <div className="flex w-full flex-col gap-1.5">

      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-semibold text-ink"
        >
          {label}
          {required && <span className="ms-1 text-error">*</span>}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        required={required}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error || helperText ? messageId : undefined
        }
        className={`
          w-full resize-y rounded-lg border bg-input
          px-3 py-2.5 text-sm leading-6 text-ink
          outline-none transition-colors
          placeholder:text-muted
          disabled:cursor-not-allowed disabled:opacity-50
          ${
            error
              ? 'border-error focus:border-error'
              : 'border-line focus:border-brand'
          }
          ${className}
        `}
      />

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