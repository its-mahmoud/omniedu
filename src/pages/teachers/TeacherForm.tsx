import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Checkbox from '../../components/ui/Checkbox'
import Modal from '../../components/ui/Modal'
import Alert from '../../components/ui/Alert'
import type { Teacher } from '../../types/teacher.types'
import type { Subject } from '../../types/subject.types'
import type { TeacherInput } from '../../services/teachers.service'

import { stages, statuses } from './teacherOptions'

interface Props {
  teacher: Teacher | null
  subjects: Subject[]
  onClose: () => void
  onSave: (values: TeacherInput) => Promise<void>
}

export default function TeacherForm({ teacher, subjects, onClose, onSave }: Props) {
  const [values, setValues] = useState<TeacherInput>(teacher ? {
    fullName: teacher.fullName, employeeNumber: teacher.employeeNumber,
    avatar: teacher.avatar ?? null, specialization: teacher.specialization,
    jobTitle: teacher.jobTitle, stage: teacher.stage, subjectIds: teacher.subjectIds,
    maxWeeklyLessons: teacher.maxWeeklyLessons, status: teacher.status,
  } : {fullName:'',employeeNumber:'',specialization:'',jobTitle:'معلم',stage:'secondary',subjectIds:[],maxWeeklyLessons:24,status:'active'})
  const [saving,setSaving] = useState(false)
  const [error,setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (![values.fullName,values.employeeNumber,values.specialization,values.jobTitle].every(v => v.trim()) || !Number.isInteger(values.maxWeeklyLessons) || values.maxWeeklyLessons < 1) {
      setError('يرجى تعبئة الحقول المطلوبة وإدخال نصاب صحيح.'); return
    }
    setSaving(true); setError('')
    try {
      await onSave({...values,fullName:values.fullName.trim(),employeeNumber:values.employeeNumber.trim(),specialization:values.specialization.trim(),jobTitle:values.jobTitle.trim()})
    } catch (err) { setError(err instanceof Error ? err.message : 'تعذر حفظ البيانات.'); setSaving(false) }
  }
  return <Modal open title={teacher ? 'تعديل بيانات المعلم' : 'إضافة معلم جديد'} onClose={() => {if (!saving) onClose()}} closeOnBackdrop={!saving} closeOnEscape={!saving} size="lg">
    <form onSubmit={submit} className="space-y-4">
      {error && <Alert variant="error">{error}</Alert>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input required label="الاسم الكامل" value={values.fullName} onChange={e=>setValues({...values,fullName:e.target.value})}/>
        <Input required label="الرقم الوظيفي" value={values.employeeNumber} onChange={e=>setValues({...values,employeeNumber:e.target.value})}/>
        <Input required label="التخصص" value={values.specialization} onChange={e=>setValues({...values,specialization:e.target.value})}/>
        <Input required label="المسمى الوظيفي" value={values.jobTitle} onChange={e=>setValues({...values,jobTitle:e.target.value})}/>
        <Select label="المرحلة" options={stages} value={values.stage} onChange={e=>setValues({...values,stage:e.target.value as Teacher['stage']})}/>
        <Select label="الحالة" options={statuses} value={values.status} onChange={e=>setValues({...values,status:e.target.value as Teacher['status']})}/>
        <Input required type="number" min={1} step={1} label="النصاب الأسبوعي" value={values.maxWeeklyLessons} onChange={e=>setValues({...values,maxWeeklyLessons:Number(e.target.value)})}/>
      </div>
      <fieldset className="rounded-lg border border-line p-4"><legend className="px-2 text-sm font-bold">المواد المسندة</legend><div className="grid gap-3 sm:grid-cols-2">
        {subjects.map(subject=><Checkbox key={subject.id} label={subject.name} checked={values.subjectIds.includes(subject.id)} onChange={e=>setValues({...values,subjectIds:e.target.checked?[...values.subjectIds,subject.id]:values.subjectIds.filter(id=>id!==subject.id)})}/>)}
      </div></fieldset>
      <div className="flex justify-end gap-3 border-t border-line pt-4"><Button variant="outline" disabled={saving} onClick={onClose}>إلغاء</Button><Button type="submit" loading={saving}>حفظ البيانات</Button></div>
    </form>
  </Modal>
}
