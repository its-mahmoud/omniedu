import { useState } from 'react'
import type { FormEvent } from 'react'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import { getAcademicPeriod, todayDate } from '../../constants/academicCalendar'
import type { SubjectInput } from '../../services/subjects.service'
import type { Subject } from '../../types/subject.types'
import type { Teacher } from '../../types/teacher.types'
import type { Classroom } from '../../types/classroom.types'

interface Props {
  subject: Subject | null
  teachers: Teacher[]
  classrooms: Classroom[]
  onSave: (values: SubjectInput) => Promise<void>
  onClose: () => void
}
const options = (items: Record<string, string>) => Object.entries(items).map(([value, label]) => ({ value, label }))

export default function SubjectForm({ subject, teachers, classrooms, onSave, onClose }: Props) {
  const [form, setForm] = useState<SubjectInput>(() => subject ? {
    name: subject.name, code: subject.code, stage: subject.stage, track: subject.track, type: subject.type,
    weeklyLessons: subject.weeklyLessons, coordinatorId: subject.coordinatorId, classroomIds: subject.classroomIds,
    academicYear: subject.academicYear, status: subject.status,
  } : { name: '', code: '', stage: 'primary', track: '', type: 'required', weeklyLessons: 1,
    coordinatorId: '', classroomIds: [], academicYear: getAcademicPeriod(todayDate())?.academicYear ?? '', status: 'incomplete' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const eligible = classrooms.filter(c => c.stage === form.stage && c.academicYear === form.academicYear)
  const linked = classrooms.filter(c => form.classroomIds.includes(c.id) && !eligible.some(e => e.id === c.id))
  const missingIds = form.classroomIds.filter(id => !classrooms.some(c => c.id === id))
  const change = (patch: Partial<SubjectInput>) => setForm(f => ({ ...f, ...patch }))
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving) return
    if (!form.name.trim() || !form.code.trim() || !form.track.trim() || !form.academicYear || !teachers.some(t => t.id === form.coordinatorId) || !Number.isInteger(form.weeklyLessons) || form.weeklyLessons < 1) {
      setError('تحقق من الحقول المطلوبة وعدد الحصص الصحيح والسنة الدراسية ومنسق المادة.'); return
    }
    if (form.classroomIds.some(id => !eligible.some(c => c.id === id))) {
      setError('أزل الشعب غير المطابقة للمرحلة أو السنة الدراسية قبل الحفظ.'); return
    }
    setSaving(true); setError('')
    try { await onSave({ ...form, name: form.name.trim(), code: form.code.trim(), track: form.track.trim() }) }
    catch (err) { setError(err instanceof Error ? err.message : 'تعذر حفظ المادة.'); setSaving(false) }
  }
  return <Modal open title={subject ? 'تعديل المادة' : 'إضافة مادة'} onClose={() => { if (!saving) onClose() }} closeOnBackdrop={!saving} closeOnEscape={!saving}
    footer={<><Button variant="outline" disabled={saving} onClick={onClose}>إلغاء</Button><Button type="submit" form="subject-form" loading={saving}>حفظ المادة</Button></>}>
    <form id="subject-form" onSubmit={submit} className="space-y-4">
      {error && <Alert variant="error">{error}</Alert>}
      <fieldset disabled={saving} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input required label="اسم المادة" value={form.name} onChange={e => change({ name: e.target.value })} />
        <Input required label="الرمز الأكاديمي" value={form.code} onChange={e => change({ code: e.target.value })} />
        <Select label="المرحلة" options={options({ primary: 'الابتدائية', middle: 'المتوسطة', secondary: 'الثانوية' })} value={form.stage} onChange={e => change({ stage: e.target.value as Subject['stage'] })} />
        <Input required label="المسار" value={form.track} onChange={e => change({ track: e.target.value })} />
        <Select label="نوع المادة" options={options({ required: 'إجبارية', elective: 'اختيارية', practical: 'عملية' })} value={form.type} onChange={e => change({ type: e.target.value as Subject['type'] })} />
        <Input required label="الحصص الأسبوعية" type="number" min={1} step={1} value={form.weeklyLessons || ''} onChange={e => change({ weeklyLessons: Number(e.target.value) })} />
        <Select required label="منسق المادة" placeholder="اختر المعلم" options={teachers.map(t => ({ value: t.id, label: t.fullName }))} value={form.coordinatorId} onChange={e => change({ coordinatorId: e.target.value })} />
        <Input label="العام الدراسي" value={form.academicYear} readOnly helperText={!form.academicYear ? 'التاريخ خارج التقويم الأكاديمي' : undefined} />
        <Select label="حالة الخطة" options={options({ approved: 'معتمدة', under_review: 'قيد المراجعة', incomplete: 'غير مكتملة' })} value={form.status} onChange={e => change({ status: e.target.value as Subject['status'] })} />
        <div className="space-y-2 sm:col-span-2"><p className="text-sm font-semibold">الشعب الدراسية المرتبطة</p>
          {!eligible.length && <p className="text-sm text-muted">لا توجد شعب مطابقة.</p>}
          {[...eligible, ...linked].map(c => <Checkbox key={c.id} label={`${c.name}${linked.includes(c) ? ' (غير مطابقة)' : ''}`} checked={form.classroomIds.includes(c.id)} onChange={e => change({ classroomIds: e.target.checked ? [...form.classroomIds, c.id] : form.classroomIds.filter(id => id !== c.id) })} />)}
          {missingIds.map(id => <Checkbox key={id} label={`شعبة غير متاحة (${id})`} checked onChange={() => change({ classroomIds: form.classroomIds.filter(value => value !== id) })} />)}
        </div>
      </fieldset>
    </form>
  </Modal>
}
