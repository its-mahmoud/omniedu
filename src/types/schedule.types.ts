import type { Semester } from './common.types'

export type WeekDay =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'

export interface Schedule {
  id: string
  subjectId: string
  teacherId: string
  classroomId: string
  day: WeekDay
  period: number
  startTime: string
  endTime: string
  room: string
  weekNumber: number
  semester: Semester
  academicYear: string
  substituteTeacherId?: string
}