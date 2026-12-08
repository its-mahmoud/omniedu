import { useNavigate } from 'react-router-dom'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { ROUTES } from '../../constants/routes'
import HeroIllustration from './HeroIllustration'
import HomeFeatures from './HomeFeatures'
import bookIcon from './book.png'

interface TrustMetric {
  value: string
  label: string
  rating?: boolean
}

// Sample statistics from the design reference.
const trustMetrics: TrustMetric[] = [
  { value: '+50 ألف', label: 'طالب نشط' },
  { value: '+1,200', label: 'مؤسسة ومدرسة' },
  { value: '4.9', label: 'تقييم الطلاب', rating: true },
]

export default function HomePage() {
  const navigate = useNavigate()

  function startLearning() {
    navigate(ROUTES.LOGIN)
  }

  function exploreSubjects() {
    navigate(ROUTES.SUBJECTS)
  }

  return (
    <div className="flex min-h-[calc(100svh-5rem)] flex-col bg-surface">
      <section aria-labelledby="home-title" className="flex flex-1 items-center py-10 lg:pt-24 lg:pb-12 xl:pt-36">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-14">
          <div className="min-w-0">
            <Badge variant="success" className="mb-6 gap-2 rounded-full! border border-brand/25 px-3.5! py-1.5!">
              <span className="size-2.5 rounded-full bg-brand" aria-hidden="false" />
              منصة التعلم الأكاديمي والذكي
            </Badge>

            <h1 id="home-title" className="mb-5 text-4xl leading-tight font-black tracking-tight text-ink sm:text-5xl xl:text-[54px]">
              يمكنك تعلم واكتساب{' '}
              <span className="inline-block border-b-4 border-brand text-brand-dark">
                أي مهارة
              </span>{' '}
              ترغب بها
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              منظومة تعليمية تفاعلية متكاملة تتيح للطلاب والمعلمين استكشاف المناهج الدراسية، متابعة الحصص التفاعلية، وتطوير المهارات عبر مسارات مصممة خصيصاً وفق أحدث المعايير العالمية.
            </p>

            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button size="lg" className="min-h-[52px]! rounded-xl! px-8!" onClick={startLearning}>
                ابدأ التعلم الآن
                <span className="text-xl leading-none" aria-hidden="true">←</span>
              </Button>
              <Button variant="outline" size="lg" className="min-h-[52px]! rounded-xl! px-7!" icon={<img src={bookIcon} alt="" className="size-5" />} onClick={exploreSubjects}>
                استكشف المناهج
              </Button>
            </div>

            <dl className="grid max-w-lg grid-cols-3 gap-2 border-t border-line pt-6 sm:gap-6">
              {trustMetrics.map((metric, index) => (
                <div key={metric.label} className={index === 0 ? 'min-w-0' : 'min-w-0 border-s border-line ps-2 sm:ps-6'}>
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="flex items-center gap-1 text-xl leading-tight font-black text-navy sm:text-2xl xl:text-3xl">
                    <bdi>{metric.value}</bdi>
                    {metric.rating && <span className="shrink-0 text-base text-amber-400" aria-hidden="true">★</span>}
                  </dd>
                  <dd className="mt-1 text-xs font-semibold text-muted sm:text-sm" aria-hidden="true">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroIllustration />
        </div>
      </section>

      <HomeFeatures />
    </div>
  )
}
