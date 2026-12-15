import { useEffect, useState, type FormEvent } from 'react'
import { getAcademicPeriod, getAcademicWeek, todayDate } from '../../constants/academicCalendar'
import { CalendarDays, DoorOpen, ShieldCheck, Users, Plus, Printer, ChevronLeft, ChevronRight, UserRound, MapPin } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Select from '../../components/ui/Select'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import StatCard from '../../components/ui/StatCard'
import Alert from '../../components/ui/Alert'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import { getSchedule, addSchedule, updateSchedule, deleteSchedule, type ScheduleInput } from '../../services/schedule.service'
import { getTeachers } from '../../services/teachers.service'
import { getClassrooms } from '../../services/classrooms.service'
import { getSubjects } from '../../services/subjects.service'
import { getSession } from '../../services/auth.service'
import type { Schedule, WeekDay } from '../../types/schedule.types'
import type { Teacher } from '../../types/teacher.types'
import type { Classroom } from '../../types/classroom.types'
import type { Subject } from '../../types/subject.types'

const days: { value: WeekDay; label: string }[] = [
  { value: 'sunday', label: 'الأحد' }, { value: 'monday', label: 'الإثنين' },
  { value: 'tuesday', label: 'الثلاثاء' }, { value: 'wednesday', label: 'الأربعاء' },
  { value: 'thursday', label: 'الخميس' },
]
const periods = [1, 2, 3, 4, 5, 6, 7]
const periodTimes = [
  ['07:15', '08:00'], ['08:00', '08:45'], ['08:45', '09:30'],
  ['10:00', '10:45'], ['10:45', '11:30'], ['12:00', '12:45'], ['12:45', '13:30'],
]
const stages = [{ value: '', label: 'جميع المراحل' }, { value: 'primary', label: 'الأساسية' }, { value: 'middle', label: 'المتوسطة' }, { value: 'secondary', label: 'الثانوية' }]
const colors = ['bg-blue-50 border-blue-200 text-blue-900', 'bg-emerald-50 border-emerald-200 text-emerald-900', 'bg-amber-50 border-amber-200 text-amber-900', 'bg-purple-50 border-purple-200 text-purple-900']
const semesters = [{ value: 'first', label: 'الفصل الأول' }, { value: 'second', label: 'الفصل الثاني' }]
const names = (items: { id: string; name: string }[]) => items.map(item => ({ value: item.id, label: item.name }))
const time = (value: string) => value.slice(0, 5)
const messageOf = (error: unknown) => error instanceof Error ? error.message : 'حدث خطأ غير متوقع.'

function conflict(a: ScheduleInput, b: ScheduleInput) {
  if (a.day !== b.day || a.weekNumber !== b.weekNumber || a.semester !== b.semester || a.academicYear !== b.academicYear || a.period !== b.period) return ''
  if (a.classroomId === b.classroomId) return 'الصف لديه حصة في هذه الفترة.'
  if (a.room.trim().toLowerCase() === b.room.trim().toLowerCase()) return 'القاعة مشغولة في هذه الفترة.'
  if ([a.teacherId, a.substituteTeacherId].some(id => id && [b.teacherId, b.substituteTeacherId].includes(id))) return 'المعلم أو المعلم البديل لديه حصة في هذه الفترة.'
  return ''
}

export default function SchedulePage() {
  const [lessons, setLessons] = useState<Schedule[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [classes, setClasses] = useState<Classroom[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [filters, setFilters] = useState({ week: 1, year: '', semester: 'first', stage: '', classroom: '', teacher: '', room: '' })
  const [view, setView] = useState<'classroom' | 'teacher' | 'room'>('classroom')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [reload, setReload] = useState(0)
  const [editor, setEditor] = useState<{ day: WeekDay; period: number; lesson?: Schedule } | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState(1)
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedRoom, setSelectedRoom] = useState('')
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([getSchedule(), getTeachers(), getClassrooms(), getSubjects()]).then(([rows, staff, rooms, courses]) => {
      if (!active) return
      setLessons(rows); setTeachers(staff); setClasses(rooms); setSubjects(courses)
      const current = getAcademicPeriod(todayDate())
      const first = current ?? rows[0]
      setFilters(f => ({ ...f, week: first?.weekNumber ?? 1, year: first?.academicYear ?? rooms[0]?.academicYear ?? '', semester: first?.semester ?? 'first', classroom: rooms[0]?.id ?? '' }))
    }).catch(e => { if (active) setError(messageOf(e)) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [reload])

  const weekDates = getAcademicWeek(filters.year, filters.semester, filters.week)
  const weekLessons = lessons.filter(l => l.weekNumber === filters.week && l.academicYear === filters.year && l.semester === filters.semester)
  const visible = weekLessons.filter(l => (!filters.stage || classes.find(c => c.id === l.classroomId)?.stage === filters.stage) &&
    (view === 'classroom' ? !filters.classroom || l.classroomId === filters.classroom : view === 'teacher' ? !filters.teacher || l.teacherId === filters.teacher || l.substituteTeacherId === filters.teacher : !filters.room || l.room === filters.room))
  const conflicts = weekLessons.flatMap((a, i) => weekLessons.slice(i + 1).filter(b => conflict(a, b)).map(b => [a, b]))
  const rooms = [...new Set([...classes.map(c => c.room), ...lessons.map(l => l.room)].filter(Boolean))]
  const usedSlots = new Set(weekLessons.map(l => `${l.room}:${l.day}:${l.period}`)).size
  const totalSlots = rooms.length * days.length * periods.length
  const utilization = totalSlots ? Math.round(usedSlots / totalSlots * 100) : 0
  const substitutes = weekLessons.filter(l => l.substituteTeacherId).length
  const freeTeachers = teachers.filter(t => t.status === 'active' && !weekLessons.some(l => l.teacherId === t.id || l.substituteTeacherId === t.id))
  const distribution = subjects.map(s => ({ ...s, count: visible.filter(l => l.subjectId === s.id).length })).filter(s => s.count)
  const subjectName = (id: string) => subjects.find(s => s.id === id)?.name ?? 'مادة غير معروفة'
  const teacherName = (id: string) => teachers.find(t => t.id === id)?.fullName ?? 'معلم غير معروف'
  const setFilter = (key: keyof typeof filters, value: string | number) => setFilters(f => ({ ...f, [key]: value }))

  function openEditor(day: WeekDay = 'sunday', period = 1, lesson?: Schedule) {
    const classId = lesson?.classroomId ?? (view === 'classroom' ? filters.classroom : '')
    setSelectedClass(classId)
    setSelectedRoom(lesson?.room ?? (view === 'room' ? filters.room : classes.find(c => c.id === classId)?.room ?? ''))
    setSelectedPeriod(period)
    setFormError(''); setEditor({ day, period, lesson })
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) ?? '').trim()
    const slot = periodTimes[selectedPeriod - 1]
    if (!slot) { setFormError('اختر حصة صحيحة.'); return }
    const values: ScheduleInput = { subjectId: field('subjectId'), teacherId: field('teacherId'), classroomId: field('classroomId'), day: field('day') as WeekDay, period: selectedPeriod, startTime: slot[0], endTime: slot[1], room: field('room'), weekNumber: filters.week, academicYear: filters.year, semester: filters.semester as Schedule['semester'], substituteTeacherId: field('substituteTeacherId') || null }
    if (!values.room || !values.academicYear || values.startTime >= values.endTime || values.teacherId === values.substituteTeacherId) { setFormError('تحقق من القاعة والسنة والتوقيت والمعلم البديل.'); return }
    const conflicting = lessons.find(l => l.id !== editor?.lesson?.id && conflict(values, l))
    if (conflicting) { setFormError(conflict(values, conflicting)); return }
    setSaving(true); setFormError('')
    try {
      if (!await getSession()) throw new Error('يرجى تسجيل الدخول أولاً.')
      const saved = editor?.lesson ? await updateSchedule(editor.lesson.id, values) : await addSchedule(values)
      setLessons(old => [...old.filter(l => l.id !== saved.id), saved]); setEditor(null); setNotice('تم حفظ الحصة بنجاح.')
    } catch (e) { setFormError(messageOf(e)) } finally { setSaving(false) }
  }

  async function remove() {
    const id = editor?.lesson?.id
    if (!id || !window.confirm('هل تريد حذف هذه الحصة؟')) return
    setSaving(true); setFormError('')
    try {
      if (!await getSession()) throw new Error('يرجى تسجيل الدخول أولاً.')
      await deleteSchedule(id); setLessons(old => old.filter(l => l.id !== id)); setEditor(null); setNotice('تم حذف الحصة.')
    } catch (e) { setFormError(messageOf(e)) } finally { setSaving(false) }
  }

  return (
    <div dir="rtl">
      <PageHeader title="جدول الحصص الأسبوعي" description="إدارة وتوزيع الحصص الدراسية ومراجعة تعارض القاعات والمعلمين." actions={<><Button variant="outline" icon={<Printer size={17}/>} onClick={() => window.print()}>تصدير وطباعة (PDF)</Button><Button variant="outline" icon={<ShieldCheck size={17}/>} disabled={loading || !!error} onClick={() => setNotice(conflicts.length ? `تم العثور على ${conflicts.length} تعارض` : 'لا توجد تعارضات في الأسبوع المحدد.')}>فحص التعارضات</Button></>}/>
      <div className="relative mx-auto -mt-9 max-w-[1440px] space-y-5 px-4 pb-10 md:px-8">
        {loading ? <Card><LoadingSpinner label="جاري تحميل الجدول"/></Card> : error ? <Alert variant="error" title="تعذر تحميل الجدول">{error}<Button variant="outline" onClick={() => { setError(''); setLoading(true); setReload(n => n + 1) }}>إعادة المحاولة</Button></Alert> : <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="إجمالي الحصص المجدولة" value={weekLessons.length} icon={<CalendarDays/>} description="في الأسبوع المحدد"/>
            <StatCard title="معدل استغلال القاعات" value={`${utilization}%`} icon={<DoorOpen/>} className="bg-brand!" description="من الفترات السبع"/>
            <StatCard title="تعارضات الجداول النشطة" value={conflicts.length} icon={<ShieldCheck/>} description="صف / معلم / قاعة"/>
            <StatCard title="حصص الاحتياط والبدائل" value={substitutes} icon={<Users/>} description="حصص لها معلم بديل"/>
          </div>
          {notice && <Alert onClose={() => setNotice('')}>{notice}</Alert>}
          <Card contentClassName="space-y-4">
            <div className="flex flex-wrap gap-2 rounded-lg bg-chip p-1">
              {([{ value: 'classroom', label: 'عرض حسب الفصل / الشعبة' }, { value: 'teacher', label: 'عرض حسب المعلم' }, { value: 'room', label: 'عرض حسب القاعة' }] as const).map(tab => <Button key={tab.value} variant={view === tab.value ? 'outline' : 'ghost'} size="sm" onClick={() => setView(tab.value)}>{tab.label}</Button>)}
            </div>
            <div className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-6">
              <Select label="المرحلة" options={stages} value={filters.stage} onChange={e => setFilters(f => ({ ...f, stage: e.target.value, classroom: '' }))}/>
              {view === 'classroom' ? <Select label="الصف والشعبة" options={[{ value: '', label: 'جميع الصفوف' }, ...names(classes.filter(c => !filters.stage || c.stage === filters.stage))]} value={filters.classroom} onChange={e => setFilter('classroom', e.target.value)}/> : view === 'teacher' ? <Select label="المعلم" options={[{ value: '', label: 'جميع المعلمين' }, ...teachers.map(t => ({ value: t.id, label: t.fullName }))]} value={filters.teacher} onChange={e => setFilter('teacher', e.target.value)}/> : <Select label="القاعة" options={[{ value: '', label: 'جميع القاعات' }, ...rooms.map(r => ({ value: r, label: r }))]} value={filters.room} onChange={e => setFilter('room', e.target.value)}/>}
              <Input label="السنة الدراسية" value={filters.year} onChange={e => setFilter('year', e.target.value)}/>
              <Select label="الفصل الدراسي" options={semesters} value={filters.semester} onChange={e => setFilter('semester', e.target.value)}/>
              <div className="flex items-center justify-between rounded-lg border border-line p-1"><Button variant="ghost" size="sm" aria-label="الأسبوع السابق" disabled={filters.week <= 1} onClick={() => setFilter('week', filters.week - 1)} icon={<ChevronRight size={16}/>}/><span className="text-sm font-bold">الأسبوع {filters.week}</span><Button variant="ghost" size="sm" aria-label="الأسبوع التالي" disabled={filters.week >= 53} onClick={() => setFilter('week', filters.week + 1)} icon={<ChevronLeft size={16}/>}/></div>
              <Button variant="secondary" icon={<Plus size={18}/>} disabled={!filters.year || !teachers.length || !classes.length || !subjects.length} onClick={() => openEditor()}>إضافة حصة</Button>
            </div>
            <p className="text-sm text-muted" dir="rtl">{weekDates ? `الفترة: ${weekDates.start} إلى ${weekDates.end}` : 'هذا الأسبوع خارج التقويم الأكاديمي المحدد؛ راجع إعدادات التقويم.'}</p>
            <div className="flex flex-wrap gap-2 border-t border-line pt-3 text-xs text-muted"><span>دليل المواد:</span>{subjects.map((s, i) => <span key={s.id} className={`rounded border px-2 py-1 ${colors[i % colors.length]}`}>{s.name}</span>)}</div>
          </Card>
          <Card contentClassName="p-0! overflow-x-auto">
            <table className="w-full min-w-[1000px] table-fixed border-collapse text-sm">
              <thead className="bg-chip text-muted"><tr><th className="w-28 p-3">اليوم / التوقيت</th>{periods.map(p => <th key={p} className="border-s border-line p-3">الحصة {p}<span className="block text-xs font-normal">{periodTimes[p - 1].join(' – ')}</span></th>)}</tr></thead>
              <tbody>{days.map(day => <tr key={day.value} className="border-t border-line"><th className="bg-surface/50 p-3 text-ink">{day.label}</th>{periods.map(period => <td key={period} className="h-32 border-s border-line p-2 align-top"><div className="space-y-2">{visible.filter(l => l.day === day.value && l.period === period).map(l => <button type="button" key={l.id} onClick={() => openEditor(day.value, period, l)} className={`w-full rounded-lg border p-2 text-start text-xs ${colors[Math.max(0, subjects.findIndex(s => s.id === l.subjectId)) % colors.length]}`}><strong className="block text-sm">{subjectName(l.subjectId)}</strong><span className="flex gap-1 py-1"><UserRound size={13}/>{teacherName(l.substituteTeacherId || l.teacherId)}</span><span className="flex gap-1"><MapPin size={13}/>{l.room}</span><span className="block text-muted">{time(l.startTime)} – {time(l.endTime)}</span>{(time(l.startTime) !== periodTimes[period - 1][0] || time(l.endTime) !== periodTimes[period - 1][1]) && <span className="block text-amber-700">توقيت قديم — عدّل الحصة لتحديثه</span>}{view !== 'classroom' && <span>{classes.find(c => c.id === l.classroomId)?.name}</span>}</button>)}<button type="button" aria-label={`إضافة حصة ${day.label} ${period}`} disabled={!filters.year || !teachers.length || !classes.length || !subjects.length} onClick={() => openEditor(day.value, period)} className="flex w-full justify-center rounded border border-dashed border-line py-1 text-muted hover:bg-chip disabled:opacity-40"><Plus size={14}/></button></div></td>)}</tr>)}</tbody>
            </table>
          </Card>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card title="سجل فحص التعارضات">{conflicts.length ? conflicts.map(([a, b]) => <Alert key={`${a.id}-${b.id}`} variant="warning" className="mb-2">{subjectName(a.subjectId)} / {subjectName(b.subjectId)} — {days.find(d => d.value === a.day)?.label}</Alert>) : <Alert variant="success">لا توجد تعارضات في الجدول المحدد.</Alert>}</Card>
            <Card title="معلمو الاحتياط" description="معلمون نشطون بلا حصص في الأسبوع المحدد">{freeTeachers.length ? freeTeachers.map(t => <div key={t.id} className="border-b border-line py-2 text-sm font-bold">{t.fullName}</div>) : <p className="text-sm text-muted">لا يوجد معلمون بلا حصص.</p>}</Card>
            <Card title="توزيع الحصص الأسبوعية" description={`${visible.length} حصة حسب العرض الحالي`}>{distribution.length ? distribution.map(s => <div key={s.id} className="mb-3 text-xs"><div className="mb-1 flex justify-between"><strong>{s.name}</strong><span>{s.count} حصة</span></div><div className="h-2 rounded-full bg-chip"><div className="h-full rounded-full bg-brand" style={{ width: `${s.count / visible.length * 100}%` }}/></div></div>) : <p className="text-sm text-muted">لا توجد حصص في العرض الحالي.</p>}</Card>
          </div>
        </>}
      </div>
      {editor && <Modal open onClose={() => { if (!saving) setEditor(null) }} title={editor.lesson ? 'تعديل الحصة' : 'إضافة حصة'} size="lg" closeOnBackdrop={!saving} closeOnEscape={!saving}>
        <form onSubmit={save} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Select label="المادة" name="subjectId" options={names(subjects)} defaultValue={editor.lesson?.subjectId ?? ''} placeholder="اختر المادة" required/>
            <Select label="المعلم" name="teacherId" options={teachers.map(t => ({ value: t.id, label: t.fullName }))} defaultValue={editor.lesson?.teacherId ?? (view === 'teacher' ? filters.teacher : '')} placeholder="اختر المعلم" required/>
            <Select label="الصف" name="classroomId" options={names(classes)} value={selectedClass} onChange={e => { setSelectedClass(e.target.value); setSelectedRoom(classes.find(c => c.id === e.target.value)?.room ?? '') }} placeholder="اختر الصف" required/>
            <Input label="القاعة" name="room" value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)} required/>
            <Select label="اليوم" name="day" options={days} defaultValue={editor.day} required/>
            <Select label="الحصة" name="period" options={periods.map(p => ({ value: String(p), label: `الحصة ${p}` }))} value={String(selectedPeriod)} onChange={e => setSelectedPeriod(Number(e.target.value))} required/>
            <Input label="وقت البداية" type="time" value={periodTimes[selectedPeriod - 1]?.[0] ?? ''} readOnly/>
            <Input label="وقت النهاية" type="time" value={periodTimes[selectedPeriod - 1]?.[1] ?? ''} readOnly/>
            <Select label="المعلم البديل (اختياري)" name="substituteTeacherId" options={[{ value: '', label: 'بدون بديل' }, ...teachers.map(t => ({ value: t.id, label: t.fullName }))]} defaultValue={editor.lesson?.substituteTeacherId ?? ''}/>
          </div>
          {formError && <Alert variant="error">{formError}</Alert>}
          <div className="flex flex-wrap justify-end gap-2">{editor.lesson && <Button variant="danger" disabled={saving} onClick={remove}>حذف الحصة</Button>}<Button variant="outline" disabled={saving} onClick={() => setEditor(null)}>إلغاء</Button><Button type="submit" loading={saving}>حفظ الحصة</Button></div>
        </form>
      </Modal>}
    </div>
  )
}
