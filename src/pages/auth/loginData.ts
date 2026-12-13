import type { LoginCredentials } from '../../types/user.types'

export type LoginErrors = Partial<Record<keyof LoginCredentials, string>>

// Sample account for local testing. API integration is out of scope.
export const SAMPLE_ACCOUNT: LoginCredentials = {
  email: 'admin@omniedu.ps',
  password: 'omniedu123',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MIN_PASSWORD_LENGTH = 8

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

export function isSampleAccount(values: LoginCredentials): boolean {
  return (
    values.email.trim().toLowerCase() === SAMPLE_ACCOUNT.email &&
    values.password === SAMPLE_ACCOUNT.password
  )
}