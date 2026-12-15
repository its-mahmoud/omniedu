import type { EducationStage } from './common.types'

export type SubjectType =
  | 'required'
  | 'elective'
  | 'practical'

export type SubjectStatus =
  | 'approved'
  | 'under_review'
  | 'incomplete'

export interface Subject {
  id: string
  name: string
  code: string
  stage: EducationStage
  track: string
  type: SubjectType
  weeklyLessons: number
  coordinatorId: string
  classroomIds: string[]
  academicYear: string
  status: SubjectStatus
}