import type { User } from '../../types/user.types'

// Local sample data used instead of a real API (API integration is out of scope).
// No passwords are stored here on purpose.
export const SAMPLE_USERS: User[] = [
  {
    id: 'user-1',
    fullName: 'مدير النظام',
    email: 'admin@omniedu.com',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'user-2',
    fullName: 'مشرف تعليمي',
    email: 'supervisor@omniedu.com',
    role: 'supervisor',
    isActive: true,
  },
  {
    id: 'user-3',
    fullName: 'معلم',
    email: 'teacher@omniedu.com',
    role: 'teacher',
    isActive: true,
  },
]
