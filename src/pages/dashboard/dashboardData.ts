import type { Attendance, AttendanceStatus } from '../../types/attendance.types'

export const statusLabels: Record<AttendanceStatus, string> = {
  present: 'حاضر',
  absent: 'غائب',
  late: 'متأخر',
  excused: 'غياب بعذر',
}

export const attendanceTabs = [
  { value: 'all', label: 'الكل' },
  { value: 'present', label: 'حاضر' },
  { value: 'absent', label: 'غائب' },
  { value: 'late', label: 'متأخر' },
]

// School days in the same order as JavaScript getUTCDay() (0 = Sunday).
export const weekDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس']

// Present and late both count as attending.
export function isAttending(record: Attendance) {
  return record.status === 'present' || record.status === 'late'
}