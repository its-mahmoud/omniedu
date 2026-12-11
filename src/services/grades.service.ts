import { supabase } from './supabase'
import type { Grade } from '../types/grade.types'

export type GradeInput = Omit<Grade, 'id' | 'notes'> & {
  notes?: string | null
}

function normalizeGrade(row: GradeInput & { id: string }): Grade {
  return {
    ...row,
    notes: row.notes ?? undefined,
  }
}

// Read all records
export async function getGrades(): Promise<Grade[]> {
  const { data, error } = await supabase
    .from('grades')
    .select('*')
    .order('id')

  if (error) throw new Error(error.message)
  return data.map(normalizeGrade)
}

// Read one record
export async function getGradeById(id: string): Promise<Grade> {
  const { data, error } = await supabase
    .from('grades')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return normalizeGrade(data)
}

// Create a record
export async function addGrade(values: GradeInput): Promise<Grade> {
  const { data, error } = await supabase
    .from('grades')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeGrade(data)
}

// Update a record
export async function updateGrade(id: string, values: Partial<GradeInput>): Promise<Grade> {
  const { data, error } = await supabase
    .from('grades')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeGrade(data)
}

// Delete a record
export async function deleteGrade(id: string): Promise<void> {
  const { error } = await supabase
    .from('grades')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
