import Card from '../../components/ui/Card'
import type { Attendance } from '../../types/attendance.types'
import { weekDays } from './dashboardData'

interface AbsenceChartProps {
  attendance: Attendance[]
}

export default function AbsenceChart({ attendance }: AbsenceChartProps) {
  // Count absent records for each school day (Sunday to Thursday).
  const counts = [0, 0, 0, 0, 0]

  attendance.forEach((record) => {
    const day = new Date(record.date).getUTCDay()

    if (record.status === 'absent' && day < 5) {
      counts[day]++
    }
  })

  let maxCount = 0

  counts.forEach((count) => {
    if (count > maxCount) maxCount = count
  })

  return (
    <Card title="الغياب حسب أيام الأسبوع" description="مجموع حالات الغياب المسجلة في كل يوم">
      <div className="space-y-4">
        {weekDays.map((day, index) => (
          <div key={day}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted">{day}</span>
              <span className="font-bold text-ink">{counts[index]} حالة</span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E7ECF1]">
              <div
                className={`h-full rounded-full ${counts[index] === maxCount && maxCount > 0 ? 'bg-brand' : 'bg-navy-soft'}`}
                style={{ width: maxCount > 0 ? `${(counts[index] / maxCount) * 100}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}