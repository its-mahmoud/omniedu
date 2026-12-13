import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CircleHelp } from 'lucide-react'
import Logo from '../../components/layout/Logo'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import { ROUTES } from '../../constants/routes'
import type { LoginCredentials } from '../../types/user.types'
import { SAMPLE_ACCOUNT, isSampleAccount, validateLogin } from './loginData'
import type { LoginErrors } from './loginData'
import illustration from './login-illustration.png'

type LoginStatus = 'idle' | 'submitting' | 'error'

const initialValues: LoginCredentials = {
  email: '',
  password: '',
}

const inputClassName =
  'min-h-[52px]! rounded-2xl! px-4! py-3.5! text-start font-medium focus:ring-3 focus:ring-brand/20'

export default function LoginPage() {
  const navigate = useNavigate()

  const [values, setValues] = useState<LoginCredentials>(initialValues)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [remember, setRemember] = useState(false)
  const [status, setStatus] = useState<LoginStatus>('idle')

  const isSubmitting = status === 'submitting'

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }

    setValues(nextValues)
    setStatus('idle')

    // Re-validate live only after the first submit attempt.
    if (submitted) {
      setErrors(validateLogin(nextValues))
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)

    const formErrors = validateLogin(values)
    setErrors(formErrors)

    if (Object.keys(formErrors).length > 0) return

    setStatus('submitting')

    // Simulated request using the local sample account.
    window.setTimeout(() => {
      if (isSampleAccount(values)) {
        navigate(ROUTES.APPS)
        return
      }

      setStatus('error')
    }, 800)
  }

  function fillSampleAccount() {
    setValues(SAMPLE_ACCOUNT)
    setErrors({})
    setStatus('idle')
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Header */}
      <header className="flex w-full items-center justify-between gap-4 px-6 py-6 lg:px-16">
        <Logo variant="public" />

        <a
          href="#"
          onClick={(event) => event.preventDefault()}
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card/80 px-5 py-2.5 text-xs font-semibold text-navy shadow-sm transition-all hover:bg-card hover:shadow-md md:text-sm"
        >
          <CircleHelp
            size={16}
            aria-hidden="true"
            className="text-muted transition-colors group-hover:text-brand"
          />
          بحاجة لمساعدة؟
        </a>
      </header>

      {/* Main content */}
      <section
        aria-labelledby="login-title"
        className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-12"
      >
        <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-12 lg:flex-row lg:gap-20">

          {/* Illustration */}
          <div className="flex w-full items-center justify-center lg:w-1/2">
            <div className="relative flex size-72 items-center justify-center sm:size-96 md:size-[440px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 scale-95 rounded-full bg-brand/10 blur-2xl"
              />

              <img
                src={illustration}
                alt="رسم توضيحي ترحيبي"
                width={410}
                height={405}
                className="relative z-10 size-full select-none object-contain drop-shadow-md transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Login card */}
          <div className="w-full max-w-md lg:w-1/2">
            <div className="rounded-[28px] border border-line bg-card p-8 shadow-[0_20px_40px_-15px_rgb(15_24_40/7%)] sm:p-11">
              <div className="mb-8 text-center">
                <h1
                  id="login-title"
                  className="mb-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
                >
                  مرحباً بك مجدداً
                </h1>

                <p className="text-xs text-muted sm:text-sm">
                  يرجى إدخال بياناتك للمتابعة إلى حسابك التعليمي
                </p>
              </div>

              {status === 'error' && (
                <Alert
                  variant="error"
                  className="mb-5"
                  onClose={() => setStatus('idle')}
                >
                  البريد الإلكتروني أو كلمة المرور غير صحيحة.
                </Alert>
              )}

              <form
                noValidate
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <Input
                  label="البريد الإلكتروني"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  disabled={isSubmitting}
                  className={inputClassName}
                />

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="login-password"
                      className="text-sm font-semibold text-ink"
                    >
                      كلمة المرور
                    </label>

                    <a
                      href="#"
                      onClick={(event) => event.preventDefault()}
                      className="text-xs font-semibold text-muted transition-colors hover:text-navy"
                    >
                      نسيت كلمة المرور؟
                    </a>
                  </div>

                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    dir="ltr"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                    disabled={isSubmitting}
                    className={inputClassName}
                  />
                </div>

                <div className="pt-1">
                  <Checkbox
                    label="تذكّر لمدة 30 يوماً"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="secondary"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                    className="group rounded-2xl! shadow-md transition-all hover:shadow-lg active:scale-[0.99]"
                  >
                    {isSubmitting ? 'جاري التحقق...' : 'تسجيل الدخول'}

                    {!isSubmitting && (
                      <ArrowLeft
                        size={16}
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-x-0.5"
                      />
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-8 border-t border-line/70 pt-6 text-center text-xs text-muted">
                للتجربة يمكنك{' '}
                <button
                  type="button"
                  onClick={fillSampleAccount}
                  className="font-bold text-brand-dark hover:underline"
                >
                  استخدام الحساب التجريبي
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-xs text-muted/80">
        <p>© 2025 OmniEdu. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  )
}