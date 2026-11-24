export type UserRole =
  | 'admin'
  | 'supervisor'
  | 'teacher'

export interface User {
  id: string
  fullName: string
  email: string
  avatar?: string
  role: UserRole
  teacherId?: string
  isActive: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}