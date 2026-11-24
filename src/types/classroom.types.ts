import type { EducationStage } from './common.types'

export interface Classroom {
  id: string
  name: string
  stage: EducationStage
  gradeLevel: number
  room: string
  capacity: number
  homeroomTeacherId: string
  academicYear: string
}