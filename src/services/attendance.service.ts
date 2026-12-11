import { supabase } from './supabase'
import type { Attendance } from '../types/attendance.types'

export type AttendanceInput = Omit<Attendance, 'id' | 'scheduleId' | 'checkInTime' | 'checkOutTime' | 'excuse' | 'notes'> & {
  scheduleId?: string | null
  checkInTime?: string | null
  checkOutTime?: string | null
  excuse?: string | null
  notes?: string | null
}

function normalizeAttendance(row: AttendanceInput & { id: string }): Attendance {
  return {
    ...row,
    scheduleId: row.scheduleId ?? undefined,
    checkInTime: row.checkInTime ?? undefined,
    checkOutTime: row.checkOutTime ?? undefined,
    excuse: row.excuse ?? undefined,
    notes: row.notes ?? undefined,
  }
}

// Read all records
export async function getAttendance(): Promise<Attendance[]> {
  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .order('date')

  if (error) throw new Error(error.message)
  return data.map(normalizeAttendance)
}

// Read one record
export async function getAttendanceById(id: string): Promise<Attendance> {
  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw new Error(error.message)
  return normalizeAttendance(data)
}

// Create a record
export async function addAttendance(values: AttendanceInput): Promise<Attendance> {
  const { data, error } = await supabase
    .from('attendance')
    .insert(values)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeAttendance(data)
}

// Update a record
export async function updateAttendance(id: string, values: Partial<AttendanceInput>): Promise<Attendance> {
  const { data, error } = await supabase
    .from('attendance')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return normalizeAttendance(data)
}

// Delete a record
export async function deleteAttendance(id: string): Promise<void> {
  const { error } = await supabase
    .from('attendance')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw new Error(error.message)
}
