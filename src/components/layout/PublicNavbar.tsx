
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import { ROUTES } from '../../constants/routes'
import { PUBLIC_NAVIGATION } from '../../constants/navigation'
import Logo from './Logo'

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-14">

        {/* Logo and navigation */}
        <div className="flex items-center gap-8">
          <Logo variant="public" />

          <nav
            aria-label="التنقل الرئيسي"
            className="ms-4 hidden items-center gap-7 text-[15px] font-bold xl:flex"
          >
            {PUBLIC_NAVIGATION.map((item) =>
              item.path ? (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap border-b-2 py-1 transition-colors ${
                      isActive
                        ? 'border-brand text-navy'
                        : 'border-transparent text-muted hover:text-navy'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <span
                  key={item.label}
                  aria-disabled="true"
                  className="whitespace-nowrap py-1 text-muted"
                >
                  {item.label}
                </span>
              )
            )}
          </nav>
        </div>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-3.5">
          <Link
            to={ROUTES.LOGIN}
            className="hidden h-11 items-center justify-center whitespace-nowrap rounded-xl px-5 text-sm font-bold text-navy transition-colors hover:bg-chip sm:inline-flex"
          >
            تسجيل الدخول
          </Link>

          <Link
            to={ROUTES.LOGIN}
            className="hidden h-11 items-center justify-center whitespace-nowrap rounded-xl bg-brand px-6 text-sm font-black text-navy transition-all hover:bg-brand-hover hover:shadow-lg sm:inline-flex"
          >
            ابدأ الآن مجاناً
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-10 items-center justify-center rounded-lg text-navy hover:bg-chip xl:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="public-mobile-navigation"
          aria-label="التنقل على الهاتف"
          className="absolute inset-x-0 top-full border-b border-line bg-card p-4 shadow-lg xl:hidden"
        >
          {PUBLIC_NAVIGATION.map((item) =>
            item.path ? (
              <NavLink
                key={item.label}
                to={item.path}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 text-sm font-bold ${
                    isActive
                      ? 'bg-brand/10 text-brand-dark'
                      : 'text-muted hover:bg-chip'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <span
                key={item.label}
                aria-disabled="true"
                className="block px-4 py-3 text-sm text-muted"
              >
                {item.label}
              </span>
            )
          )}

          <div className="mt-4 grid gap-3 border-t border-line pt-4">
            <Link
              to={ROUTES.LOGIN}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-line px-4 py-3 text-center text-sm font-bold text-navy"
            >
              تسجيل الدخول
            </Link>

            <Link
              to={ROUTES.LOGIN}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-brand px-4 py-3 text-center text-sm font-bold text-navy hover:bg-brand-hover"
            >
              ابدأ الآن مجاناً
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
