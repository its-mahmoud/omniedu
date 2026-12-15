
import { supabase } from './supabase'
import type { Student } from '../types/student.types'

// Get all students
export async function getStudents(): Promise<Student[]> {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('fullName')

  if (error) {
    throw new Error(error.message)
  }

  return data.map((student) => ({
    ...student,
    avatar: student.avatar ?? undefined,
  }))
}

// Get a student by ID
export async function getStudentById(id: string): Promise<Student> {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return {
    ...data,
    avatar: data.avatar ?? undefined,
  }
}

export type StudentInput = Omit<Student, 'id' | 'avatar'>

export async function addStudent(values: StudentInput): Promise<Student> {
  const { data, error } = await supabase.from('students').insert(values).select().single()
  if (error) throw new Error(error.message)
  return { ...data, avatar: data.avatar ?? undefined }
}

export async function updateStudent(id: string, values: Partial<StudentInput>): Promise<Student> {
  const { data, error } = await supabase.from('students').update(values).eq('id', id).select().single()
  if (error) throw new Error(error.message)
  return { ...data, avatar: data.avatar ?? undefined }
}
