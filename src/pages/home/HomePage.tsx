import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { ROUTES } from '../../constants/routes'
import HeroIllustration from './HeroIllustration'
import HomeFeatures from './HomeFeatures'

export default function HomePage() {
  const navigate = useNavigate()

  function startLearning() {
    navigate(ROUTES.LOGIN)
  }

  return (
    <div className="flex min-h-[calc(100svh-5rem)] flex-col bg-surface">
      <section aria-labelledby="home-title" className="flex flex-1 items-center py-10 lg:pt-24 lg:pb-12 xl:pt-36">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-14">
          <div className="min-w-0">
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
                <ArrowLeft size={20} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      <HomeFeatures />
    </div>
  )
}
