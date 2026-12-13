import { Atom, BookOpen, Calculator, FlaskConical, Languages, PenLine } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Classroom } from '../../types/classroom.types'

export interface ClassroomItem extends Classroom {
  students: number
  weeklyLessons: number
  icon: LucideIcon
}

export interface HomeroomTeacher {
  id: string
  fullName: string
  specialization: string
}

export interface ClassroomForm {
  name: string
  stage: string
  gradeLevel: string
  room: string
  capacity: string
  homeroomTeacherId: string
}

export const stageLabels = {
  primary: 'المرحلة الابتدائية',
  middle: 'المرحلة المتوسطة',
  secondary: 'المرحلة الثانوية',
}

export const stageOptions = [
  { value: 'primary', label: 'المرحلة الابتدائية' },
  { value: 'middle', label: 'المرحلة المتوسطة' },
  { value: 'secondary', label: 'المرحلة الثانوية' },
]

export const gradeOptions = [
  { value: '7', label: 'الصف السابع' },
  { value: '8', label: 'الصف الثامن' },
  { value: '9', label: 'الصف التاسع' },
  { value: '10', label: 'الصف العاشر' },
  { value: '11', label: 'الصف الحادي عشر' },
  { value: '12', label: 'الصف الثاني عشر' },
]

export const statusOptions = [
  { value: 'full', label: 'نشط ومكتمل' },
  { value: 'available', label: 'متاح للتسجيل' },
  { value: 'preparing', label: 'قيد التجهيز' },
]

// Sample homeroom teachers from the design reference.
export const teachers: HomeroomTeacher[] = [
  { id: 't1', fullName: 'أ. سامي المنصور', specialization: 'معلم الرياضيات' },
  { id: 't2', fullName: 'أ. منيرة القحطاني', specialization: 'معلمة العلوم' },
  { id: 't3', fullName: 'أ. طارق الشيخ', specialization: 'معلم الفيزياء' },
  { id: 't4', fullName: 'أ. عبد الله الراشد', specialization: 'معلم اللغة العربية' },
  { id: 't5', fullName: 'أ. دينا الشريف', specialization: 'معلمة اللغة الإنجليزية' },
  { id: 't6', fullName: 'أ. كمال بدر الدين', specialization: 'معلم الدراسات الاجتماعية' },
]

export const teacherOptions = teachers.map((teacher) => ({
  value: teacher.id,
  label: `${teacher.fullName} (${teacher.specialization})`,
}))

// Sample classrooms from the design reference.
export const sampleClassrooms: ClassroomItem[] = [
  { id: 'c1', name: 'الصف العاشر - شعبة (أ)', stage: 'secondary', gradeLevel: 10, room: 'مبنى أ - قاعة 204', capacity: 35, students: 35, homeroomTeacherId: 't1', academicYear: '2024 - 2025', weeklyLessons: 34, icon: BookOpen },
  { id: 'c2', name: 'الصف التاسع - شعبة (ب)', stage: 'middle', gradeLevel: 9, room: 'مبنى ب - قاعة 108', capacity: 34, students: 31, homeroomTeacherId: 't2', academicYear: '2024 - 2025', weeklyLessons: 32, icon: FlaskConical },
  { id: 'c3', name: 'الصف الثاني عشر (علمي 1)', stage: 'secondary', gradeLevel: 12, room: 'مبنى أ - مختبر 3', capacity: 30, students: 30, homeroomTeacherId: 't3', academicYear: '2024 - 2025', weeklyLessons: 36, icon: Atom },
  { id: 'c4', name: 'الصف الثامن - شعبة (ج)', stage: 'middle', gradeLevel: 8, room: 'مبنى ج - قاعة 112', capacity: 34, students: 32, homeroomTeacherId: 't4', academicYear: '2024 - 2025', weeklyLessons: 30, icon: PenLine },
  { id: 'c5', name: 'الصف السابع - شعبة (أ)', stage: 'middle', gradeLevel: 7, room: 'مبنى ب - قاعة 101', capacity: 32, students: 32, homeroomTeacherId: 't5', academicYear: '2024 - 2025', weeklyLessons: 30, icon: Languages },
  { id: 'c6', name: 'الصف الحادي عشر (أدبي 2)', stage: 'secondary', gradeLevel: 11, room: 'مبنى أ - قاعة 302', capacity: 30, students: 22, homeroomTeacherId: 't6', academicYear: '2024 - 2025', weeklyLessons: 34, icon: PenLine },
  { id: 'c7', name: 'الصف العاشر - شعبة (ب)', stage: 'secondary', gradeLevel: 10, room: 'مبنى أ - قاعة 205', capacity: 35, students: 33, homeroomTeacherId: 't3', academicYear: '2024 - 2025', weeklyLessons: 34, icon: Calculator },
  { id: 'c8', name: 'الصف التاسع - شعبة (أ)', stage: 'middle', gradeLevel: 9, room: 'مبنى ب - قاعة 107', capacity: 34, students: 34, homeroomTeacherId: 't1', academicYear: '2024 - 2025', weeklyLessons: 32, icon: Calculator },
  { id: 'c9', name: 'الصف الثاني عشر (أدبي 1)', stage: 'secondary', gradeLevel: 12, room: 'مبنى أ - قاعة 306', capacity: 30, students: 27, homeroomTeacherId: 't6', academicYear: '2024 - 2025', weeklyLessons: 34, icon: BookOpen },
  { id: 'c10', name: 'الصف الثامن - شعبة (أ)', stage: 'middle', gradeLevel: 8, room: 'مبنى ج - قاعة 110', capacity: 34, students: 34, homeroomTeacherId: 't4', academicYear: '2024 - 2025', weeklyLessons: 30, icon: PenLine },
  { id: 'c11', name: 'الصف الحادي عشر (علمي 1)', stage: 'secondary', gradeLevel: 11, room: 'مبنى أ - مختبر 1', capacity: 30, students: 30, homeroomTeacherId: 't2', academicYear: '2024 - 2025', weeklyLessons: 36, icon: FlaskConical },
  { id: 'c12', name: 'الصف السابع - شعبة (ب)', stage: 'middle', gradeLevel: 7, room: 'مبنى ب - قاعة 103', capacity: 32, students: 0, homeroomTeacherId: 't5', academicYear: '2024 - 2025', weeklyLessons: 30, icon: Languages },
]

export const emptyForm: ClassroomForm = {
  name: '',
  stage: '',
  gradeLevel: '',
  room: '',
  capacity: '',
  homeroomTeacherId: '',
}

export function getTeacher(id: string) {
  return teachers.find((teacher) => teacher.id === id)
}

export function getOccupancy(classroom: ClassroomItem) {
  return Math.round((classroom.students / classroom.capacity) * 100)
}

export function getStatus(classroom: ClassroomItem) {
  if (classroom.students === 0) return 'preparing'
  if (classroom.students >= classroom.capacity) return 'full'
  return 'available'
}

export function validateForm(form: ClassroomForm) {
  const errors: Partial<ClassroomForm> = {}
  const capacity = Number(form.capacity)

  if (!form.name.trim()) errors.name = 'اسم الفصل مطلوب'
  if (!form.stage) errors.stage = 'اختر المرحلة الدراسية'
  if (!form.gradeLevel) errors.gradeLevel = 'اختر الصف الدراسي'
  if (!form.room.trim()) errors.room = 'رقم القاعة مطلوب'
  if (!form.homeroomTeacherId) errors.homeroomTeacherId = 'اختر رائد الفصل'

  if (!form.capacity) {
    errors.capacity = 'الطاقة الاستيعابية مطلوبة'
  } else if (capacity < 10 || capacity > 50) {
    errors.capacity = 'يجب أن تكون بين 10 و 50 مقعداً'
  }

  return errors
}