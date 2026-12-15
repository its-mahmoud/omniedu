
import Card from '../../components/ui/Card'
import illustration from './about-illustration.png'
import targetIcon from './target.png'
import eyeIcon from './eye.png'
import heartIcon from './heart.png'

interface AboutItem {
  title: string
  description: string
  icon: string
}

const aboutItems: AboutItem[] = [
  {
    title: 'رسالتنا',
    description: 'توفير بيئة تعليمية رقمية متكاملة تسهّل إدارة العملية التعليمية وتدعم الطلاب والمعلمين.',
    icon: targetIcon,
  },
  {
    title: 'رؤيتنا',
    description: 'أن نكون منصة تعليمية موثوقة تساهم في تطوير التعليم الرقمي وتحسين تجربة التعلم.',
    icon: eyeIcon,
  },
  {
    title: 'قيمنا',
    description: 'البساطة، الابتكار، التعاون، والجودة في تقديم تجربة تعليمية أفضل للجميع.',
    icon: heartIcon,
  },
]

export default function AboutPage() {
  return (
    <section
      dir="rtl"
      aria-labelledby="about-title"
      className="flex w-full min-h-[calc(100svh-5rem)] items-center bg-surface py-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 xl:grid-cols-2 xl:gap-12 lg:px-12">

        <div className="w-full min-w-0">

          <h1
            id="about-title"
            className="mb-6 text-4xl leading-tight font-black text-ink sm:text-5xl"
          >
            من{' '}
            <span className="inline-block border-b-4 border-brand text-brand-dark">
              نحن؟
            </span>
          </h1>

          <p className="mb-8 text-base leading-loose text-muted sm:text-lg">
            أومني إديو هي منصة تعليمية رقمية متكاملة تهدف إلى
            تسهيل إدارة العملية التعليمية وتعزيز التواصل بين
            الطلاب والمعلمين والمؤسسات التعليمية، من خلال أدوات
            رقمية سهلة الاستخدام توفر تجربة تعليمية أكثر تنظيمًا
            وفاعلية.
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {aboutItems.map((item) => (
              <Card
                key={item.title}
                className="h-full"
                contentClassName="p-4!"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand/15">
                  <img
                    src={item.icon}
                    alt=""
                    className="size-6"
                  />
                </div>

                <h2 className="mb-2 text-lg font-bold text-ink">
                  {item.title}
                </h2>

                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

        </div>

       <div className="flex w-full min-w-0 items-center justify-center xl:self-end">
  <img
    src={illustration}
    alt="منصة أومني إديو التعليمية"
    width={1672}
    height={941}
    className="block w-full h-auto object-contain"
  />
</div>

      </div>
    </section>
  )
}
