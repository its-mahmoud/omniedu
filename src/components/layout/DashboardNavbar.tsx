
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Search,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

import { DASHBOARD_NAVIGATION } from '../../constants/navigation'
import Logo from './Logo'
import Avatar from '../common/Avatar'
import { signOut } from '../../services/auth.service'
import Alert from '../ui/Alert'

export default function DashboardNavbar({ userName }: { userName: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [error, setError] = useState('')

  async function handleSignOut() {
    setSigningOut(true)
    setError('')
    try {
      await signOut()
    } catch {
      setError('تعذر تسجيل الخروج. حاول مرة أخرى.')
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <header className="relative z-30 w-full bg-navy">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">

        {/* Logo and navigation */}
        <div className="flex items-center gap-8">
          <Logo />

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden h-20 items-center gap-6 pt-1 lg:flex"
          >
            {DASHBOARD_NAVIGATION.map((item) =>
              item.path === '/dashboard/reports' ? (
                <span
                  key={item.path}
                  aria-disabled="true"
                  className="whitespace-nowrap text-sm font-medium text-slate-400"
                >
                  {item.label}
                </span>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `flex h-full items-center whitespace-nowrap border-b-2 pb-1 text-sm transition-colors ${
                      isActive
                        ? 'border-brand font-bold text-brand'
                        : 'border-transparent font-medium text-slate-400 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>
        </div>

        {/* Global search */}
        <div className="mx-4 hidden max-w-md flex-1 xl:block">
          <div className="relative">
            <input
              type="search"
              aria-label="البحث العام"
              placeholder="ابحث عن فصل، صف، أو معلم..."
              disabled
              className="h-10 w-full rounded-lg border border-transparent bg-navy-soft ps-10 pe-4 text-sm text-white placeholder:text-slate-400 focus:border-brand focus:outline-none"
            />

            <Search
              size={18}
              className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        {/* Actions and profile */}
        <div className="flex shrink-0 items-center gap-3">

          <button
            type="button"
            title="التنبيهات"
            aria-label="التنبيهات"
            disabled
            className="relative flex size-10 items-center justify-center rounded-lg text-slate-400 hover:bg-navy-soft hover:text-white"
          >
            <Bell size={20} />

            <span className="absolute start-2 top-2 size-2 rounded-full bg-brand" />
          </button>

          <button
            type="button"
            title="الإعدادات"
            aria-label="الإعدادات"
            disabled
            className="hidden size-10 items-center justify-center rounded-lg text-slate-400 hover:bg-navy-soft hover:text-white sm:flex"
          >
            <Settings size={20} />
          </button>

          <div className="mx-1 hidden h-6 w-px bg-navy-soft sm:block" />

          {/* User profile */}
          <div className="flex items-center gap-3 ps-2">
            <div className="hidden text-left sm:block">
              <p className="max-w-40 truncate text-sm font-bold leading-tight text-white">
                {userName}
              </p>

              <p className="text-xs text-slate-400">
                حساب المستخدم
              </p>
            </div>

            <div className="flex size-10 items-center justify-center overflow-hidden rounded-full border-2 border-brand">
              <Avatar name={userName} size="md" />
            </div>
          </div>

          <button type="button" title="تسجيل الخروج" aria-label="تسجيل الخروج"
            disabled={signingOut} onClick={handleSignOut}
            className="flex size-10 items-center justify-center rounded-lg text-white hover:bg-navy-soft disabled:opacity-50">
            <LogOut size={20} />
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-10 items-center justify-center rounded-lg text-white hover:bg-navy-soft lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {error && <Alert variant="error" onClose={() => setError('')}>{error}</Alert>}

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="التنقل على الهاتف"
          className="absolute inset-x-0 top-full border-t border-white/10 bg-navy px-4 py-4 shadow-lg lg:hidden"
        >
          {DASHBOARD_NAVIGATION.map((item) =>
            item.path === '/dashboard/reports' ? (
              <span
                key={item.path}
                aria-disabled="true"
                className="block px-4 py-3 text-sm text-slate-400"
              >
                {item.label}
              </span>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 text-sm ${
                    isActive
                      ? 'bg-navy-soft font-bold text-brand'
                      : 'text-slate-400 hover:bg-navy-soft hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>
      )}
    </header>
  )
}
