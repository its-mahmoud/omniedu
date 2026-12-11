import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { ROUTES } from '../../constants/routes'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import { SAMPLE_USERS } from './sampleUsers'
import { validateLogin } from './validateLogin'
import type { LoginErrors } from './validateLogin'

// Overrides for the shared Input to match the approved design (taller, rounder field).
const FIELD_CLASS = 'rounded-2xl! py-3.5! text-left'

export default function LoginForm() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [loginError, setLoginError] = useState('')

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    setErrors((previous) => ({ ...previous, email: undefined }))
    setLoginError('')
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value)
    setErrors((previous) => ({ ...previous, password: undefined }))
    setLoginError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // 1) Check the fields first
    const validationErrors = validateLogin({ email, password })
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    // 2) Look for the email in the local sample users (no real API yet)
    const normalizedEmail = email.trim().toLowerCase()
    const user = SAMPLE_USERS.find((item) => item.email === normalizedEmail)

    if (!user || !user.isActive) {
      setLoginError('تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.')
      return
    }

    // 3) Success: go to the applications page
    navigate(ROUTES.APPS)
  }

  return (
    <div className="w-full max-w-md rounded-[28px] lg:w-1/2 border border-line bg-card p-8 shadow-card sm:p-11">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          مرحباً بك مجدداً
        </h1>
        <p className="text-xs text-muted sm:text-sm">
          يرجى إدخال بياناتك للمتابعة إلى حسابك التعليمي
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        {loginError && (
          <Alert variant="error" onClose={() => setLoginError('')}>
            {loginError}
          </Alert>
        )}

        <Input
          label="البريد الإلكتروني"
          type="email"
          name="email"
          dir="ltr"
          autoComplete="email"
          placeholder="name@example.com"
          value={email}
          onChange={handleEmailChange}
          error={errors.email}
          className={FIELD_CLASS}
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="text-sm font-semibold text-ink">
              كلمة المرور
            </label>

            {/* No destination yet, so it is shown as disabled (see README) */}
            <span aria-disabled="true" className="text-xs font-semibold text-muted">
              نسيت كلمة المرور؟
            </span>
          </div>

          <Input
            id="login-password"
            type="password"
            name="password"
            dir="ltr"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={handlePasswordChange}
            error={errors.password}
            className={FIELD_CLASS}
          />
        </div>

        <Checkbox
          label="تذكّر لمدة 30 يوماً"
          checked={rememberMe}
          onChange={(event) => setRememberMe(event.target.checked)}
        />

        <Button
          type="submit"
          variant="secondary"
          size="lg"
          fullWidth
          className="rounded-2xl!"
        >
          <span>تسجيل الدخول</span>
          <ArrowLeft size={16} aria-hidden="true" />
        </Button>
     </form>

      <div className="mt-8 border-t border-[#E7EBF0]/70 pt-6 text-center" />
    </div>
  )
}
