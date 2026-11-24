
import { Outlet } from 'react-router-dom'
import DashboardNavbar from '../components/layout/DashboardNavbar'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <DashboardNavbar />

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}
