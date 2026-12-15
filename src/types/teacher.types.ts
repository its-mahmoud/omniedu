import type { EducationStage } from './common.types'

export type TeacherStatus =
  | 'active'
  | 'on_leave'
  | 'on_assignment'

export interface Teacher {
  id: string
  fullName: string
  employeeNumber: string
  avatar?: string
  specialization: string
  jobTitle: string
  stage: EducationStage
  subjectIds: string[]
  maxWeeklyLessons: number
  status: TeacherStatus
}