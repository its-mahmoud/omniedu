import { useEffect, useState } from 'react'
import { BookOpen, CheckCircle, LayoutGrid, Clock } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Card from '../../components/ui/Card'
import StatCard from '../../components/ui/StatCard'
import Badge from '../../components/ui/Badge'
import Select from '../../components/ui/Select'
import EmptyState from '../../components/ui/EmptyState'
import type { Subject, SubjectStatus } from '../../types/subject.types'

import type { Teacher } from '../../types/teacher.types'
import type { Classroom } from '../../types/classroom.types'
import { getSubjects } from '../../services/subjects.service'
import { getTeachers } from '../../services/teachers.service'
import { getClassrooms } from '../../services/classrooms.service'

const stageLabels = {
  primary: 'المرحلة الابتدائية',
  middle: 'المرحلة المتوسطة',
  secondary: 'المرحلة الثانوية',
}

const typeLabels = {
  required: 'إجبارية',
  elective: 'اختيارية',
  practical: 'عملية',
}

const statusLabels = {
  approved: 'معتمدة',
  under_review: 'قيد المراجعة',
  incomplete: 'غير مكتملة',
}

export default function SubjectsPage() {
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('all')
  const [type, setType] = useState('all')
  const [status, setStatus] = useState('all')


  const [subjects, setSubjects] = useState<Subject[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lookupWarning, setLookupWarning] = useState('')

  // Load the real data when the page opens.
  useEffect(() => {
    async function loadData() {
      try {
        const subjectsData = await getSubjects()
        setSubjects(subjectsData)
      } catch (err) {
        setError('تعذر تحميل المواد: ' + String(err))
        setLoading(false)
        return
      }

      try {
        const teachersData = await getTeachers()
        setTeachers(teachersData)
      } catch {
        setLookupWarning('تعذر تحميل بعض بيانات المعلمين أو الفصول.')
      }

      try {
        const classroomsData = await getClassrooms()
        setClassrooms(classroomsData)
      } catch {
        setLookupWarning('تعذر تحميل بعض بيانات المعلمين أو الفصول.')
      }

      setLoading(false)
    }

    loadData()
  }, [])

  // Calculate the statistics using the loaded subjects.
  const dataReady = !loading && !error
  let approvedCount = 0
  const classroomIds: string[] = []

  for (const subject of subjects) {
    if (subject.status === 'approved') {
      approvedCount++
    }

    

    for (const id of subject.classroomIds) {
      if (!classroomIds.includes(id)) {
        classroomIds.push(id)
      }
    }
  }

  let approvedPercent = 0
  if (subjects.length > 0) {
    approvedPercent = Math.round((approvedCount / subjects.length) * 100)
  }

  const classroomCount = classroomIds.length

  // Search and filter subjects.
  const searchText = search.trim().toLowerCase()

  const filteredSubjects = subjects.filter((subject) => {
    const name = subject.name.toLowerCase()
    const code = subject.code.toLowerCase()

    if (!name.includes(searchText) && !code.includes(searchText)) {
      return false
    }

    if (stage !== 'all' && subject.stage !== stage) {
      return false
    }

    if (type !== 'all' && subject.type !== type) {
      return false
    }

    if (status !== 'all' && subject.status !== status) {
      return false
    }

    return true
  })

  // Find the names that match the IDs in each subject.
  function getTeacherName(id: string) {
    if (!id) {
      return 'غير معيّن'
    }

    for (const teacher of teachers) {
      if (teacher.id === id) {
        return teacher.fullName
      }
    }

    return 'غير متاح'
  }

  function getClassroomName(id: string) {
    for (const classroom of classrooms) {
      if (classroom.id === id) {
        return classroom.name
      }
    }

    return 'شعبة غير متاحة'
  }

  function getStatusColor(subjectStatus: SubjectStatus) {
    if (subjectStatus === 'approved') {
      return 'success'
    }

    if (subjectStatus === 'under_review') {
      return 'warning'
    }

    return 'neutral'
  }

  return (
    <div>
      <PageHeader
        title="إدارة المواد والمناهج التعليمية"
        description="تنظيم الخطط الدراسية، توزيع المناهج، وربط المقررات بالفصول ومعلمي الاختصاص."
        breadcrumb={<span>الرئيسية / المواد والمناهج الدراسية</span>}
        
      />

      <div className="relative mx-auto -mt-8 max-w-[1440px] space-y-6 px-4 pb-10 md:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">      
      <StatCard title="إجمالي المواد المقررة" value={dataReady ? subjects.length : '—'} icon={<BookOpen size={22} />} description="مادة" />
          <StatCard title="نسبة المواد المعتمدة" value={dataReady ? `${approvedPercent}%` : '—'} icon={<CheckCircle size={22} />} description="من إجمالي المواد" className="border-brand bg-brand/15" />
          <StatCard title="الشعب والفصول المرتبطة" value={dataReady ? classroomCount : '—'} icon={<LayoutGrid size={22} />} description="فصل" />
        </div>

        <Card contentClassName="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SearchBar value={search} onChange={setSearch} placeholder="ابحث باسم المادة أو الرمز الأكاديمي" />
            </div>
            <Select aria-label="المرحلة" value={stage} onChange={(event) => setStage(event.target.value)} options={[
              { value: 'all', label: 'المرحلة: الكل' },
              { value: 'primary', label: stageLabels.primary },
              { value: 'middle', label: stageLabels.middle },
              { value: 'secondary', label: stageLabels.secondary },
            ]} />
            <Select aria-label="نوع المادة" value={type} onChange={(event) => setType(event.target.value)} options={[
              { value: 'all', label: 'نوع المادة: الكل' },
              { value: 'required', label: typeLabels.required },
              { value: 'elective', label: typeLabels.elective },
              { value: 'practical', label: typeLabels.practical },
            ]} />
            <Select aria-label="حالة الخطة" value={status} onChange={(event) => setStatus(event.target.value)} options={[
              { value: 'all', label: 'حالة الخطة: الكل' },
              { value: 'approved', label: statusLabels.approved },
              { value: 'under_review', label: statusLabels.under_review },
              { value: 'incomplete', label: statusLabels.incomplete },
            ]} />
          </div>
        </Card>

        {loading && <Card><p role="status" className="py-6 text-center text-muted">جاري تحميل المواد...</p></Card>}
        {error && <Card><p role="alert" className="py-6 text-center text-error">{error}</p></Card>}
        {dataReady && lookupWarning && <p role="status" className="text-sm text-muted">{lookupWarning}</p>}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dataReady && filteredSubjects.map((subject) => (
            <Card key={subject.id} className="h-full" contentClassName="flex h-full flex-col gap-4">
              <div className="space-y-2">
                <Badge>{subject.code}</Badge>
                <h2 className="text-lg font-bold text-ink">{subject.name}</h2>
                <div className="flex flex-wrap gap-2">
                  <Badge>{subject.track} - {stageLabels[subject.stage]}</Badge>
                  <Badge>{typeLabels[subject.type]}</Badge>
                </div>
                <p className="flex items-center gap-2 text-sm text-muted"><Clock size={16} /> {subject.weeklyLessons} حصص أسبوعياً</p>
              </div>
              <div className="space-y-2 border-t border-line pt-4 text-sm">
                <div className="flex justify-between gap-2"><span className="text-muted">منسق المادة</span><span className="text-ink">{getTeacherName(subject.coordinatorId)}</span></div>
                <div className="flex justify-between gap-2"><span className="text-muted">العام الدراسي</span><span>{subject.academicYear}</span></div>
              </div>
              <div className="border-t border-line pt-4">
                <p className="mb-2 text-sm text-muted">الشعب الدراسية المرتبطة</p>
                <div className="flex flex-wrap gap-2">
                  {subject.classroomIds.map((id) => (
                    <Badge key={id}>{getClassroomName(id)}</Badge>
                  ))}
                  {subject.classroomIds.length === 0 && <span className="text-sm text-muted">لا توجد شعب مرتبطة</span>}
                </div>
              </div>
              <div className="mt-auto space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-muted">حالة الخطة</span>
                  <Badge variant={getStatusColor(subject.status)}>{statusLabels[subject.status]}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
        {dataReady && filteredSubjects.length === 0 && (
          <Card><EmptyState title={subjects.length === 0 ? 'لا توجد مواد' : 'لا توجد مواد مطابقة'} description={subjects.length === 0 ? 'لا توجد مواد متاحة للعرض حالياً.' : 'جرّب تغيير البحث أو الفلاتر.'} /></Card>
        )}
      </div>
    </div>
  )
}
