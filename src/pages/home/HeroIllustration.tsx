import Card from '../../components/ui/Card'
import illustration from './hero_homepage.png'

import bookIcon from './book.png'

export default function HeroIllustration() {
  return (
<div className="relative mx-auto w-full max-w-[660px]">
        <img
        src={illustration} alt="طلاب يتعلمون عبر مكتبة رقمية تفاعلية على الهاتف"
        className="w-full h-auto object-contain"
      />

      <Card className="absolute top-4 end-4 rounded-2xl! bg-card/95 shadow-lg! sm:top-8 sm:end-10" contentClassName="flex items-center gap-2 p-2! sm:gap-3 sm:px-4! sm:py-2.5!">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/15">
          <img src={bookIcon} alt="" className="size-4" />
        </div>
        <div>
          <p className="text-[13px] leading-tight font-black text-navy">مكتبة رقمية شاملة</p>
          <p className="mt-1 text-[11px] leading-tight font-bold text-muted">+1,500 درس ومسار تفاعلي</p>
        </div>
      </Card>
    </div>
  )
}
