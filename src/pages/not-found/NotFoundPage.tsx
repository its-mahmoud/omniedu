import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface p-6 text-center">
      <h1 className="text-7xl font-bold text-brand-dark">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-ink">
        الصفحة غير موجودة
      </h2>

      <p className="mt-2 text-muted">
        عذراً، لم نتمكن من العثور على الصفحة المطلوبة.
      </p>

      <Link
        to={ROUTES.HOME}
        className="mt-6 rounded-xl bg-brand px-6 py-3 font-bold text-navy hover:bg-brand-hover"
      >
        العودة إلى الصفحة الرئيسية
      </Link>
    </main>
  )
}