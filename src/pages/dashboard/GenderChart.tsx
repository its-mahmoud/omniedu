import Card from '../../components/ui/Card'

interface GenderChartProps {
  males: number
  females: number
}

export default function GenderChart({ males, females }: GenderChartProps) {
  const total = males + females
  const malePercent = Math.round((males / total) * 100)
  const femalePercent = 100 - malePercent

  return (
    <Card title="الطلاب حسب الجنس" description="نسبة الذكور والإناث من إجمالي الطلاب">
      <div className="flex h-52 items-center justify-center">
        <div className="flex size-40 items-center justify-center rounded-full bg-brand text-3xl font-bold text-white">
          {malePercent}%
        </div>

        <div className="-ms-6 flex size-36 items-center justify-center rounded-full bg-navy-soft text-3xl font-bold text-white">
          {femalePercent}%
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-8 border-t border-line pt-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full bg-brand" />
          <span className="text-muted">ذكور</span>
          <span className="font-bold text-ink">{males}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full bg-navy-soft" />
          <span className="text-muted">إناث</span>
          <span className="font-bold text-ink">{females}</span>
        </div>
      </div>
    </Card>
  )
}