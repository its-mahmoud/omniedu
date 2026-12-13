import { useState } from 'react'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import { activities, activityTabs } from './dashboardData'

export default function RecentActivity() {
  const [tab, setTab] = useState('all')

  const filteredActivities = activities.filter(
    (activity) => tab === 'all' || activity.type === tab
  )

  return (
    <Card title="آخر النشاطات" description="أحدث العمليات على النظام">
      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {activityTabs.map((item) => (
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

      {filteredActivities.length === 0 && (
        <EmptyState title="لا توجد نشاطات" className="py-6!" />
      )}

      <ul className="divide-y divide-line">
        {filteredActivities.map((activity) => {
          const Icon = activity.icon

          return (
            <li key={activity.id} className="flex items-start gap-3 py-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chip text-ink">
                <Icon size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">
                  {activity.title}
                </p>

                <span className="text-xs text-muted">
                  {activity.time}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}