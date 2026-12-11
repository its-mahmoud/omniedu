
import { supabase } from '../services/supabase'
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
