import { Search, X } from 'lucide-react'
import Input from '../ui/Input'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'ابحث هنا...',
  className = '',
  disabled = false,
}: SearchBarProps) {
  return (
    <div className={`relative w-full ${className}`}>

      <Input
        type="text"
        aria-label={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        icon={<Search size={18} />}
        disabled={disabled}
        className="pe-10"
      />

      {value && !disabled && (
        <button
          type="button"
          aria-label="مسح البحث"
          onClick={() => onChange('')}
          className="
            absolute end-3 top-1/2 -translate-y-1/2
            rounded p-1 text-muted hover:text-ink
          "
        >
          <X size={16} />
        </button>
      )}

    </div>
  )
}