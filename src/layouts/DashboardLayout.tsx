import { Outlet, NavLink, Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

const navigationItems = [
  { label: 'نظرة عامة', path: ROUTES.DASHBOARD },
  { label: 'شؤون الطلاب', path: ROUTES.STUDENTS },
  { label: 'الكادر التعليمي', path: ROUTES.TEACHERS },
  { label: 'إدارة الفصول', path: ROUTES.CLASSES },
  { label: 'التطبيقات والخدمات', path: ROUTES.APPS },
]

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">

      <header className="bg-navy text-white">
        <div className="flex flex-wrap items-center gap-8 px-6 py-4">

          <Link
            to={ROUTES.APPS}
            className="text-2xl font-bold text-brand"
          >
            OmniEdu
          </Link>

          <nav className="flex flex-wrap items-center gap-6">
            {navigationItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === ROUTES.DASHBOARD}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-brand'
                      : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

        </div>
      </header>

      <main className="min-w-0 flex-1 p-6">
        <Outlet />
      </main>

    </div>
  )
}