import { Info } from 'lucide-react'

import LoginForm from './LoginForm'
import WelcomeIllustration from './WelcomeIllustration'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-4 py-6 sm:px-6 lg:px-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1828] shadow-sm">
            <svg
              className="h-6 w-6 text-[#31D582]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="flex items-center gap-1 text-xl font-bold leading-none tracking-tight text-[#0F1828]">
              OmniEdu
              <span className="inline-block h-2 w-2 rounded-full bg-[#31D582]" />
            </span>
            <span className="mt-1 text-xs font-medium text-[#687487]">منصة التعلّم المتكاملة</span>
          </div>
        </div>

        {/* No destination yet, so it is shown as disabled (see README) */}
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card/80 px-5 py-2.5 text-xs font-semibold text-navy shadow-card md:text-sm"
        >
          <Info size={16} className="text-muted" aria-hidden="true" />
          بحاجة لمساعدة؟
        </span>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-12">
        <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-12 lg:flex-row lg:gap-20">
          <WelcomeIllustration />
          <LoginForm />
        </div>
      </div>

      <footer className="py-5 text-center text-xs text-muted">
        <p>© 2025 OmniEdu. جميع الحقوق محفوظة لـ منصة أتيناد التعليمية.</p>
      </footer>
    </div>
  )
}