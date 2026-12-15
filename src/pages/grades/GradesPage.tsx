import { useEffect, useState, type FormEvent } from 'react'
import { Plus, Printer, Download, Users, TrendingUp, Award, ClipboardCheck, Pencil, ShieldCheck, TriangleAlert } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import Pagination from '../../components/common/Pagination'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import StatCard from '../../components/ui/StatCard'
import Table, { type TableColumn } from '../../components/ui/Table'
import Select from '../../components/ui/Select'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Badge from '../../components/ui/Badge'
import Alert from '../../components/ui/Alert'
import { getGrades, addGrade, updateGrade, type GradeInput } from '../../services/grades.service'
import { getStudents } from '../../services/students.service'
import { getClassrooms } from '../../services/classrooms.service'
import { getSubjects } from '../../services/subjects.service'
import { getTeachers } from '../../services/teachers.service'
import { getSession } from '../../services/auth.service'
import type { Grade, AssessmentType, GradeStatus } from '../../types/grade.types'
import type { Student } from '../../types/student.types'
import type { Classroom } from '../../types/classroom.types'
import type { Subject } from '../../types/subject.types'
import type { Teacher } from '../../types/teacher.types'

const assessments: { value: AssessmentType; label: string }[] = [
  { value: 'quiz', label: 'الاختبار القصير' },
  { value: 'coursework', label: 'المشاريع والعمل' },
  { value: 'participation', label: 'المشاركة' },
  { value: 'midterm', label: 'الاختبار النصفي' },
  { value: 'final', label: 'الاختبار النهائي' },
]
const statuses: { value: GradeStatus; label: string }[] = [
  { value: 'draft', label: 'مسودة' }, { value: 'pending_approval', label: 'بانتظار الاعتماد' },
  { value: 'approved', label: 'معتمد' },
]
const semesters = [{ value: 'first', label: 'الفصل الأول' }, { value: 'second', label: 'الفصل الثاني' }]
const stages = [{ value: '', label: 'جميع المراحل' }, { value: 'primary', label: 'الأساسية' }, { value: 'middle', label: 'المتوسطة' }, { value: 'secondary', label: 'الثانوية' }]
const bands = [
  { label: 'ممتاز', min: 90, color: 'bg-brand', variant: 'success' },
  { label: 'جيد جداً', min: 80, color: 'bg-blue-500', variant: 'info' },
  { label: 'جيد / مقبول', min: 50, color: 'bg-amber-400', variant: 'warning' },
  { label: 'دون المستوى', min: 0, color: 'bg-error', variant: 'danger' },
] as const
const bandFor = (value: number) => bands.find(band => value >= band.min) ?? bands[3]
const options = <T extends { id: string },>(items: T[], label: (item: T) => string) => items.map(item => ({ value: item.id, label: label(item) }))
const all = (label: string) => ({ value: '', label })
const percent = (n: number, d: number) => d ? n / d * 100 : 0
const format = (value: number) => value.toFixed(1)
function total(records: Grade[]) {
  const scored = records.filter(record => record.score !== null)
  const score = scored.reduce((sum, record) => sum + (record.score ?? 0), 0)
  const max = scored.reduce((sum, record) => sum + record.maxScore, 0)
  return { score, max, percentage: max ? percent(score, max) : null }
}
interface GradeRow { key: string; studentId: string; classroomId: string; subjectId: string; semester: Grade['semester']; academicYear: string; records: Grade[] }
interface Data { grades: Grade[]; students: Student[]; classrooms: Classroom[]; subjects: Subject[]; teachers: Teacher[] }
const emptyData: Data = { grades: [], students: [], classrooms: [], subjects: [], teachers: [] }

export default function GradesPage() {
  const [data, setData] = useState<Data>(emptyData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [filters, setFilters] = useState({ search: '', stage: '', classroom: '', subject: '', semester: '', year: '', band: '' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [editing, setEditing] = useState<{ id?: string; values: GradeInput } | null>(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([getGrades(), getStudents(), getClassrooms(), getSubjects(), getTeachers()])
      .then(([grades, students, classrooms, subjects, teachers]) => { if (active) setData({ grades, students, classrooms, subjects, teachers }) })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const { grades, students, classrooms, subjects, teachers } = data
  const studentName = (id: string) => students.find(student => student.id === id)?.fullName ?? id
  const className = (id: string) => classrooms.find(item => item.id === id)?.name ?? id
  const subjectName = (id: string) => subjects.find(item => item.id === id)?.name ?? id
  const years = [...new Set([...grades.map(g => g.academicYear), ...classrooms.map(c => c.academicYear), ...subjects.map(s => s.academicYear)])].filter(Boolean).sort().reverse()
  function filter(key: keyof typeof filters, value: string) {
    setFilters(old => ({ ...old, [key]: value, ...(key === 'stage' ? { classroom: '', subject: '' } : {}) }))
    setPage(1)
  }
  const groups = new Map<string, GradeRow>()
  for (const grade of grades) {
    const key = JSON.stringify([grade.studentId, grade.classroomId, grade.subjectId, grade.semester, grade.academicYear])
    const existing = groups.get(key)
    if (existing) existing.records.push(grade)
    else groups.set(key, { key, studentId: grade.studentId, classroomId: grade.classroomId, subjectId: grade.subjectId, semester: grade.semester, academicYear: grade.academicYear, records: [grade] })
  }
  const scoped = [...groups.values()].filter(row => {
    const student = students.find(s => s.id === row.studentId)
    const search = `${student?.fullName ?? ''} ${student?.academicNumber ?? ''}`.toLowerCase()
    return search.includes(filters.search.trim().toLowerCase()) &&
      (!filters.stage || classrooms.find(c => c.id === row.classroomId)?.stage === filters.stage) &&
      (!filters.classroom || row.classroomId === filters.classroom) && (!filters.subject || row.subjectId === filters.subject) &&
      (!filters.semester || row.semester === filters.semester) && (!filters.year || row.academicYear === filters.year)
  })
  const evaluated = scoped.filter(row => total(row.records).percentage !== null)
  const average = evaluated.length ? evaluated.reduce((sum, row) => sum + (total(row.records).percentage ?? 0), 0) / evaluated.length : null
  const counts = bands.map(band => evaluated.filter(row => bandFor(total(row.records).percentage ?? 0) === band).length)
  const rows = scoped.filter(row => !filters.band || (total(row.records).percentage !== null && bandFor(total(row.records).percentage ?? 0).label === filters.band))
  const currentPage = Math.min(page, Math.max(1, Math.ceil(rows.length / pageSize)))
  const recorded = new Set(scoped.filter(row => total(row.records).max > 0).map(row => row.studentId)).size
  const pending = scoped.flatMap(row => row.records).filter(g => g.status === 'pending_approval').length

  function openGrade(row?: GradeRow, type: AssessmentType = 'quiz', grade?: Grade) {
    setFormError('')
    const classroomId = row?.classroomId || filters.classroom || ''
    setEditing(grade ? { id: grade.id, values: { ...grade } } : { values: {
      studentId: row?.studentId ?? '', classroomId, subjectId: row?.subjectId || filters.subject || '', teacherId: '',
      academicYear: row?.academicYear || filters.year || classrooms.find(c => c.id === classroomId)?.academicYear || years[0] || '',
      semester: row?.semester ?? (filters.semester === 'second' ? 'second' : 'first'), assessmentType: type,
      score: null, maxScore: 20, status: 'draft', notes: '',
    } })
  }
  function change(values: Partial<GradeInput>) {
    setEditing(old => old ? { ...old, values: { ...old.values, ...values } } : null)
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editing || saving) return
    const { id, values } = editing
    if (!values.studentId || !values.classroomId || !values.subjectId || !values.teacherId || !values.academicYear.trim() || !Number.isFinite(values.maxScore) || values.maxScore <= 0 ||
      (values.score !== null && (!Number.isFinite(values.score) || values.score < 0 || values.score > values.maxScore))) {
      setFormError('تحقق من الحقول ومن أن العلامة بين صفر والدرجة القصوى.'); return
    }
    if (values.score === null && values.status === 'approved') { setFormError('لا يمكن اعتماد علامة غير مرصودة.'); return }
    setSaving(true); setFormError('')
    try {
      if (!(await getSession())) throw new Error('يرجى تسجيل الدخول أولاً.')
      const payload: GradeInput = { studentId: values.studentId, classroomId: values.classroomId, subjectId: values.subjectId, teacherId: values.teacherId, assessmentType: values.assessmentType, score: values.score, maxScore: values.maxScore, semester: values.semester, academicYear: values.academicYear.trim(), status: values.status, notes: values.notes?.trim() || null }
      const result = id ? await updateGrade(id, payload) : await addGrade(payload)
      setData(old => ({ ...old, grades: id ? old.grades.map(g => g.id === id ? result : g) : [...old.grades, result] }))
      setNotice('تم حفظ العلامة بنجاح.'); setEditing(null)
    } catch (err) { setFormError(err instanceof Error ? err.message : 'تعذر حفظ العلامة') }
    finally { setSaving(false) }
  }
  function exportCsv() {
    const escape = (value: unknown) => { const text = String(value ?? ''); return `"${(/^[\s]*[=+@\-]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"` }
    const lines = [['الطالب', 'الصف', 'المادة', 'الفصل الدراسي', 'السنة', 'التقييم', 'العلامة', 'الدرجة القصوى', 'الحالة'], ...rows.flatMap(row => row.records.map(g => [studentName(g.studentId), className(g.classroomId), subjectName(g.subjectId), semesters.find(s => s.value === g.semester)?.label, g.academicYear, assessments.find(a => a.value === g.assessmentType)?.label, g.score, g.maxScore, statuses.find(s => s.value === g.status)?.label]))]
    const url = URL.createObjectURL(new Blob(['\ufeff' + lines.map(line => line.map(escape).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a'); link.href = url; link.download = 'grades.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const columns: TableColumn<GradeRow>[] = [
    { key: 'student', header: 'الطالب والرقم الأكاديمي', render: row => <><p className="font-bold">{studentName(row.studentId)}</p><p className="text-xs text-muted">{students.find(s => s.id === row.studentId)?.academicNumber}</p></> },
    { key: 'class', header: 'الشعبة / المادة', render: row => <><p>{className(row.classroomId)} · {subjectName(row.subjectId)}</p><small className="text-muted">{row.academicYear} · {semesters.find(s => s.value === row.semester)?.label}</small></> },
    ...assessments.map(a => ({ key: a.value, header: a.label, render: (row: GradeRow) => <div className="flex flex-col items-start gap-1">{row.records.filter(g => g.assessmentType === a.value).map(g => <button type="button" key={g.id} title="تعديل العلامة" onClick={() => openGrade(row, a.value, g)} className="flex items-center gap-1 whitespace-nowrap rounded px-1 hover:bg-chip"><span>{g.score ?? 'معلق'} / {g.maxScore}</span><Pencil size={12} className="text-muted" /></button>)}<button type="button" aria-label={`إضافة ${a.label}`} onClick={() => openGrade(row, a.value)} className="rounded p-1 text-brand-dark hover:bg-chip"><Plus size={14} /></button></div> })),
    { key: 'total', header: 'المجموع الحالي', render: row => { const t = total(row.records); return t.percentage === null ? '—' : <div className="whitespace-nowrap font-bold">{format(t.score)} / {t.max}<small className="block text-muted">{format(t.percentage)}%</small></div> } },
    { key: 'band', header: 'التقدير', render: row => { const p = total(row.records).percentage; return p === null ? <Badge>معلق</Badge> : <Badge variant={bandFor(p).variant}>{bandFor(p).label}</Badge> } },
    { key: 'status', header: 'الحالة', render: row => row.records.every(g => g.status === 'approved' && g.score !== null) ? <Badge variant="success">معتمد</Badge> : <Badge variant="warning">غير مكتمل الاعتماد</Badge> },
  ]
  const form = editing?.values
  return (
    <div dir="rtl">
      <PageHeader title="إدارة ورصد درجات الطلاب والتقييم الأكاديمي" description="متابعة دقيقة لدرجات الطلاب، وحساب المعدلات، ورصد التقييم المستمر." actions={<div className="flex flex-wrap gap-2 print:hidden"><Button variant="outline" icon={<Download size={16} />} onClick={exportCsv} disabled={loading || !rows.length}>تصدير CSV</Button><Button variant="outline" icon={<Printer size={16} />} onClick={() => window.print()}>طباعة / PDF</Button><Button icon={<Plus size={18} />} onClick={() => openGrade()} disabled={loading || !!error}>رصد درجة جديدة</Button></div>} />
      <div className="relative mx-auto -mt-10 max-w-[1440px] space-y-5 px-4 pb-10 md:px-8">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="الطلاب المرصودة درجاتهم" value={loading ? '—' : recorded} icon={<Users size={20} />} description="ضمن نطاق العرض" />
          <StatCard title="متوسط النسب المرصودة" value={average === null ? '—' : `${format(average)}%`} icon={<TrendingUp size={20} />} className="!bg-brand !border-0 !ring-0" />
          <StatCard title="سجلات التفوق (90% فأكثر)" value={loading ? '—' : counts[0]} icon={<Award size={20} />} />
          <StatCard title="علامات بانتظار الاعتماد" value={loading ? '—' : pending} icon={<ClipboardCheck size={20} />} />
        </div>
        {error && <Alert variant="error" title="تعذر تحميل البيانات">{error}</Alert>}
        {notice && <Alert variant="success" onClose={() => setNotice('')}>{notice}</Alert>}
        <Card className="print:hidden">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <SearchBar value={filters.search} onChange={v => filter('search', v)} placeholder="بحث بالاسم أو الرقم الأكاديمي" />
            <Select aria-label="المرحلة" options={stages} value={filters.stage} onChange={e => filter('stage', e.target.value)} />
            <Select aria-label="الصف" options={[all('جميع الصفوف'), ...options(classrooms.filter(c => !filters.stage || c.stage === filters.stage), c => c.name)]} value={filters.classroom} onChange={e => filter('classroom', e.target.value)} />
            <Select aria-label="المادة" options={[all('جميع المواد'), ...options(subjects.filter(s => !filters.stage || s.stage === filters.stage), s => s.name)]} value={filters.subject} onChange={e => filter('subject', e.target.value)} />
            <Select aria-label="الفصل الدراسي" options={[all('جميع الفصول الزمنية'), ...semesters]} value={filters.semester} onChange={e => filter('semester', e.target.value)} />
            <Select aria-label="السنة الدراسية" options={[all('جميع السنوات'), ...years.map(y => ({ value: y, label: y }))]} value={filters.year} onChange={e => filter('year', e.target.value)} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4"><span className="text-xs text-muted">تصفية التقدير:</span>{[{ label: '', text: `الكل (${scoped.length})` }, ...bands.map((b, i) => ({ label: b.label, text: `${b.label} (${counts[i]})` }))].map(b => <Button key={b.label} size="sm" variant={filters.band === b.label ? 'secondary' : 'outline'} onClick={() => filter('band', b.label)}>{b.text}</Button>)}</div>
        </Card>
        <Card title={`كشف درجات ${filters.subject ? subjectName(filters.subject) : 'الطلاب'}`} description="اضغط على العلامة لتعديلها أو على + لإضافة تقييم. المجموع محسوب من العلامات المرصودة فقط." contentClassName="p-0!">
          <Table columns={columns} data={rows.slice((currentPage - 1) * pageSize, currentPage * pageSize)} rowKey={row => row.key} loading={loading} emptyTitle="لا توجد درجات مطابقة" footer={<Pagination page={currentPage} pageSize={pageSize} totalItems={rows.length} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(1) }} />} />
        </Card>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="توزيع الدرجات والتقديرات" description="حسب السجلات المرصودة ضمن نطاق العرض">
            <div className="flex h-3 overflow-hidden rounded-full bg-chip">{bands.map((b, i) => <div key={b.label} className={b.color} style={{ width: `${percent(counts[i], evaluated.length)}%` }} />)}</div>
            <div className="mt-4 grid grid-cols-2 gap-2">{bands.map((b, i) => <div key={b.label} className="flex items-center justify-between rounded-lg bg-chip p-2 text-xs"><span className="flex items-center gap-1"><span className={`size-2 rounded-full ${b.color}`} />{b.label}</span><strong>{counts[i]}</strong></div>)}</div>
            <p className="mt-5 text-sm font-bold">المتوسط: {average === null ? '—' : `${format(average)}%`}</p>
          </Card>
          <Card title="تنبيهات التدخل الأكاديمي" description="السجلات التي تقل نسبتها المرصودة عن 50%">
            {!counts[3] && <p className="text-sm text-muted">لا توجد سجلات دون المستوى ضمن العرض.</p>}
            {evaluated.filter(row => (total(row.records).percentage ?? 0) < 50).slice(0, 5).map(row => <div key={row.key} className="mb-2 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-error"><TriangleAlert size={17} /><div><strong>{studentName(row.studentId)}</strong><p>{subjectName(row.subjectId)} · {format(total(row.records).percentage ?? 0)}%</p></div></div>)}
          </Card>
          <Card title="حالة اعتماد العلامات" description="حالة السجلات الفعلية في قاعدة البيانات">
            {statuses.map(s => <div key={s.value} className="flex items-center justify-between border-b border-line py-3 text-sm"><span className="flex items-center gap-2"><ShieldCheck size={17} className={s.value === 'approved' ? 'text-brand-dark' : 'text-muted'} />{s.label}</span><strong>{scoped.flatMap(row => row.records).filter(g => g.status === s.value).length}</strong></div>)}
          </Card>
        </div>
      </div>
      <Modal open={!!editing} onClose={() => { if (!saving) setEditing(null) }} title={editing?.id ? 'تعديل العلامة' : 'رصد علامة جديدة'} size="lg" closeOnBackdrop={!saving} closeOnEscape={!saving}>
        {form && <form onSubmit={save} className="space-y-4">
          {formError && <Alert variant="error">{formError}</Alert>}
          <div className="grid gap-3 sm:grid-cols-2">
            <Select required label="الصف" placeholder="اختر الصف" options={options(classrooms, c => c.name)} value={form.classroomId} onChange={e => change({ classroomId: e.target.value, studentId: '', subjectId: '', teacherId: '', academicYear: classrooms.find(c => c.id === e.target.value)?.academicYear || form.academicYear })} />
            <Select required label="الطالب" placeholder="اختر الطالب" options={options(students.filter(s => s.classroomId === form.classroomId || s.id === form.studentId), s => s.fullName)} value={form.studentId} onChange={e => change({ studentId: e.target.value })} />
            <Select required label="المادة" placeholder="اختر المادة" options={options(subjects.filter(s => s.classroomIds.includes(form.classroomId) || s.id === form.subjectId), s => s.name)} value={form.subjectId} onChange={e => change({ subjectId: e.target.value, teacherId: '' })} />
            <Select required label="المعلم" placeholder="اختر المعلم" options={options(teachers.filter(t => t.subjectIds.includes(form.subjectId) || t.id === form.teacherId), t => t.fullName)} value={form.teacherId} onChange={e => change({ teacherId: e.target.value })} />
            <Select required label="نوع التقييم" options={assessments} value={form.assessmentType} onChange={e => change({ assessmentType: e.target.value as AssessmentType })} />
            <Select required label="الفصل الدراسي" options={semesters} value={form.semester} onChange={e => change({ semester: e.target.value as Grade['semester'] })} />
            <Input required label="السنة الدراسية" value={form.academicYear} onChange={e => change({ academicYear: e.target.value })} />
            <Select label="الحالة" options={statuses} value={form.status} onChange={e => change({ status: e.target.value as GradeStatus })} />
            <Input label="العلامة (فارغة إذا لم ترصد)" type="number" min={0} max={form.maxScore} step="any" value={form.score ?? ''} onChange={e => change({ score: e.target.value === '' ? null : Number(e.target.value) })} />
            <Input required label="الدرجة القصوى" type="number" min="0.01" step="any" value={form.maxScore || ''} onChange={e => change({ maxScore: Number(e.target.value) })} />
          </div>
          <Input label="ملاحظات" value={form.notes ?? ''} onChange={e => change({ notes: e.target.value })} />
          <div className="flex justify-end gap-2"><Button variant="outline" disabled={saving} onClick={() => setEditing(null)}>إلغاء</Button><Button type="submit" loading={saving}>حفظ العلامة</Button></div>
        </form>}
      </Modal>
    </div>
  )
}
