import type { LoginCredentials } from '../../types/user.types'

export type LoginErrors = Partial<Record<keyof LoginCredentials, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_PASSWORD_LENGTH = 6

export function validateLogin(values: LoginCredentials): LoginErrors {
  const errors: LoginErrors = {}
  const email = values.email.trim()

  if (!email) {
    errors.email = 'البريد الإلكتروني مطلوب'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'صيغة البريد الإلكتروني غير صحيحة'
  }

  if (!values.password) {
    errors.password = 'كلمة المرور مطلوبة'
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `كلمة المرور يجب ألا تقل عن ${MIN_PASSWORD_LENGTH} أحرف`
  }

  return errors
}