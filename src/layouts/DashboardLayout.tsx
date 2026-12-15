import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Navigate, Outlet } from 'react-router-dom'
import DashboardNavbar from '../components/layout/DashboardNavbar'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { ROUTES } from '../constants/routes'
import { supabase } from '../services/supabase'

export default function DashboardLayout() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (session === undefined) return <LoadingSpinner fullPage label="جاري التحقق من الجلسة..." />
  if (!session) return <Navigate to={ROUTES.LOGIN} replace />

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <DashboardNavbar userName={session.user.email ?? 'المستخدم'} />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}
