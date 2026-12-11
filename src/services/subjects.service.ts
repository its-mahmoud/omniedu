import { supabase } from './supabase'
import type { Subject } from '../types/subject.types'

export type SubjectInput = Omit<Subject, 'id'>

// Read all records
export async function getSubjects(): Promise<Subject[]> {
  const { data, error } = await supabase
    .from('subjects')
    .select('*')
    .order('name')

  if (error) throw new Error(error.message)
  return data
}

// Read one record
export async function getSubjectById(id: string): Promise<Subject> {
  const { data, error } = await supabase
    .from('subjects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Create a record
export async function addSubject(values: SubjectInput): Promise<Subject> {
  const { data, error } = await supabase
    .from('subjects')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Update a record
export async function updateSubject(id: string, values: Partial<SubjectInput>): Promise<Subject> {
  const { data, error } = await supabase
    .from('subjects')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Delete a record
export async function deleteSubject(id: string): Promise<void> {
  const { error } = await supabase
    .from('subjects')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
