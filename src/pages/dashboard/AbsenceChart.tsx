import Card from '../../components/ui/Card'
import type { Attendance } from '../../types/attendance.types'
import EmptyState from '../../components/ui/EmptyState'
import { getWeekStart, weekDays } from './dashboardData'

interface AbsenceChartProps {
  attendance: Attendance[]
  today: string
}

export default function AbsenceChart({ attendance, today }: AbsenceChartProps) {
  // Count absent records for each school day (Sunday to Thursday).
  const counts = [0, 0, 0, 0, 0]

  const start = getWeekStart(today)
  const weekRecords = attendance.filter(record => record.date >= start && record.date <= today)
  weekRecords.forEach((record) => {
    const day = new Date(record.date).getUTCDay()

    if ((record.status === 'absent' || record.status === 'excused') && day < 5) {
      counts[day]++
    }
  })

  const maxCount = Math.max(...counts)

  return (
    <Card title="الغياب اليومي هذا الأسبوع" description={`من ${start} إلى ${today} · بعذر وبدون عذر`}>
      {!weekRecords.some(record => new Date(record.date).getUTCDay() < 5) ? <EmptyState title="لا توجد سجلات يومية لهذا الأسبوع" /> : (
      <div className="space-y-4">
        {weekDays.map((day, index) => (
          <div key={day}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted">{day}</span>
              <span className="font-bold text-ink">{counts[index]} حالة</span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full ${counts[index] === maxCount && maxCount > 0 ? 'bg-brand' : 'bg-navy-soft'}`}
                style={{ width: maxCount > 0 ? `${(counts[index] / maxCount) * 100}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
      )}
    </Card>
  )
}