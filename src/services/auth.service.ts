
import { supabase } from './supabase'

// Sign in
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw new Error(error.message)

  return data
}

// Sign out
export async function signOut() {
  const { error } = await supabase.auth.signOut()

  if (error) throw new Error(error.message)
}

// Get current user
export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser()

  if (error) throw new Error(error.message)

  return data.user
}

// Get current session
export async function getSession() {
  const { data, error } = await supabase.auth.getSession()

  if (error) throw new Error(error.message)

  return data.session
}
