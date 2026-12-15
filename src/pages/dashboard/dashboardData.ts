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
  { value: 'excused', label: 'غياب بعذر' },
]

// School days in the same order as JavaScript getUTCDay() (0 = Sunday).
export const weekDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس']

// Present and late both count as attending.
export function isAttending(record: Attendance) {
  return record.status === 'present' || record.status === 'late'
}

// Count one daily record per student and date; conflicting duplicates are not reliable.
export function getDailyAttendance(attendance: Attendance[], today: string) {
  const records = new Map<string, Attendance>()
  const conflicts = new Set<string>()
  for (const record of attendance) {
    if (record.scheduleId || record.date > today) continue
    const key = `${record.studentId}:${record.date}`
    const previous = records.get(key)
    if (previous && previous.status !== record.status) conflicts.add(key)
    else if (!previous) records.set(key, record)
  }
  return {
    records: [...records].filter(([key]) => !conflicts.has(key)).map(([, record]) => record),
    conflictCount: conflicts.size,
  }
}

export function getWeekStart(date: string) {
  const start = new Date(`${date}T00:00:00Z`)
  start.setUTCDate(start.getUTCDate() - start.getUTCDay())
  return start.toISOString().slice(0, 10)
}
