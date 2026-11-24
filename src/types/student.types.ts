export type StudentStatus =
  | 'active'
  | 'pending'
  | 'transferred'

export interface Student {
  id: string
  fullName: string
  academicNumber: string
  nationalId: string
  avatar?: string
  classroomId: string
  guardianName: string
  guardianPhone: string
  gpa: number | null
  status: StudentStatus
}