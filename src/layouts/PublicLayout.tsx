import { Outlet, Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-line bg-card p-4">
        <nav className="flex items-center justify-between">
          <Link to={ROUTES.HOME} className="text-xl font-bold text-ink">
            OmniEdu
          </Link>

          <div className="flex items-center gap-6">
            <Link to={ROUTES.HOME}>الرئيسية</Link>
            <Link to={ROUTES.ABOUT}>من نحن</Link>
            <Link to={ROUTES.LOGIN}>تسجيل الدخول</Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-card p-4 text-center text-sm text-muted">
        OmniEdu © {new Date().getFullYear()}
      </footer>
    </div>
  )
}