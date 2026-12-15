import { BookOpen, Clock } from 'lucide-react'
import type { Classroom } from '../../types/classroom.types'
import type { Teacher } from '../../types/teacher.types'
import { getOccupancy, stageLabels } from './classesData'

interface ClassroomCardProps {
  classroom: Classroom
  teacher?: Teacher
  students: number
  weeklyLessons: number
  onDetails: () => void
  onSchedule: () => void
}

export default function ClassroomCard({
  classroom,
  teacher,
  students,
  weeklyLessons,
  onDetails,
  onSchedule,
}: ClassroomCardProps) {
  const occupancy = getOccupancy(students, classroom.capacity)

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-line bg-card p-5 shadow-card transition-all hover:border-brand/50">
      <div>
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-chip text-ink transition-colors group-hover:bg-brand/15">
            <BookOpen size={24} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-ink">
              {classroom.name}
            </h3>

            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span>{stageLabels[classroom.stage]}</span>
              <span className="size-1 rounded-full bg-line" />
              <span>{classroom.room}</span>
            </div>
          </div>
        </div>

        {/* Homeroom teacher */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-line/60 bg-chip/60 p-3">
          <div>
            <span className="block text-xs text-muted">
              رائد الفصل
            </span>

            <span className="mt-0.5 block text-sm font-semibold text-ink">
              {teacher?.fullName ?? 'غير محدد'}
            </span>
          </div>

          <span className="text-xs text-muted">
            {teacher?.specialization}
          </span>
        </div>

        {/* Capacity */}
        <div className="mb-5">
          <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted">
              الطاقة الاستيعابية للطلاب
            </span>

            <span className="font-bold text-ink">
              {students} / {classroom.capacity} طالب ({occupancy}%)
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${Math.min(occupancy, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Clock size={16} />
          <span>{weeklyLessons} حصة أسبوعية</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSchedule}
            className="h-8 rounded-lg border border-line px-2.5 text-xs font-medium text-ink hover:bg-chip"
          >
            جدول الحصص
          </button>

          <button
            type="button"
            onClick={onDetails}
            className="h-8 rounded-lg bg-navy-soft px-2.5 text-xs font-semibold text-white hover:bg-navy"
          >
            التفاصيل
          </button>
        </div>
      </div>
    </div>
  )
}