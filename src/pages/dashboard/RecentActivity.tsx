import { useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import type { Attendance } from '../../types/attendance.types'
import type { Classroom } from '../../types/classroom.types'
import type { Student } from '../../types/student.types'
import { attendanceTabs, statusLabels } from './dashboardData'

interface RecentActivityProps {
  attendance: Attendance[]
  students: Student[]
  classrooms: Classroom[]
}

export default function RecentActivity({ attendance, students, classrooms }: RecentActivityProps) {
  const [tab, setTab] = useState('all')

  // Newest records first, then keep the latest 6.
  const latestRecords = attendance
    .filter((record) => tab === 'all' || record.status === tab)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)

  return (
    <Card title="آخر سجلات الحضور اليومي" description="أحدث السجلات اليومية حسب تاريخ الحضور">
      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {attendanceTabs.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setTab(item.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              tab === item.value
                ? 'bg-navy text-brand'
                : 'bg-chip text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {latestRecords.length === 0 && (
        <EmptyState title="لا توجد سجلات" className="py-6!" />
      )}

      <ul className="divide-y divide-line">
        {latestRecords.map((record) => {
          const student = students.find((item) => item.id === record.studentId)
          const classroom = classrooms.find((item) => item.id === record.classroomId)

          return (
            <li key={record.id} className="flex items-start gap-3 py-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chip text-ink">
                <CalendarCheck size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">
                  {student?.fullName ?? 'طالب غير معروف'}
                </p>

                <span className="text-xs text-muted">
                  {classroom?.name ?? '—'} · {record.date}
                </span>
              </div>

              <Badge variant={record.status === 'absent' ? 'danger' : record.status === 'late' ? 'warning' : record.status === 'excused' ? 'neutral' : 'success'}>
                {statusLabels[record.status]}
              </Badge>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}