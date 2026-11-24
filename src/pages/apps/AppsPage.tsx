import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'

const applications = [
  { name: 'نظرة عامة', path: ROUTES.DASHBOARD },
  { name: 'إدارة الفصول', path: ROUTES.CLASSES },
  { name: 'المواد والمناهج', path: ROUTES.SUBJECTS },
  { name: 'الكادر التعليمي', path: ROUTES.TEACHERS },
  { name: 'شؤون الطلاب', path: ROUTES.STUDENTS },
  { name: 'جدول الحصص', path: ROUTES.SCHEDULE },
  { name: 'الدرجات والعلامات', path: ROUTES.GRADES },
  { name: 'الحضور والغياب', path: ROUTES.ATTENDANCE },
]

export default function AppsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">
        التطبيقات والخدمات
      </h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {applications.map((app) => (
          <Link
            key={app.path}
            to={app.path}
            className="rounded-xl border border-line bg-card p-6 text-center font-semibold text-ink transition-colors hover:border-brand"
          >
            {app.name}
          </Link>
        ))}
      </div>
    </div>
  )
}