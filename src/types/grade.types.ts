import type { Semester } from './common.types'

export type AssessmentType =
  | 'quiz'
  | 'coursework'
  | 'participation'
  | 'midterm'
  | 'final'

export type GradeStatus =
  | 'draft'
  | 'pending_approval'
  | 'approved'

export interface Grade {
  id: string
  studentId: string
  subjectId: string
  classroomId: string
  teacherId: string
  assessmentType: AssessmentType
  score: number | null
  maxScore: number
  semester: Semester
  academicYear: string
  status: GradeStatus
  notes?: string
}