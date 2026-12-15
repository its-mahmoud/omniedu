import { useState } from 'react'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'

interface ClassCount {
  id: string
  label: string
  name: string
  count: number
}

interface ClassesChartProps {
  data: ClassCount[]
}

export default function ClassesChart({ data }: ClassesChartProps) {
  const [selected, setSelected] = useState(0)

  // Round the highest value up to the next 10 to build the Y axis.
  let maxCount = 10

  data.forEach((item) => {
    if (item.count > maxCount) maxCount = item.count
  })

  maxCount = Math.ceil(maxCount / 10) * 10

  const axisValues = [maxCount, maxCount / 2, 0]
  const selectedItem = data[selected]

  return (
    <Card
      title="توزيع الطلاب حسب الفصل"
      description={selectedItem ? `${selectedItem.name}: ${selectedItem.count} طالب` : 'اضغط على أي عمود لعرض عدد طلابه'}
      className="lg:col-span-2"
    >
      {data.length === 0 ? (
        <EmptyState title="لا توجد فصول" />
      ) : (
        <div className="flex gap-3">
          {/* Y axis */}
          <div className="flex h-60 flex-col justify-between pb-6 text-xs text-muted">
            {axisValues.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>

          {/* Bars */}
          <div className="flex h-60 flex-1 items-end justify-between gap-2 overflow-x-auto border-b border-line pb-6 sm:gap-4">
            {data.map((item, index) => (
              <div key={item.id} className="relative flex h-full min-w-6 flex-1 flex-col items-center justify-end">
                {selected === index && (
                  <span className="mb-1.5 rounded-lg bg-navy px-2.5 py-1 text-xs font-bold text-white">
                    {item.count}
                  </span>
                )}

                <button
                  type="button"
                  aria-label={`${item.name}: ${item.count} طالب`}
                  title={item.name}
                  onClick={() => setSelected(index)}
                  className={`w-full max-w-7 rounded-md transition-colors ${
                    selected === index ? 'bg-brand' : 'bg-[#E7ECF1] hover:bg-line'
                  }`}
                  style={{ height: `${(item.count / maxCount) * 100}%` }}
                />

                <span className="absolute -bottom-6 text-xs text-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}