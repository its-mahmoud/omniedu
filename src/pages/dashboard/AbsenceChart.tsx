import Card from '../../components/ui/Card'
import type { DayAbsence } from './dashboardData'

interface AbsenceChartProps {
  data: DayAbsence[]
}

export default function AbsenceChart({ data }: AbsenceChartProps) {
  // Find the day with the highest absence to highlight it.
  let maxCount = 0

  data.forEach((item) => {
    if (item.count > maxCount) {
      maxCount = item.count
    }
  })

  return (
    <Card title="الغياب الأسبوعي" description="عدد الطلاب الغائبين في كل يوم">
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.day}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted">{item.day}</span>
              <span className="font-bold text-ink">{item.count} طلاب</span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E7ECF1]">
              <div
                className={`h-full rounded-full ${item.count === maxCount ? 'bg-brand' : 'bg-navy-soft'}`}
                style={{ width: `${(item.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}