import { useState } from 'react'
import { UserRound } from 'lucide-react'

interface AvatarProps {
  name?: string
  src?: string | null
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
  xl: 'size-16 text-xl',
}

export default function Avatar({
  name,
  src,
  size = 'md',
  className = '',
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  let initials = ''

  if (name && name.trim()) {
    const words = name.trim().split(/\s+/)

    initials = words[0][0]

    if (words.length > 1) {
      initials += words[1][0]
    }

    initials = initials.toUpperCase()
  }

  const showImage = Boolean(src && failedSrc !== src)

  return (
    <div
      role="img"
      aria-label={name || 'صورة المستخدم'}
      className={`
        inline-flex shrink-0 items-center justify-center
        overflow-hidden rounded-full
        bg-chip font-bold text-muted
        ${sizes[size]}
        ${className}
      `}
    >
      {showImage && (
        <img
          src={src ?? ''}
          alt=""
          className="size-full object-cover"
          onError={() => setFailedSrc(src ?? null)}
        />
      )}

      {!showImage && initials && (
        <span aria-hidden="true">{initials}</span>
      )}

      {!showImage && !initials && (
        <UserRound
          aria-hidden="true"
          className="size-1/2"
        />
      )}
    </div>
  )
}