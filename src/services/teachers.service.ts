import { supabase } from './supabase'
import type { Teacher } from '../types/teacher.types'

export type TeacherInput = Omit<Teacher, 'id' | 'avatar'> & {
  avatar?: string | null
}

function normalizeTeacher(row: TeacherInput & { id: string }): Teacher {
  return {
    ...row,
    avatar: row.avatar ?? undefined,
  }
}

// Read all records
export async function getTeachers(): Promise<Teacher[]> {
  const { data, error } = await supabase
    .from('teachers')
    .select('*')
    .order('fullName')

  if (error) throw new Error(error.message)
  return data.map(normalizeTeacher)
}

// Read one record
export async function getTeacherById(id: string): Promise<Teacher> {
  const { data, error } = await supabase
    .from('teachers')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return normalizeTeacher(data)
}

// Create a record
export async function addTeacher(values: TeacherInput): Promise<Teacher> {
  const { data, error } = await supabase
    .from('teachers')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeTeacher(data)
}

// Update a record
export async function updateTeacher(id: string, values: Partial<TeacherInput>): Promise<Teacher> {
  const { data, error } = await supabase
    .from('teachers')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeTeacher(data)
}

// Delete a record
export async function deleteTeacher(id: string): Promise<void> {
  const { error } = await supabase
    .from('teachers')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
