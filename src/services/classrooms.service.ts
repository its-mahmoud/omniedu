import { supabase } from './supabase'
import type { Classroom } from '../types/classroom.types'

export type ClassroomInput = Omit<Classroom, 'id'>

// Read all records
export async function getClassrooms(): Promise<Classroom[]> {
  const { data, error } = await supabase
    .from('classrooms')
    .select('*')
    .order('name')

  if (error) throw new Error(error.message)
  return data
}

// Read one record
export async function getClassroomById(id: string): Promise<Classroom> {
  const { data, error } = await supabase
    .from('classrooms')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Create a record
export async function addClassroom(values: ClassroomInput): Promise<Classroom> {
  const { data, error } = await supabase
    .from('classrooms')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Update a record
export async function updateClassroom(id: string, values: Partial<ClassroomInput>): Promise<Classroom> {
  const { data, error } = await supabase
    .from('classrooms')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Delete a record
export async function deleteClassroom(id: string): Promise<void> {
  const { error } = await supabase
    .from('classrooms')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
