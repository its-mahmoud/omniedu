import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'

interface LogoProps {
  to?: string
  dark?: boolean
  variant?: 'dashboard' | 'public'
}

export default function Logo({
  to,
  dark = false,
  variant = 'dashboard',
}: LogoProps) {
  if (variant === 'public') {
    return (
      <Link
        to={to || ROUTES.HOME}
        className="group flex shrink-0 items-center gap-3.5"
      >
        <div className="flex size-11 items-center justify-center rounded-xl bg-navy text-brand shadow-md transition-transform group-hover:scale-105">
          <GraduationCap size={26} />
        </div>

        <div className="flex flex-col">
          <span className="flex items-center gap-1 text-2xl font-black leading-none tracking-tight text-navy">
            <span>
              Omni<span className="text-brand-dark">Edu</span>
            </span>
            <span className="size-2 rounded-full bg-brand" />
          </span>

          <span className="mt-1 text-[11px] font-semibold tracking-wider text-muted">
            المنصة التعليمية المتكاملة
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={to || ROUTES.APPS}
      className="flex shrink-0 items-center gap-3"
    >
      <div className="flex size-10 items-center justify-center rounded-xl bg-brand text-navy">
        <GraduationCap size={26} />
      </div>

      <span
        className={`flex items-center gap-1 text-2xl font-bold tracking-tight ${
          dark ? 'text-navy' : 'text-white'
        }`}
      >
        OmniEdu
        <span className="size-2 rounded-full bg-brand" />
      </span>
    </Link>
  )
}