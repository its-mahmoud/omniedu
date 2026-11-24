import { ChevronRight, ChevronLeft } from 'lucide-react'

interface PaginationProps {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]
  className?: string
}

export default function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50],
  className = '',
}: PaginationProps) {
  const safePageSize = Math.max(1, pageSize)
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize))
  const currentPage = Math.min(Math.max(1, page), totalPages)

  const pages: number[] = []

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - currentPage) <= 1 ||
      (currentPage <= 2 && i <= 3) ||
      (currentPage >= totalPages - 1 && i >= totalPages - 2)
    ) {
      pages.push(i)
    }
  }

  const navigationButtonClass =
    'flex h-8 items-center justify-center gap-1 rounded border border-line bg-card px-3 text-ink transition-colors hover:bg-chip disabled:opacity-50 disabled:hover:bg-card'

  return (
    <nav
      aria-label="التنقل بين صفحات البيانات"
      className={`flex flex-col items-center justify-between gap-3 px-4 py-3 text-xs text-muted sm:flex-row ${className}`}
    >
      {/* Page Size and Page Information */}
      <div className="flex flex-wrap items-center gap-2">

        <label htmlFor="pagination-page-size">
          صفوف لكل صفحة:
        </label>

        <select
          id="pagination-page-size"
          value={pageSize}
          disabled={!onPageSizeChange}
          onChange={(event) => {
            onPageSizeChange?.(Number(event.target.value))
          }}
          className="h-8 rounded border border-line bg-card pe-6 ps-2 text-xs font-medium text-ink focus:border-brand focus:outline-none"
        >
          {pageSizeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <span className="ms-2">
          الصفحة {currentPage} من {totalPages}
        </span>

      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-1">

        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={navigationButtonClass}
        >
          <ChevronRight size={14} />
          <span>السابق</span>
        </button>

        {pages.map((number, index) => (
          <div key={number} className="flex items-center gap-1">

            {index > 0 && number - pages[index - 1] > 1 && (
              <span className="px-1">...</span>
            )}

            <button
              type="button"
              aria-current={number === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(number)}
              className={`
                flex size-8 items-center justify-center rounded
                transition-colors
                ${
                  number === currentPage
                    ? 'bg-navy font-bold text-brand'
                    : 'border border-line bg-card text-ink hover:bg-chip'
                }
              `}
            >
              {number}
            </button>

          </div>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={navigationButtonClass}
        >
          <span>التالي</span>
          <ChevronLeft size={14} />
        </button>

      </div>
    </nav>
  )
}