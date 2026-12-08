import { supabase } from './supabase'
import type { Schedule } from '../types/schedule.types'

export type ScheduleInput = Omit<Schedule, 'id' | 'substituteTeacherId'> & {
  substituteTeacherId?: string | null
}

function normalizeSchedule(row: ScheduleInput & { id: string }): Schedule {
  return {
    ...row,
    substituteTeacherId: row.substituteTeacherId ?? undefined,
  }
}

// Read all records
export async function getSchedule(): Promise<Schedule[]> {
  const { data, error } = await supabase
    .from('schedule')
    .select('*')
    .order('period')

  if (error) throw new Error(error.message)
  return data.map(normalizeSchedule)
}

// Read one record
export async function getScheduleById(id: string): Promise<Schedule> {
  const { data, error } = await supabase
    .from('schedule')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return normalizeSchedule(data)
}

// Create a record
export async function addSchedule(values: ScheduleInput): Promise<Schedule> {
  const { data, error } = await supabase
    .from('schedule')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeSchedule(data)
}

// Update a record
export async function updateSchedule(id: string, values: Partial<ScheduleInput>): Promise<Schedule> {
  const { data, error } = await supabase
    .from('schedule')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeSchedule(data)
}

// Delete a record
export async function deleteSchedule(id: string): Promise<void> {
  const { error } = await supabase
    .from('schedule')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
