import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check } from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import {
  emptyForm,
  gradeOptions,
  stageOptions,
  teacherOptions,
  validateForm,
} from './classesData'
import type { ClassroomForm, ClassroomItem } from './classesData'

interface ClassroomModalProps {
  classroom: ClassroomItem | null
  onClose: () => void
  onSave: (form: ClassroomForm) => void
}

export default function ClassroomModal({
  classroom,
  onClose,
  onSave,
}: ClassroomModalProps) {
  const isEdit = classroom !== null

  // Fill the form with the classroom data when editing.
  const [form, setForm] = useState<ClassroomForm>(
    classroom
      ? {
          name: classroom.name,
          stage: classroom.stage,
          gradeLevel: String(classroom.gradeLevel),
          room: classroom.room,
          capacity: String(classroom.capacity),
          homeroomTeacherId: classroom.homeroomTeacherId,
        }
      : emptyForm
  )
  const [errors, setErrors] = useState<Partial<ClassroomForm>>({})

  function updateField(field: keyof ClassroomForm, value: string) {
    setForm({ ...form, [field]: value })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formErrors = validateForm(form)
    setErrors(formErrors)

    if (Object.keys(formErrors).length > 0) return

    onSave(form)
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={isEdit ? 'تعديل بيانات الفصل' : 'إضافة فصل دراسي جديد'}
      description="أدخل بيانات الفصل وحدد طاقته الاستيعابية ورائد الفصل"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>

          <Button type="submit" form="classroom-form" icon={<Check size={18} />}>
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
            options={gradeOptions}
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