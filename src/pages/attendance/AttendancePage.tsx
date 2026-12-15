import { useEffect, useState, type FormEvent } from 'react'
import { getAcademicPeriod } from '../../constants/academicCalendar'
import { CalendarCheck, Clock, Download, Pencil, Plus, Printer, RefreshCw, Users, UserX } from 'lucide-react'
import Avatar from '../../components/common/Avatar'
import PageHeader from '../../components/common/PageHeader'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import Alert from '../../components/ui/Alert'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import StatCard from '../../components/ui/StatCard'
import Table, { type TableColumn } from '../../components/ui/Table'
import Textarea from '../../components/ui/Textarea'
import { addAttendance, getAttendance, updateAttendance } from '../../services/attendance.service'
import { getClassrooms } from '../../services/classrooms.service'
import { getStudents } from '../../services/students.service'
import { getSchedule } from '../../services/schedule.service'
import { getSession } from '../../services/auth.service'
import { getSubjects } from '../../services/subjects.service'
import type { Attendance, AttendanceStatus } from '../../types/attendance.types'
import type { Classroom } from '../../types/classroom.types'
import type { Student } from '../../types/student.types'
import type { Schedule } from '../../types/schedule.types'
import type { Subject } from '../../types/subject.types'

const statuses = [
  { value: 'present', label: 'حاضر', variant: 'success' },
  { value: 'late', label: 'متأخر', variant: 'warning' },
  { value: 'excused', label: 'غياب بعذر', variant: 'info' },
  { value: 'absent', label: 'غياب بدون عذر', variant: 'danger' },
] as const
const stages = [{ value: '', label: 'جميع المراحل' }, { value: 'primary', label: 'الابتدائية' }, { value: 'middle', label: 'الإعدادية' }, { value: 'secondary', label: 'الثانوية' }]
function dateString(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const statusLabel = (status?: AttendanceStatus) => statuses.find(item => item.value === status)?.label ?? 'لم يرصد'
type Row = { student: Student; classroomId: string; record?: Attendance }

export default function AttendancePage() {
  const [students, setStudents] = useState<Student[]>([])
  const [classes, setClasses] = useState<Classroom[]>([])
  const [records, setRecords] = useState<Attendance[]>([])
  const [schedule, setSchedule] = useState<Schedule[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [date, setDate] = useState(() => dateString(new Date()))
  const [stage, setStage] = useState('')
  const [classId, setClassId] = useState('')
  const [mode, setMode] = useState('daily')
  const [lessonId, setLessonId] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [loading, setLoading] = useState(true)
  const [reload, setReload] = useState(0)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState<Row | null>(null)
  const [saving, setSaving] = useState(false)
  const [formStatus, setFormStatus] = useState<AttendanceStatus>('present')
  const [formError, setFormError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([getStudents(), getClassrooms(), getAttendance(), getSchedule(), getSubjects()])
      .then(([s, c, a, l, b]) => {
        if (!active) return
        setStudents(s); setClasses(c); setRecords(a); setSchedule(l); setSubjects(b)
      })
      .catch(err => { if (active) setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [reload])

  const classOptions = classes.filter(c => !stage || c.stage === stage)
  const academicPeriod = getAcademicPeriod(date)
  const lessons = academicPeriod ? schedule.filter(l => l.classroomId === classId && l.day === academicPeriod.day && l.academicYear === academicPeriod.academicYear && l.semester === academicPeriod.semester && l.weekNumber === academicPeriod.weekNumber).sort((a, b) => a.period - b.period) : []
  const selectedLesson = mode === 'lesson' ? lessons.find(l => l.id === lessonId) : undefined
  const ready = mode === 'daily' || Boolean(classId && selectedLesson)
  const filterMessage = !classId ? 'اختر الصف الدراسي أولاً.' : !academicPeriod ? 'التاريخ خارج التقويم الأكاديمي المحدد.' : !academicPeriod.day ? 'لا توجد حصص في عطلة نهاية الأسبوع.' : !lessons.length ? 'لا توجد حصص مجدولة لهذا الصف في التاريخ المحدد.' : !selectedLesson ? 'اختر الحصة المراد رصدها.' : ''
  const scope = records.filter(r => ready && r.date === date && (r.scheduleId ?? '') === lessonId)
  const rows: Row[] = (ready ? students : []).flatMap(student => {
    const matches = scope.filter(r => r.studentId === student.id)
    if (matches.length) return matches.map(record => ({ student, classroomId: record.classroomId, record }))
    return student.status === 'active' ? [{ student, classroomId: student.classroomId }] : []
  }).filter(row => (!classId || row.classroomId === classId) && (!stage || classes.some(c => c.id === row.classroomId && c.stage === stage)))
  const count = (value: string) => rows.filter(r => (r.record?.status ?? 'unrecorded') === value).length
  const attended = count('present') + count('late')
  const recorded = rows.filter(r => r.record).length
  const rate = recorded ? Math.round(attended / recorded * 1000) / 10 : 0
  const visible = rows.filter(r => (!status || (r.record?.status ?? 'unrecorded') === status) && [r.student.fullName, r.student.academicNumber, r.student.nationalId].some(v => v.toLowerCase().includes(query.trim().toLowerCase())))
  const currentPage = Math.min(page, Math.max(1, Math.ceil(visible.length / pageSize)))
  const duplicateRecords = new Set(scope.map(r => r.studentId)).size !== scope.length

  function retry() { setLoading(true); setError(''); setNotice(''); setReload(n => n + 1) }
  function openRow(row: Row) { setEditing(row); setFormStatus(row.record?.status ?? 'present'); setFormError(''); setNotice('') }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editing || saving || !ready) return
    const form = new FormData(event.currentTarget)
    const excuse = String(form.get('excuse') ?? '').trim()
    const checkInTime = String(form.get('checkInTime') ?? '')
    const checkOutTime = String(form.get('checkOutTime') ?? '')
    if (formStatus === 'excused' && !excuse) { setFormError('يرجى كتابة سبب العذر.'); return }
    if (checkInTime && checkOutTime && checkOutTime < checkInTime) { setFormError('وقت الانصراف يجب أن يكون بعد وقت الحضور.'); return }
    setSaving(true); setFormError('')
    try {
      if (!await getSession()) throw new Error('يجب تسجيل الدخول أولاً.')
      const latest = await getAttendance()
      const matches = latest.filter(r => r.studentId === editing.student.id && r.date === date && (r.scheduleId ?? '') === lessonId)
      if (matches.length > 1 || (!editing.record && matches.length) || (editing.record && !matches.some(r => r.id === editing.record?.id))) throw new Error('تغير السجل أو يوجد تكرار. أغلق النموذج وأعد تحميل البيانات.')
      const values = { studentId: editing.student.id, classroomId: editing.classroomId, date, scheduleId: lessonId || null, status: formStatus, checkInTime: checkInTime || null, checkOutTime: checkOutTime || null, excuse: formStatus === 'excused' ? excuse : null, notes: String(form.get('notes') ?? '').trim() || null }
      const saved = editing.record ? await updateAttendance(editing.record.id, values) : await addAttendance(values)
      setRecords([...latest.filter(r => r.id !== saved.id), saved]); setEditing(null); setNotice('تم حفظ سجل الحضور بنجاح.')
    } catch (err) { setFormError(err instanceof Error ? err.message : 'تعذر حفظ السجل') }
    finally { setSaving(false) }
  }

  function exportCsv() {
    const cell = (value: string) => `"${(/^[=+@\t\r-]/.test(value) ? "'" + value : value).replaceAll('"', '""')}"`
    const lines = [['الاسم', 'الرقم الأكاديمي', 'الصف', 'التاريخ', 'الحالة', 'الحضور', 'الانصراف', 'الملاحظات'], ...visible.map(r => [r.student.fullName, r.student.academicNumber, classes.find(c => c.id === r.classroomId)?.name ?? '', date, statusLabel(r.record?.status), r.record?.checkInTime ?? '', r.record?.checkOutTime ?? '', r.record?.notes ?? ''])]
    const url = URL.createObjectURL(new Blob(['\ufeff', lines.map(line => line.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a'); link.href = url; link.download = `attendance-${date}.csv`; link.click(); URL.revokeObjectURL(url)
  }

  const columns: TableColumn<Row>[] = [
    { key: 'student', header: 'الطالب والصف الدراسي', render: r => <div className="flex items-center gap-3"><Avatar name={r.student.fullName} src={r.student.avatar} /><div><p className="font-bold">{r.student.fullName}</p><p className="text-xs text-muted">{r.student.academicNumber} · {classes.find(c => c.id === r.classroomId)?.name ?? '—'}</p></div></div> },
    { key: 'time', header: 'وقت الحضور والانصراف', render: r => <div><p dir="ltr" className="text-start">{r.record?.checkInTime?.slice(0, 5) ?? '—'}</p><p className="text-xs text-muted">انصراف: {r.record?.checkOutTime?.slice(0, 5) ?? '—'}</p></div> },
    { key: 'status', header: 'حالة الحضور', render: r => <Badge variant={statuses.find(s => s.value === r.record?.status)?.variant ?? 'neutral'}>{statusLabel(r.record?.status)}</Badge> },
    { key: 'notes', header: 'التفاصيل والملاحظات', render: r => <span className="block max-w-64 whitespace-normal text-muted">{[r.record?.excuse, r.record?.notes].filter(Boolean).join(' · ') || '—'}</span> },
    { key: 'actions', header: 'الإجراءات', render: r => <Button variant="outline" size="sm" icon={r.record ? <Pencil size={15} /> : <Plus size={15} />} onClick={() => openRow(r)} disabled={Boolean(error) || duplicateRecords}>{r.record ? 'تعديل' : 'رصد'}</Button> },
  ]
  const history = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(`${date}T12:00:00`); day.setDate(day.getDate() - 6 + i)
    const key = dateString(day)
    const entries = records.filter(r => r.date === key && !r.scheduleId && (!classId || r.classroomId === classId) && (!stage || classes.some(c => c.id === r.classroomId && c.stage === stage)))
    return { key, total: entries.length, percent: entries.length ? Math.round(entries.filter(r => r.status === 'present' || r.status === 'late').length / entries.length * 100) : 0 }
  })

  return <div dir="rtl">
    <PageHeader title="إدارة الحضور والغياب الذكي" description="رصد ومتابعة حضور الطلاب وانصرافهم وإدارة الأعذار." actions={<><Button variant="outline" icon={<Download size={18} />} onClick={exportCsv} disabled={!visible.length || loading || Boolean(error)}>تصدير تقرير الحضور</Button><Button icon={<Plus size={18} />} disabled={loading || Boolean(error) || duplicateRecords || !rows.some(r => !r.record)} onClick={() => { const row = rows.find(r => !r.record); if (row) openRow(row) }}>رصد حضور طالب</Button></>} />
    <div className="mx-auto -mt-8 max-w-[1440px] space-y-6 px-4 pb-10 md:px-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="إجمالي الطلاب الحاضرين" value={loading || error ? '—' : attended} icon={<Users />} description={`من ${rows.length} سجل متوقع`} />
        <StatCard title="معدل الانضباط" value={loading || error || !recorded ? '—' : `${rate}%`} icon={<CalendarCheck />} className="bg-brand!" description="من السجلات المرصودة" />
        <StatCard title="غياب بدون عذر" value={loading || error ? '—' : count('absent')} icon={<UserX className="text-error" />} description="يحتاج متابعة" />
        <StatCard title="التأخر والأعذار المقبولة" value={loading || error ? '—' : count('late') + count('excused')} icon={<Clock />} description={`${count('late')} تأخر · ${count('excused')} بعذر`} />
      </div>
      {error && <Alert variant="error" title="تعذر تحميل البيانات" >{error}</Alert>}
      {notice && <Alert variant="success" onClose={() => setNotice('')}>{notice}</Alert>}
      {duplicateRecords && <Alert variant="warning">توجد سجلات مكررة لهذا التاريخ والفترة. أوقفنا التعديل حتى تتم مراجعتها.</Alert>}
      <Card>
        <div className="grid items-end gap-3 md:grid-cols-3 xl:grid-cols-5">
          <SearchBar value={query} onChange={v => { setQuery(v); setPage(1) }} placeholder="الاسم أو الرقم الأكاديمي أو الهوية" />
          <Input type="date" aria-label="التاريخ" value={date} onChange={e => { if (e.target.value) { setDate(e.target.value); setLessonId(''); setPage(1) } }} />
          <Select aria-label="المرحلة" value={stage} options={stages} onChange={e => { setStage(e.target.value); setClassId(''); setLessonId(''); setPage(1) }} />
          <Select aria-label="الصف" value={classId} options={[{ value: '', label: 'جميع الصفوف' }, ...classOptions.map(c => ({ value: c.id, label: c.name }))]} onChange={e => { setClassId(e.target.value); setLessonId(''); setPage(1) }} />
          <Select aria-label="نوع الرصد" value={mode} options={[{ value: 'daily', label: 'الحضور اليومي' }, { value: 'lesson', label: 'الحضور حسب الحصة' }]} onChange={e => { setMode(e.target.value); setLessonId(''); setPage(1) }} />
        </div>
        {mode === 'lesson' && <div className="mt-3 grid gap-3 md:grid-cols-2">
          {academicPeriod && <p className="self-center text-sm text-muted">{academicPeriod.academicYear} · الفصل {academicPeriod.semester === 'first' ? 'الأول' : 'الثاني'} · الأسبوع {academicPeriod.weekNumber} (تلقائياً)</p>}
          <Select label="الحصة الدراسية" value={lessonId} disabled={!classId || !academicPeriod || !lessons.length} options={[{ value: '', label: 'اختر الحصة' }, ...lessons.map(l => ({ value: l.id, label: `الحصة ${l.period} · ${subjects.find(s => s.id === l.subjectId)?.name ?? 'مادة غير معروفة'}` }))]} onChange={e => { setLessonId(e.target.value); setPage(1) }} />
          {filterMessage && <p className="text-sm text-muted md:col-span-2">{filterMessage}</p>}
        </div>}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4"><span className="text-xs text-muted">الحالة:</span>{[{ value: '', label: 'الكل' }, ...statuses, { value: 'unrecorded', label: 'لم يرصد' }].map(s => <Button key={s.value} size="sm" variant={status === s.value ? 'secondary' : 'outline'} onClick={() => { setStatus(s.value); setPage(1) }}>{s.label} ({s.value ? count(s.value) : rows.length})</Button>)}<Button size="sm" variant="ghost" className="ms-auto" icon={<RefreshCw size={15} />} onClick={retry} disabled={loading}>تحديث البيانات</Button></div>
      </Card>
      <Card title="سجل رصد حضور الطلاب الفعلي" description={mode === 'lesson' ? (filterMessage || 'رصد الحصة المحددة من الجدول الدراسي') : 'سجلات الحضور اليومي — الطالب غير المرصود لا يعتبر غائباً'} action={<Button variant="outline" size="sm" icon={<Printer size={16} />} onClick={() => window.print()}>طباعة القائمة</Button>} contentClassName="p-0!">
        <Table columns={columns} data={visible.slice((currentPage - 1) * pageSize, currentPage * pageSize)} rowKey={r => r.record?.id ?? r.student.id} loading={loading} emptyTitle={mode === 'lesson' && !ready ? filterMessage : 'لا توجد نتائج'} rowClassName={r => r.record?.status === 'absent' ? 'bg-red-50/40' : ''} footer={<Pagination page={currentPage} pageSize={pageSize} totalItems={visible.length} onPageChange={setPage} onPageSizeChange={v => { setPageSize(v); setPage(1) }} />} />
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="منحنى الحضور التراكمي" description="نسبة الحضور اليومي خلال آخر 7 أيام"><div className="space-y-3">{history.map(h => <div key={h.key}><div className="flex justify-between text-xs"><span>{h.key}</span><b>{h.total ? `${h.percent}%` : 'لا سجلات'}</b></div><div className="mt-1 h-2 rounded-full bg-chip"><div className="h-full rounded-full bg-brand" style={{ width: `${h.percent}%` }} /></div></div>)}</div></Card>
        <Card title="الأعذار المسجلة" description="الطلاب ذوو الغياب بعذر في الفترة المختارة"><div className="space-y-2">{rows.filter(r => r.record?.status === 'excused').slice(0, 6).map(r => <button type="button" key={r.record?.id} className="w-full rounded-lg bg-chip p-3 text-start" disabled={duplicateRecords || Boolean(error)} onClick={() => openRow(r)}><p className="font-bold">{r.student.fullName}</p><p className="text-xs text-muted">{r.record?.excuse || 'لم يسجل السبب'}</p></button>)}{!count('excused') && <p className="text-sm text-muted">لا توجد أعذار مسجلة.</p>}</div></Card>
        <Card title="الربط الذكي والأجهزة" description="حالة مصادر الرصد"><Alert variant="info">الرصد اليدوي متاح. لا توجد خدمات متصلة للبوابات الذكية أو الكاميرات أو إشعارات أولياء الأمور في النسخة الحالية.</Alert></Card>
      </div>
    </div>
    {editing && <Modal open onClose={() => { if (!saving) setEditing(null) }} closeOnBackdrop={!saving} closeOnEscape={!saving} title={editing.record ? 'تعديل سجل الحضور' : 'رصد حضور طالب'} description={`${editing.student.fullName} · ${date}`}><form onSubmit={save} className="space-y-4">
      <Select label="حالة الحضور" options={statuses.map(s => ({ value: s.value, label: s.label }))} value={formStatus} onChange={e => setFormStatus(e.target.value as AttendanceStatus)} disabled={saving} />
      <div className="grid gap-3 sm:grid-cols-2"><Input label="وقت الحضور" name="checkInTime" type="time" defaultValue={editing.record?.checkInTime?.slice(0, 5) ?? ''} disabled={saving} /><Input label="وقت الانصراف" name="checkOutTime" type="time" defaultValue={editing.record?.checkOutTime?.slice(0, 5) ?? ''} disabled={saving} /></div>
      {formStatus === 'excused' && <Input label="سبب العذر" name="excuse" required defaultValue={editing.record?.excuse ?? ''} disabled={saving} />}
      <Textarea label="الملاحظات" name="notes" rows={3} defaultValue={editing.record?.notes ?? ''} disabled={saving} />
      {formError && <Alert variant="error">{formError}</Alert>}
      <div className="flex justify-end gap-2"><Button variant="outline" disabled={saving} onClick={() => setEditing(null)}>إلغاء</Button><Button type="submit" loading={saving}>حفظ السجل</Button></div>
    </form></Modal>}
  </div>
}
