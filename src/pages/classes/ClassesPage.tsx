import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Armchair,
  Building,
  CalendarDays,
  ChartPie,
  ChevronLeft,
  CircleCheck,
  DoorOpen,
  Download,
  LayoutGrid,
  List,
  ListFilter,
  Plus,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import Alert from '../../components/ui/Alert'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/ui/EmptyState'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import Select from '../../components/ui/Select'
import Table from '../../components/ui/Table'
import { getAcademicPeriod, todayDate } from '../../constants/academicCalendar'
import { ROUTES } from '../../constants/routes'
import { getSession } from '../../services/auth.service'
import { addClassroom, getClassrooms, updateClassroom } from '../../services/classrooms.service'
import { getStudents } from '../../services/students.service'
import { getSubjects } from '../../services/subjects.service'
import { getTeachers } from '../../services/teachers.service'
import type { Classroom } from '../../types/classroom.types'
import type { EducationStage } from '../../types/common.types'
import type { Student } from '../../types/student.types'
import type { Subject } from '../../types/subject.types'
import type { Teacher } from '../../types/teacher.types'
import ClassesStatCard from './ClassesStatCard'
import ClassroomCard from './ClassroomCard'
import ClassroomModal from './ClassroomModal'
import {
  getOccupancy,
  getStatus,
  gradesForStage,
  stageLabels,
  stageOptions,
  statusOptions,
} from './classesData'
import type { ClassroomForm } from './classesData'

export default function ClassesPage() {
  const navigate = useNavigate()

  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('all')
  const [grade, setGrade] = useState('all')
  const [status, setStatus] = useState('all')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(6)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Classroom | null>(null)
  const [message, setMessage] = useState('')
  const [needLogin, setNeedLogin] = useState(false)

  // Load all the data the page needs from Supabase.
  useEffect(() => {
    let active = true

    Promise.all([getClassrooms(), getTeachers(), getStudents(), getSubjects()])
      .then(([classroomsData, teachersData, studentsData, subjectsData]) => {
        if (!active) return
        setClassrooms(classroomsData)
        setTeachers(teachersData)
        setStudents(studentsData)
        setSubjects(subjectsData)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reload])

  function retry() {
    setLoading(true)
    setError('')
    setReload(reload + 1)
  }

  // Helpers that read from the loaded data
  function studentsCount(classroom: Classroom) {
    return students.filter(
      (student) => student.classroomId === classroom.id && student.status !== 'transferred'
    ).length
  }

  function weeklyLessons(classroom: Classroom) {
    let total = 0

    subjects.forEach((subject) => {
      if (subject.classroomIds.includes(classroom.id)) {
        total += subject.weeklyLessons
      }
    })

    return total
  }

  function teacherOf(classroom: Classroom) {
    return teachers.find((teacher) => teacher.id === classroom.homeroomTeacherId)
  }

  function statusOf(classroom: Classroom) {
    return getStatus(studentsCount(classroom), classroom.capacity)
  }

  // Statistics for all classrooms
  let totalStudents = 0
  let totalCapacity = 0
  let fullCount = 0

  classrooms.forEach((classroom) => {
    totalStudents += studentsCount(classroom)
    totalCapacity += classroom.capacity

    if (statusOf(classroom) === 'full') {
      fullCount++
    }
  })

  const occupancy = getOccupancy(totalStudents, totalCapacity)
  const vacantCount = classrooms.length - fullCount
  const remainingSeats = classrooms.reduce((sum, c) => sum + Math.max(c.capacity - studentsCount(c), 0), 0)
  const academicYear = getAcademicPeriod(todayDate())?.academicYear ?? ''

  // Search and filters
  const filteredClassrooms = classrooms.filter((classroom) => {
    const teacherName = teacherOf(classroom)?.fullName ?? ''
    const text = search.trim()

    const matchesSearch =
      classroom.name.includes(text) ||
      classroom.room.includes(text) ||
      teacherName.includes(text)

    const matchesStage = stage === 'all' || classroom.stage === stage
    const matchesGrade = grade === 'all' || String(classroom.gradeLevel) === grade
    const matchesStatus = status === 'all' || statusOf(classroom) === status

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

  // Saving needs a logged in user, so check the session first.
  async function openModal(classroom: Classroom | null) {
    setMessage('')
    setNeedLogin(false)

    try {
      const session = await getSession()

      if (!session) {
        setNeedLogin(true)
        return
      }

      setEditing(classroom)
      setModalOpen(true)
    } catch {
      setNeedLogin(true)
    }
  }

  function closeModal() {
    setModalOpen(false)
    setEditing(null)
  }

  async function saveClassroom(form: ClassroomForm) {
    const values = {
      name: form.name.trim(),
      stage: form.stage as EducationStage,
      gradeLevel: Number(form.gradeLevel),
      room: form.room.trim(),
      capacity: Number(form.capacity),
      homeroomTeacherId: form.homeroomTeacherId,
    }

    if (editing) {
      if (values.capacity < studentsCount(editing)) throw new Error('السعة أقل من عدد الطلاب المسجلين.')
      const saved = await updateClassroom(editing.id, values)

      setClassrooms(classrooms.map((classroom) => (classroom.id === saved.id ? saved : classroom)))
      setMessage('تم حفظ تعديلات الفصل بنجاح.')
    } else {
      if (!academicYear) throw new Error('التاريخ خارج التقويم الأكاديمي المعتمد.')
      const saved = await addClassroom({ ...values, academicYear })

      setClassrooms([saved, ...classrooms])
      setPage(1)
      setMessage('تمت إضافة الفصل الجديد بنجاح.')
    }

    closeModal()
  }

  return (
    <div>
      <PageHeader
        title="إدارة الفصول الدراسية"
        description="متابعة وتوزيع الشعب الدراسية، الطاقة الاستيعابية، ورواد الفصول"
        breadcrumb={
          <>
            <Link to={ROUTES.DASHBOARD}>الرئيسية</Link>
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

            <Button
              icon={<Plus size={20} />}
              disabled={loading || !!error}
              onClick={() => openModal(null)}
            >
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
            value={loading || error ? '—' : classrooms.length}
            unit="شعبة معتمدة"
            note={academicYear ? `العام الحالي: ${academicYear}` : 'خارج التقويم الأكاديمي'}
            noteIcon={<CalendarDays size={14} />}
            icon={<Building size={24} />}
          />

          <ClassesStatCard
            featured
            title="نسبة الإشغال الكلي"
            value={loading || error ? '—' : `${occupancy}%`}
            unit="من المقاعد"
            note={`${totalStudents} / ${totalCapacity} طالب`}
            noteIcon={<ChartPie size={14} />}
            icon={<Users size={24} />}
          />

          <ClassesStatCard
            title="فصول مكتملة السعة"
            value={loading || error ? '—' : fullCount}
            unit="فصل ممتلئ"
            note="طاقة استيعابية 100%"
            noteIcon={<CircleCheck size={14} />}
            icon={<CircleCheck size={24} />}
          />

          <ClassesStatCard
            title="فصول شاغرة جزئياً"
            value={loading || error ? '—' : vacantCount}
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
                onChange={(event) => { changeFilter(setStage, event.target.value); setGrade('all') }}
              />

              <Select
                aria-label="الصف"
                options={[{ value: 'all', label: 'جميع الصفوف' }, ...gradesForStage(stage)]}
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
          <Alert variant="success" className="mb-6" onClose={() => setMessage('')}>
            {message}
          </Alert>
        )}

        {needLogin && (
          <Alert variant="info" className="mb-6" onClose={() => setNeedLogin(false)}>
            يجب تسجيل الدخول لإضافة الفصول أو تعديلها.{' '}
            <button
              type="button"
              onClick={() => navigate(ROUTES.LOGIN)}
              className="font-bold underline"
            >
              تسجيل الدخول
            </button>
          </Alert>
        )}

        {/* Classrooms */}
        {loading ? (
          <LoadingSpinner label="جاري تحميل الفصول الدراسية..." className="py-20" />
        ) : error ? (
          <Alert variant="error" title="تعذر تحميل البيانات">
            {error}
            <div className="mt-3">
              <Button variant="outline" onClick={retry}>
                إعادة المحاولة
              </Button>
            </div>
          </Alert>
        ) : pageClassrooms.length === 0 ? (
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
        ) : view === 'grid' ? (
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pageClassrooms.map((classroom) => (
              <ClassroomCard
                key={classroom.id}
                classroom={classroom}
                teacher={teacherOf(classroom)}
                students={studentsCount(classroom)}
                weeklyLessons={weeklyLessons(classroom)}
                onDetails={() => openModal(classroom)}
                onSchedule={() => navigate(ROUTES.SCHEDULE)}
              />
            ))}
          </section>
        ) : (
          <Table
            ariaLabel="جدول الفصول الدراسية"
            data={pageClassrooms}
            rowKey={(classroom) => classroom.id}
            columns={[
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
                render: (classroom) => teacherOf(classroom)?.fullName ?? 'غير محدد',
              },
              {
                key: 'capacity',
                header: 'الطلاب',
                render: (classroom) => `${studentsCount(classroom)} / ${classroom.capacity}`,
              },
              {
                key: 'occupancy',
                header: 'الإشغال',
                render: (classroom) => (
                  <Badge variant={statusOf(classroom) === 'full' ? 'success' : 'neutral'}>
                    {getOccupancy(studentsCount(classroom), classroom.capacity)}%
                  </Badge>
                ),
              },
              {
                key: 'actions',
                header: 'الإجراءات',
                render: (classroom) => (
                  <button
                    type="button"
                    onClick={() => openModal(classroom)}
                    className="h-8 rounded-lg bg-navy-soft px-2.5 text-xs font-semibold text-white hover:bg-navy"
                  >
                    التفاصيل
                  </button>
                ),
              },
            ]}
          />
        )}

        {/* Pagination */}
        {!loading && !error && filteredClassrooms.length > 0 && (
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
        )}
      </div>

      {modalOpen && (
        <ClassroomModal
          classroom={editing}
          teachers={teachers}
          onClose={closeModal}
          onSave={saveClassroom}
        />
      )}
    </div>
  )
}