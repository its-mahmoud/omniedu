import { Info } from 'lucide-react'

import Logo from '../../components/layout/Logo'
import LoginForm from './LoginForm'
import WelcomeIllustration from './WelcomeIllustration'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-4 py-6 sm:px-6 lg:px-16">
        <Logo variant="public" />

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
