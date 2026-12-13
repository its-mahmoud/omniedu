import { useState } from 'react'
import Card from '../../components/ui/Card'
import type { ClassCount } from './dashboardData'

interface ClassesChartProps {
  data: ClassCount[]
}

const MAX_STUDENTS = 40
const axisValues = [40, 30, 20, 10, 0]

export default function ClassesChart({ data }: ClassesChartProps) {
  const [selected, setSelected] = useState(6)

  return (
    <Card
      title="توزيع الطلاب حسب الفصل"
      description="اضغط على أي عمود لعرض عدد طلابه"
      className="lg:col-span-2"
    >
      <div className="flex gap-3">
        {/* Y axis */}
        <div className="flex h-60 flex-col justify-between pb-6 text-xs text-muted">
          {axisValues.map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex h-60 flex-1 items-end justify-between gap-2 border-b border-line pb-6 sm:gap-4">
          {data.map((item, index) => (
            <div key={item.label} className="relative flex h-full flex-1 flex-col items-center justify-end">
              {selected === index && (
                <span className="mb-1.5 rounded-lg bg-navy px-2.5 py-1 text-xs font-bold text-white">
                  {item.count}
                </span>
              )}

              <button
                type="button"
                aria-label={`${item.label}: ${item.count} طالب`}
                onClick={() => setSelected(index)}
                className={`w-full max-w-7 rounded-md transition-colors ${
                  selected === index ? 'bg-brand' : 'bg-[#E7ECF1] hover:bg-line'
                }`}
                style={{ height: `${(item.count / MAX_STUDENTS) * 100}%` }}
              />

              <span className="absolute -bottom-6 text-xs text-muted">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}