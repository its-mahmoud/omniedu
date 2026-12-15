import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
  className?: string
}

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-xl',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  className = '',
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog || !open) return

    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={(event) => {
        event.preventDefault()

        if (closeOnEscape) {
          onClose()
        }
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) {
          onClose()
        }
      }}
      className={`
        fixed inset-0 m-auto
        w-[calc(100%-2rem)]
        max-h-[90dvh] overflow-hidden
        rounded-2xl border border-line
        bg-card p-0 text-ink shadow-2xl
        backdrop:bg-black/40 backdrop:backdrop-blur-sm
        open:animate-modal-in
        ${sizes[size]}
        ${className}
      `}
    >
      <div className="flex max-h-[90dvh] flex-col">

        {/* Modal Header */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-surface/50 px-6 py-5">
          <div>
            <h2
              id={`${id}-title`}
              className="text-xl font-bold text-ink"
            >
              {title}
            </h2>

            {description && (
              <p
                id={`${id}-description`}
                className="mt-0.5 text-xs text-muted"
              >
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            aria-label="إغلاق"
            onClick={onClose}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-chip hover:text-ink"
          >
            <X size={20} />
          </button>
        </header>

        {/* Modal Body */}
        <div className="min-h-0 overflow-y-auto p-6">
          {children}

          {/* Modal Footer */}
          {footer && (
            <footer className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
              {footer}
            </footer>
          )}
        </div>

      </div>
    </dialog>
  )
}