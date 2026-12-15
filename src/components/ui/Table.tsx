import type { Key, ReactNode } from 'react'
import EmptyState from './EmptyState'
import LoadingSpinner from './LoadingSpinner'

export interface TableColumn<T> {
  key: string
  header: ReactNode
  render: (row: T, index: number) => ReactNode
  className?: string
  headerClassName?: string
}

interface TableProps<T> {
  columns: TableColumn<T>[]
  data: T[]
  rowKey: (row: T) => Key
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: ReactNode
  ariaLabel?: string
  className?: string
  footer?: ReactNode
  rowClassName?: (row: T) => string
}

export default function Table<T>({
  columns,
  data,
  rowKey,
  loading = false,
  emptyTitle = 'لا توجد بيانات',
  emptyDescription,
  emptyAction,
  ariaLabel = 'جدول البيانات',
  className = '',
  footer,
  rowClassName,
}: TableProps<T>) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-card shadow-card ${className}`}
      aria-busy={loading}
    >
      <div className="overflow-x-auto">
        <table
          aria-label={ariaLabel}
          className="w-full border-collapse text-start"
        >
          <thead>
            <tr className="border-b border-line bg-surface text-sm text-muted">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`whitespace-nowrap px-4 py-3.5 font-bold ${column.headerClassName ?? 'text-start'}`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line text-sm">

            {loading && (
              <tr>
                <td colSpan={columns.length}>
                  <LoadingSpinner
                    label="جاري تحميل البيانات..."
                    className="min-h-56"
                  />
                </td>
              </tr>
            )}

            {!loading && data.length === 0 && (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                    action={emptyAction}
                  />
                </td>
              </tr>
            )}

            {!loading && data.map((row, index) => (
              <tr
                key={rowKey(row)}
                className={`group transition-colors hover:bg-chip ${rowClassName ? rowClassName(row) : ''}`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`whitespace-nowrap px-4 py-4 text-ink ${column.className ?? ''}`}
                  >
                    {column.render(row, index)}
                  </td>
                ))}
              </tr>
            ))}

          </tbody>
        </table>
      </div>

      {footer && (
        <div className="border-t border-line bg-surface">
          {footer}
        </div>
      )}
    </div>
  )
}