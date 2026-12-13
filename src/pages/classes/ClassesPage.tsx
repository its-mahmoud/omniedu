import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Armchair,
  BookOpen,
  Building,
  ChartPie,
  ChevronLeft,
  CircleCheck,
  DoorOpen,
  Download,
  LayoutGrid,
  List,
  ListFilter,
  Plus,
  TrendingUp,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import Alert from '../../components/ui/Alert'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/ui/EmptyState'
import Select from '../../components/ui/Select'
import Table from '../../components/ui/Table'
import type { TableColumn } from '../../components/ui/Table'
import { ROUTES } from '../../constants/routes'
import type { EducationStage } from '../../types/common.types'
import ClassesStatCard from './ClassesStatCard'
import ClassroomCard from './ClassroomCard'
import ClassroomModal from './ClassroomModal'
import {
  gradeOptions,
  getOccupancy,
  getStatus,
  getTeacher,
  sampleClassrooms,
  stageLabels,
  stageOptions,
  statusOptions,
} from './classesData'
import type { ClassroomForm, ClassroomItem } from './classesData'

export default function ClassesPage() {
  const navigate = useNavigate()

  const [classrooms, setClassrooms] = useState<ClassroomItem[]>(sampleClassrooms)
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('all')
  const [grade, setGrade] = useState('all')
  const [status, setStatus] = useState('all')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(6)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<ClassroomItem | null>(null)
  const [message, setMessage] = useState('')

  // Statistics for all classrooms
  let totalStudents = 0
  let totalCapacity = 0
  let fullCount = 0

  classrooms.forEach((classroom) => {
    totalStudents += classroom.students
    totalCapacity += classroom.capacity

    if (getStatus(classroom) === 'full') {
      fullCount++
    }
  })

  const occupancy = Math.round((totalStudents / totalCapacity) * 100)
  const vacantCount = classrooms.length - fullCount
  const remainingSeats = totalCapacity - totalStudents

  // Search and filters
  const filteredClassrooms = classrooms.filter((classroom) => {
    const teacherName = getTeacher(classroom.homeroomTeacherId)?.fullName ?? ''
    const text = search.trim()

    const matchesSearch =
      classroom.name.includes(text) ||
      classroom.room.includes(text) ||
      teacherName.includes(text)

    const matchesStage = stage === 'all' || classroom.stage === stage
    const matchesGrade = grade === 'all' || String(classroom.gradeLevel) === grade
    const matchesStatus = status === 'all' || getStatus(classroom) === status

    return matchesSearch && matchesStage && matchesGrade && matchesStatus
  })

  const pageClassrooms = filteredClassrooms.slice(
    (page - 1) * pageSize,
    page * pageSize
  )

  function changeFilter(setter: (value: string) => void, value: string) {
    setter(value)
    setPage(1)
  }

  function resetFilters() {
    setSearch('')
    setStage('all')
    setGrade('all')
    setStatus('all')
    setPage(1)
  }

  function openAddModal() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEditModal(classroom: ClassroomItem) {
    setEditing(classroom)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditing(null)
  }

  function saveClassroom(form: ClassroomForm) {
    const values = {
      name: form.name.trim(),
      stage: form.stage as EducationStage,
      gradeLevel: Number(form.gradeLevel),
      room: form.room.trim(),
      capacity: Number(form.capacity),
      homeroomTeacherId: form.homeroomTeacherId,
    }

    if (editing) {
      setClassrooms(
        classrooms.map((classroom) =>
          classroom.id === editing.id ? { ...classroom, ...values } : classroom
        )
      )
      setMessage('تم حفظ تعديلات الفصل بنجاح.')
    } else {
      const newClassroom: ClassroomItem = {
        ...values,
        id: `c${classrooms.length + 1}`,
        academicYear: '2024 - 2025',
        students: 0,
        weeklyLessons: 30,
        icon: BookOpen,
      }

      setClassrooms([newClassroom, ...classrooms])
      setPage(1)
      setMessage('تمت إضافة الفصل الجديد بنجاح.')
    }

    closeModal()
  }

  const columns: TableColumn<ClassroomItem>[] = [
    {
      key: 'name',
      header: 'الفصل',
      render: (classroom) => <span className="font-bold">{classroom.name}</span>,
    },
    {
      key: 'stage',
      header: 'المرحلة',
      render: (classroom) => stageLabels[classroom.stage],
    },
    {
      key: 'room',
      header: 'القاعة',
      render: (classroom) => classroom.room,
    },
    {
      key: 'teacher',
      header: 'رائد الفصل',
      render: (classroom) => getTeacher(classroom.homeroomTeacherId)?.fullName,
    },
    {
      key: 'capacity',
      header: 'الطلاب',
      render: (classroom) => `${classroom.students} / ${classroom.capacity}`,
    },
    {
      key: 'occupancy',
      header: 'الإشغال',
      render: (classroom) => (
        <Badge variant={getOccupancy(classroom) === 100 ? 'success' : 'neutral'}>
          {getOccupancy(classroom)}%
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'الإجراءات',
      render: (classroom) => (
        <button
          type="button"
          onClick={() => openEditModal(classroom)}
          className="h-8 rounded-lg bg-navy-soft px-2.5 text-xs font-semibold text-white hover:bg-navy"
        >
          التفاصيل
        </button>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="إدارة الفصول الدراسية"
        description="متابعة وتوزيع الشعب الدراسية، الطاقة الاستيعابية، ورواد الفصول للعام الدراسي الحالي 2024 - 2025"
        breadcrumb={
          <>
            <span>الرئيسية</span>
            <ChevronLeft size={14} />
            <span className="font-semibold text-brand">الفصول الدراسية</span>
          </>
        }
        actions={
          <>
            <Button
              variant="secondary"
              icon={<Download size={18} />}
              disabled
              className="border border-white/10"
            >
              تصدير القوائم
            </Button>

            <Button icon={<Plus size={20} />} onClick={openAddModal}>
              إضافة فصل جديد
            </Button>
          </>
        }
      />

      <div className="mx-auto -mt-8 max-w-[1440px] px-4 pb-16 md:px-8">

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ClassesStatCard
            title="إجمالي الفصول الدراسية"
            value={classrooms.length}
            unit="شعبة معتمدة"
            note="+2 فصول عن العام الماضي"
            noteIcon={<TrendingUp size={14} />}
            icon={<Building size={24} />}
          />

          <ClassesStatCard
            featured
            title="نسبة الإشغال الكلي"
            value={`${occupancy}%`}
            unit="معدل ممتاز"
            note={`${totalStudents} / ${totalCapacity} طالب`}
            noteIcon={<ChartPie size={14} />}
            icon={<Users size={24} />}
          />

          <ClassesStatCard
            title="فصول مكتملة السعة"
            value={fullCount}
            unit="فصل ممتلئ"
            note="طاقة استيعابية 100%"
            noteIcon={<CircleCheck size={14} />}
            icon={<CircleCheck size={24} />}
          />

          <ClassesStatCard
            title="فصول شاغرة جزئياً"
            value={vacantCount}
            unit="فصول متاحة"
            note={`${remainingSeats} مقعد متبقٍ للتسجيل`}
            noteIcon={<Armchair size={14} />}
            icon={<DoorOpen size={24} />}
          />
        </section>

        {/* Search and filters */}
        <section className="mb-6 rounded-xl border border-line bg-card p-4 shadow-card">
          <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
            <SearchBar
              value={search}
              onChange={(value) => changeFilter(setSearch, value)}
              placeholder="بحث باسم الفصل، القاعة، أو رائد الفصل..."
              className="flex-1 lg:min-w-[280px]"
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Select
                aria-label="المرحلة"
                options={[{ value: 'all', label: 'المرحلة: الكل' }, ...stageOptions]}
                value={stage}
                onChange={(event) => changeFilter(setStage, event.target.value)}
              />

              <Select
                aria-label="الصف"
                options={[{ value: 'all', label: 'جميع الصفوف' }, ...gradeOptions]}
                value={grade}
                onChange={(event) => changeFilter(setGrade, event.target.value)}
              />

              <div className="col-span-2 sm:col-span-1">
                <Select
                  aria-label="الحالة"
                  options={[{ value: 'all', label: 'الحالة: الكل' }, ...statusOptions]}
                  value={status}
                  onChange={(event) => changeFilter(setStatus, event.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-line pt-3 lg:justify-end lg:border-t-0 lg:pt-0">
              <div className="flex items-center rounded-lg bg-chip p-1">
                <button
                  type="button"
                  title="عرض بطاقات"
                  aria-label="عرض بطاقات"
                  onClick={() => setView('grid')}
                  className={`flex size-8 items-center justify-center rounded-md ${
                    view === 'grid' ? 'bg-card text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  <LayoutGrid size={18} />
                </button>

                <button
                  type="button"
                  title="عرض جدول"
                  aria-label="عرض جدول"
                  onClick={() => setView('list')}
                  className={`flex size-8 items-center justify-center rounded-md ${
                    view === 'list' ? 'bg-card text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>

              <Button
                variant="outline"
                icon={<ListFilter size={18} />}
                onClick={resetFilters}
                className="text-muted"
              >
                إعادة ضبط
              </Button>
            </div>
          </div>
        </section>

        {message && (
          <Alert
            variant="success"
            className="mb-6"
            onClose={() => setMessage('')}
          >
            {message}
          </Alert>
        )}

        {/* Classrooms */}
        {view === 'grid' && pageClassrooms.length > 0 && (
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pageClassrooms.map((classroom) => (
              <ClassroomCard
                key={classroom.id}
                classroom={classroom}
                onDetails={() => openEditModal(classroom)}
                onSchedule={() => navigate(ROUTES.SCHEDULE)}
              />
            ))}
          </section>
        )}

        {view === 'grid' && pageClassrooms.length === 0 && (
          <div className="rounded-xl border border-line bg-card shadow-card">
            <EmptyState
              title="لا توجد فصول مطابقة"
              description="جرّب تغيير كلمات البحث أو إعادة ضبط الفلاتر."
              action={
                <Button variant="outline" onClick={resetFilters}>
                  إعادة ضبط الفلاتر
                </Button>
              }
            />
          </div>
        )}

        {view === 'list' && (
          <Table
            columns={columns}
            data={pageClassrooms}
            rowKey={(classroom) => classroom.id}
            ariaLabel="جدول الفصول الدراسية"
            emptyTitle="لا توجد فصول مطابقة"
            emptyDescription="جرّب تغيير كلمات البحث أو إعادة ضبط الفلاتر."
          />
        )}

        {/* Pagination */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 rounded-xl border border-line bg-card px-4 shadow-card sm:flex-row">
          <p className="pt-3 text-sm text-muted sm:pt-0">
            عرض <span className="font-bold text-ink">{pageClassrooms.length}</span> من أصل{' '}
            <span className="font-bold text-ink">{filteredClassrooms.length}</span> فصل دراسي
          </p>

          <Pagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredClassrooms.length}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setPage(1)
            }}
            pageSizeOptions={[6, 12, 24]}
          />
        </div>
      </div>

      {modalOpen && (
        <ClassroomModal
          classroom={editing}
          onClose={closeModal}
          onSave={saveClassroom}
        />
      )}
    </div>
  )
}