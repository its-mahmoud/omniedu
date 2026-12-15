import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check } from 'lucide-react'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import type { Classroom } from '../../types/classroom.types'
import type { Teacher } from '../../types/teacher.types'
import { emptyForm, gradesForStage, stageOptions, toForm, validateForm } from './classesData'
import type { ClassroomForm } from './classesData'

interface ClassroomModalProps {
  classroom: Classroom | null
  teachers: Teacher[]
  onClose: () => void
  onSave: (form: ClassroomForm) => Promise<void>
}

export default function ClassroomModal({
  classroom,
  teachers,
  onClose,
  onSave,
}: ClassroomModalProps) {
  const isEdit = classroom !== null

  const [form, setForm] = useState<ClassroomForm>(classroom ? toForm(classroom) : emptyForm)
  const [errors, setErrors] = useState<Partial<ClassroomForm>>({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const teacherOptions = teachers.map((teacher) => ({
    value: teacher.id,
    label: `${teacher.fullName} (${teacher.specialization})`,
  }))

  function updateField(field: keyof ClassroomForm, value: string) {
    setForm({ ...form, [field]: value, ...(field === 'stage' ? { gradeLevel: '' } : {}) })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formErrors = validateForm(form)
    setErrors(formErrors)

    if (Object.keys(formErrors).length > 0) return

    setSaving(true)
    setSaveError('')

    // The page saves the data in Supabase. If it fails, show the error here.
    try {
      await onSave(form)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'تعذر حفظ البيانات.')
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose()
      }}
      closeOnBackdrop={!saving}
      closeOnEscape={!saving}
      title={isEdit ? 'تعديل بيانات الفصل' : 'إضافة فصل دراسي جديد'}
      description="أدخل بيانات الفصل وحدد طاقته الاستيعابية ورائد الفصل"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            إلغاء
          </Button>

          <Button
            type="submit"
            form="classroom-form"
            icon={<Check size={18} />}
            loading={saving}
          >
            {isEdit ? 'حفظ التعديلات' : 'تأكيد وإضافة الفصل'}
          </Button>
        </>
      }
    >
      <form
        id="classroom-form"
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {saveError && <Alert variant="error">{saveError}</Alert>}

        <Input
          label="اسم الفصل والشعبة"
          required
          placeholder="مثال: الصف العاشر - شعبة (ج)"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          error={errors.name}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="المرحلة الدراسية"
            required
            placeholder="اختر المرحلة"
            options={stageOptions}
            value={form.stage}
            onChange={(event) => updateField('stage', event.target.value)}
            error={errors.stage}
          />

          <Select
            label="الصف الدراسي"
            required
            placeholder="اختر الصف"
            options={gradesForStage(form.stage)}
            disabled={!form.stage || saving}
            value={form.gradeLevel}
            onChange={(event) => updateField('gradeLevel', event.target.value)}
            error={errors.gradeLevel}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="رقم القاعة أو الجناح"
            required
            placeholder="مثال: مبنى أ - قاعة 205"
            value={form.room}
            onChange={(event) => updateField('room', event.target.value)}
            error={errors.room}
          />

          <Input
            label="الطاقة الاستيعابية القصوى"
            required
            type="number"
            min={10}
            max={50}
            placeholder="35"
            helperText={errors.capacity ? undefined : 'عدد المقاعد من 10 إلى 50'}
            value={form.capacity}
            onChange={(event) => updateField('capacity', event.target.value)}
            error={errors.capacity}
          />
        </div>

        <Select
          label="رائد الفصل المسؤول"
          required
          placeholder="حدد المعلم المسؤول عن الشعبة"
          options={teacherOptions}
          value={form.homeroomTeacherId}
          onChange={(event) => updateField('homeroomTeacherId', event.target.value)}
          error={errors.homeroomTeacherId}
        />
      </form>
    </Modal>
  )
}