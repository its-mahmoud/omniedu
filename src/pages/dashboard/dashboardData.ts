import { CalendarCheck, ClipboardList, UserPlus, School } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ClassCount {
  label: string
  count: number
}

export interface DayAbsence {
  day: string
  count: number
}

export interface TopStudent {
  name: string
  percent: number
  days: number
}

export interface Activity {
  id: number
  type: 'students' | 'classes' | 'attendance'
  title: string
  time: string
  icon: LucideIcon
}

export interface SemesterData {
  students: number
  teachers: number
  classrooms: number
  attendance: number
  males: number
  females: number
  studentsByClass: ClassCount[]
  weeklyAbsence: DayAbsence[]
}

export const semesterOptions = [
  { value: 'first', label: 'الفصل الأول' },
  { value: 'second', label: 'الفصل الثاني' },
]

export const yearOptions = [
  { value: '2024', label: 'العام الدراسي 2024 - 2025' },
]

// Sample statistics for each semester.
export const semesterData: Record<string, SemesterData> = {
  first: {
    students: 1240,
    teachers: 86,
    classrooms: 36,
    attendance: 94,
    males: 682,
    females: 558,
    studentsByClass: [
      { label: '7أ', count: 32 },
      { label: '7ب', count: 30 },
      { label: '8أ', count: 34 },
      { label: '8ب', count: 31 },
      { label: '9أ', count: 34 },
      { label: '9ب', count: 29 },
      { label: '10أ', count: 35 },
      { label: '10ب', count: 33 },
      { label: '11أ', count: 30 },
      { label: '12أ', count: 28 },
    ],
    weeklyAbsence: [
      { day: 'الأحد', count: 8 },
      { day: 'الاثنين', count: 5 },
      { day: 'الثلاثاء', count: 6 },
      { day: 'الأربعاء', count: 4 },
      { day: 'الخميس', count: 9 },
    ],
  },
  second: {
    students: 1262,
    teachers: 88,
    classrooms: 37,
    attendance: 92,
    males: 690,
    females: 572,
    studentsByClass: [
      { label: '7أ', count: 33 },
      { label: '7ب', count: 31 },
      { label: '8أ', count: 34 },
      { label: '8ب', count: 32 },
      { label: '9أ', count: 34 },
      { label: '9ب', count: 30 },
      { label: '10أ', count: 35 },
      { label: '10ب', count: 34 },
      { label: '11أ', count: 31 },
      { label: '12أ', count: 29 },
    ],
    weeklyAbsence: [
      { day: 'الأحد', count: 7 },
      { day: 'الاثنين', count: 6 },
      { day: 'الثلاثاء', count: 4 },
      { day: 'الأربعاء', count: 5 },
      { day: 'الخميس', count: 10 },
    ],
  },
}

// Sample students with the best attendance.
export const topStudents: TopStudent[] = [
  { name: 'أحمد خالد', percent: 100, days: 30 },
  { name: 'سارة يوسف', percent: 100, days: 30 },
  { name: 'محمد سامي', percent: 98.7, days: 29 },
  { name: 'ليان عمر', percent: 97, days: 28 },
  { name: 'يزن فادي', percent: 95.6, days: 26 },
  { name: 'رهف ماجد', percent: 94, days: 25 },
]

// Sample recent activity.
export const activities: Activity[] = [
  { id: 1, type: 'students', title: 'تم تسجيل 4 طلاب جدد في الصف السابع', time: 'منذ 10 دقائق', icon: UserPlus },
  { id: 2, type: 'attendance', title: 'تم رصد حضور الصف العاشر - شعبة (أ)', time: 'منذ 25 دقيقة', icon: CalendarCheck },
  { id: 3, type: 'classes', title: 'تمت إضافة الصف الحادي عشر (علمي 2)', time: 'منذ ساعة', icon: School },
  { id: 4, type: 'attendance', title: 'تم رصد حضور الصف الثامن - شعبة (ج)', time: 'منذ ساعتين', icon: CalendarCheck },
  { id: 5, type: 'students', title: 'تم تحديث بيانات ولي أمر الطالب يزن فادي', time: 'منذ 3 ساعات', icon: ClipboardList },
  { id: 6, type: 'classes', title: 'تم تغيير رائد الصف التاسع - شعبة (ب)', time: 'أمس', icon: School },
]

export const activityTabs = [
  { value: 'all', label: 'الكل' },
  { value: 'students', label: 'الطلاب' },
  { value: 'classes', label: 'الفصول' },
  { value: 'attendance', label: 'الحضور' },
]