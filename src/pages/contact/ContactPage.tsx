import { useState, type FormEvent } from 'react'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'

export default function ContactPage() {
  const [feedback, setFeedback] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !subject || !message) {
      setFeedback('يرجى تعبئة جميع الحقول المطلوبة بنص صحيح.')
      return
    }

    // Demo only: no contact service is connected yet.
    setFeedback('تم التحقق من البيانات بنجاح. لم تُرسل الرسالة لأن النموذج تجريبي.')
  }

  return (
    <section
      dir="rtl"
      aria-labelledby="contact-title"
      className="min-h-[calc(100svh-5rem)] bg-surface py-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-14">
          <header className="mx-auto mb-10 max-w-2xl text-center">
          <h1 id="contact-title" className="mb-4 text-4xl leading-tight font-black text-ink sm:text-5xl">
            تواصل{' '}
            <span className="inline-block border-b-4 border-brand text-brand-dark">
              معنا
            </span>
          </h1>
          <p className="text-base leading-loose text-muted sm:text-lg">
            هل لديك سؤال أو اقتراح حول منصة أومني إديو؟ يسعدنا سماع أفكارك
            واستفساراتك لتطوير تجربة تعليمية أفضل.
          </p>
        </header>

          <div className="mx-auto w-full max-w-3xl">
            <Card contentClassName="sm:p-8!">
            <h2 className="mb-2 text-center text-2xl font-bold text-ink">أرسل لنا رسالة</h2>
              
            <p className="mb-6 text-center text-sm leading-relaxed text-muted">
              جميع الحقول مطلوبة.
            </p>

            <form className="space-y-5 [&_label>span]:hidden" onSubmit={handleSubmit} onChange={() => setFeedback('')}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="الاسم الكامل"
                  name="name"
                  autoComplete="name"
                  placeholder="أدخل اسمك الكامل"
                  required
                  maxLength={100}
                />
                <Input
                  label="البريد الإلكتروني"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  dir="ltr"
                  required
                  maxLength={254}
                />
              </div>

              <Input
                label="الموضوع"
                name="subject"
                placeholder="أدخل موضوع الرسالة"
                required
                maxLength={150}
              />

              <Textarea
                label="الرسالة"
                name="message"
                placeholder="اكتب رسالتك هنا..."
                rows={6}
                required
                maxLength={2000}
              />

              <p className="rounded-lg bg-chip p-3 text-sm leading-relaxed text-muted">
                النموذج تجريبي حالياً ولا يرسل البيانات إلى أي جهة.
              </p>

                <div className="flex justify-center">
                <Button type="submit" size="lg">
                   التحقق من البيانات
                </Button>
                  </div>
              <p role="status" className="text-sm leading-relaxed font-semibold text-ink">
                {feedback}
              </p>
            </form>
          </Card>

        </div>
      </div>
    </section>
  )
}
