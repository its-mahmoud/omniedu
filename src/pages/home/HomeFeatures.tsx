import checkIcon from './check.png'
import phoneIcon from './phone.png'

export default function HomeFeatures() {
  return (
    <section aria-label="مميزات المنصة" className="border-t border-line bg-card py-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 text-sm font-semibold lg:px-14">
        <div className="flex items-center gap-3 text-muted">
          <span className="size-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
          <span>مناهج متوافقة مع أحدث المعايير الوزارية والدولية</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-navy sm:gap-6">
          <div className="flex items-center gap-2">
            <img src={checkIcon} alt="" className="size-5 shrink-0" />
            <span className="font-bold">وصول غير محدود 24/7</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={phoneIcon} alt="" className="size-5 shrink-0" />
            <span className="font-bold">تطبيق متكامل لكافة الأجهزة</span>
          </div>
        </div>
      </div>
    </section>
  )
}
