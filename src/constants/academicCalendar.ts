import type { Semester } from '../types/common.types'

// Demo calendar: confirm these dates with the school before using real attendance.
// Weeks start on Sunday; week 1 begins on the configured start date.
const terms: { academicYear: string; semester: Semester; start: string; end: string }[] = [
  { academicYear: '2026/2027', semester: 'first', start: '2026-09-13', end: '2027-01-28' },
  { academicYear: '2026/2027', semester: 'second', start: '2027-02-07', end: '2027-06-17' },
]
const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday']
const dayMs = 86_400_000
const timestamp = (date: string) => Date.parse(`${date}T00:00:00Z`)
const isoDate = (ms: number) => new Date(ms).toISOString().slice(0, 10)

export function getAcademicPeriod(date: string) {
  const ms = timestamp(date)
  if (!Number.isFinite(ms) || isoDate(ms) !== date) return undefined
  const term = terms.find(t => date >= t.start && date <= t.end)
  if (!term) return undefined
  return { academicYear: term.academicYear, semester: term.semester,
    weekNumber: Math.floor((ms - timestamp(term.start)) / (7 * dayMs)) + 1,
    day: weekdays[new Date(ms).getUTCDay()], }
}

export function getAcademicWeek(year: string, semester: string, week: number) {
  const term = terms.find(t => t.academicYear === year && t.semester === semester)
  if (!term || !Number.isInteger(week) || week < 1) return undefined
  const start = timestamp(term.start) + (week - 1) * 7 * dayMs
  const end = timestamp(term.end)
  if (start > end) return undefined
  return { start: isoDate(start), end: isoDate(Math.min(start + 6 * dayMs, end)) }
}

export function todayDate() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
