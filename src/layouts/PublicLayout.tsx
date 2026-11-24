
import { Outlet } from 'react-router-dom'
import PublicNavbar from '../components/layout/PublicNavbar'

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-card">
      <PublicNavbar />

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}
