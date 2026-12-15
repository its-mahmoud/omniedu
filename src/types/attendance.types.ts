export type AttendanceStatus =
  | 'present'
  | 'absent'
  | 'late'
  | 'excused'

export interface Attendance {
  id: string
  studentId: string
  classroomId: string
  scheduleId?: string
  date: string
  status: AttendanceStatus
  checkInTime?: string
  checkOutTime?: string
  excuse?: string
  notes?: string
}