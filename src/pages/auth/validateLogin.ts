import type { LoginCredentials } from '../../types/user.types'

// One optional error message for each field of the form.
export type LoginErrors = Partial<Record<keyof LoginCredentials, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6

export function validateLogin(credentials: LoginCredentials): LoginErrors {
  const errors: LoginErrors = {}
  const email = credentials.email.trim()

  if (!email) {
    errors.email = 'البريد الإلكتروني مطلوب'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'أدخل بريدًا إلكترونيًا صحيحًا مثل name@example.com'
  }

  if (!credentials.password) {
    errors.password = 'كلمة المرور مطلوبة'
  } else if (credentials.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `كلمة المرور يجب ألا تقل عن ${MIN_PASSWORD_LENGTH} أحرف`
  }

  return errors
}
