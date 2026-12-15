import type { Classroom } from '../../types/classroom.types'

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
  { value: '1', label: 'الصف الأول' },
  { value: '2', label: 'الصف الثاني' },
  { value: '3', label: 'الصف الثالث' },
  { value: '4', label: 'الصف الرابع' },
  { value: '5', label: 'الصف الخامس' },
  { value: '6', label: 'الصف السادس' },
  { value: '7', label: 'الصف السابع' },
  { value: '8', label: 'الصف الثامن' },
  { value: '9', label: 'الصف التاسع' },
  { value: '10', label: 'الصف العاشر' },
  { value: '11', label: 'الصف الحادي عشر' },
  { value: '12', label: 'الصف الثاني عشر' },
]

export function gradesForStage(stage: string) {
  return gradeOptions.filter(({ value }) => {
    const grade = Number(value)
    return stage === 'primary' ? grade <= 6 : stage === 'middle' ? grade >= 7 && grade <= 9 : stage === 'secondary' ? grade >= 10 : true
  })
}

export const statusOptions = [
  { value: 'full', label: 'نشط ومكتمل' },
  { value: 'available', label: 'متاح للتسجيل' },
  { value: 'preparing', label: 'قيد التجهيز' },
]

export const emptyForm: ClassroomForm = {
  name: '',
  stage: '',
  gradeLevel: '',
  room: '',
  capacity: '',
  homeroomTeacherId: '',
}

export function getOccupancy(students: number, capacity: number) {
  if (capacity === 0) return 0
  return Math.round((students / capacity) * 100)
}

export function getStatus(students: number, capacity: number) {
  if (students === 0) return 'preparing'
  if (students >= capacity) return 'full'
  return 'available'
}

export function toForm(classroom: Classroom): ClassroomForm {
  return {
    name: classroom.name,
    stage: classroom.stage,
    gradeLevel: String(classroom.gradeLevel),
    room: classroom.room,
    capacity: String(classroom.capacity),
    homeroomTeacherId: classroom.homeroomTeacherId,
  }
}

export function validateForm(form: ClassroomForm) {
  const errors: Partial<ClassroomForm> = {}
  const capacity = Number(form.capacity)

  if (!form.name.trim()) errors.name = 'اسم الفصل مطلوب'
  if (!form.stage) errors.stage = 'اختر المرحلة الدراسية'
  if (!gradesForStage(form.stage).some(option => option.value === form.gradeLevel)) errors.gradeLevel = 'اختر صفاً مناسباً للمرحلة'
  if (!form.room.trim()) errors.room = 'رقم القاعة مطلوب'
  if (!form.homeroomTeacherId) errors.homeroomTeacherId = 'اختر رائد الفصل'

  if (!form.capacity) {
    errors.capacity = 'الطاقة الاستيعابية مطلوبة'
  } else if (!Number.isInteger(capacity) || capacity < 10 || capacity > 50) {
    errors.capacity = 'يجب أن تكون بين 10 و 50 مقعداً'
  }

  return errors
}