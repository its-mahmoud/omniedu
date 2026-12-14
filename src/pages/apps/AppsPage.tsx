import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, LayoutGrid, LayoutDashboard, School, Users, UserRound,
  CalendarCheck, CalendarDays, BookOpen, ClipboardCheck, ChartNoAxesCombined,
  MessageSquare, Bus, Layers, Link2, Clock,
} from 'lucide-react'
import type { ReactNode } from 'react'
import PageHeader from '../../components/common/PageHeader'
import SearchBar from '../../components/common/SearchBar'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { ROUTES } from '../../constants/routes'

interface Application {
  name: string
  description: string
  category: string
  path: string
  icon: ReactNode
  features: string[]
}

const applications: Application[] = [
  {
    name: 'إدارة الفصول الدراسية',
    description: 'إدارة الشعب الدراسية والقاعات والطاقة الاستيعابية للفصول.',
    category: 'الإدارة الأكاديمية',
    path: ROUTES.CLASSES,
    icon: <School size={24} />,
    features: ['الشعب الدراسية', 'توزيع القاعات'],
  },
  {
    name: 'شؤون الطلاب والملفات',
    description: 'استعراض بيانات الطلاب وسجلاتهم وملفاتهم الأكاديمية.',
    category: 'شؤون الطلاب والمعلمين',
    path: ROUTES.STUDENTS,
    icon: <Users size={24} />,
    features: ['سجلات الطلاب', 'الملفات الأكاديمية'],
  },
  {
    name: 'الحضور والغياب الذكي',
    description: 'متابعة سجلات الحضور والغياب اليومي للطلاب.',
    category: 'الجداول والمتابعة',
    path: ROUTES.ATTENDANCE,
    icon: <CalendarCheck size={24} />,
    features: ['رصد الحضور', 'متابعة الغياب'],
  },
  {
    name: 'إدارة الكادر التعليمي',
    description: 'استعراض بيانات المعلمين والتخصصات ونصاب الحصص.',
    category: 'شؤون الطلاب والمعلمين',
    path: ROUTES.TEACHERS,
    icon: <UserRound size={24} />,
    features: ['بيانات المعلمين', 'التخصصات'],
  },
  {
    name: 'جدول الحصص الأسبوعي',
    description: 'عرض الجداول الدراسية وتنظيم مواعيد الحصص الأسبوعية.',
    category: 'الجداول والمتابعة',
    path: ROUTES.SCHEDULE,
    icon: <CalendarDays size={24} />,
    features: ['جدول الحصص', 'المواعيد الأسبوعية'],
  },
  {
    name: 'نظرة عامة',
    description: 'عرض ملخص البيانات والمؤشرات العامة للمؤسسة التعليمية.',
    category: 'التقارير والتحليلات',
    path: ROUTES.DASHBOARD,
    icon: <LayoutDashboard size={24} />,
    features: ['ملخص البيانات', 'المؤشرات العامة'],
  },
  {
    name: 'الامتحانات والتقييمات الأكاديمية',
    description: 'متابعة الدرجات والعلامات والتقييم الأكاديمي للطلاب.',
    category: 'الإدارة الأكاديمية',
    path: ROUTES.GRADES,
    icon: <ClipboardCheck size={24} />,
    features: ['رصد الدرجات', 'التقييم الأكاديمي'],
  },
  {
    name: 'إدارة المواد والمناهج',
    description: 'استعراض المواد والمقررات الدراسية والفصول المرتبطة بها.',
    category: 'الإدارة الأكاديمية',
    path: ROUTES.SUBJECTS,
    icon: <BookOpen size={24} />,
    features: ['المواد التعليمية', 'المناهج الدراسية'],
  },
  {
    name: 'التقارير والإحصائيات المتقدمة',
    description: 'تقارير الأداء الأكاديمي ومؤشرات الجودة المدرسية.',
    category: 'التقارير والتحليلات',
    path: '',
    icon: <ChartNoAxesCombined size={24} />,
    features: ['تقارير الأداء', 'الإحصائيات'],
  },
  {
    name: 'بوابة أولياء الأمور والتواصل',
    description: 'التواصل مع أولياء الأمور ومتابعة أخبار الطلاب.',
    category: 'شؤون الطلاب والمعلمين',
    path: '',
    icon: <MessageSquare size={24} />,
    features: ['الرسائل', 'التعاميم'],
  },
  {
    name: 'النقل المدرسي والباصات',
    description: 'تنظيم مسارات الحافلات المدرسية ومتابعة النقل.',
    category: 'الجداول والمتابعة',
    path: '',
    icon: <Bus size={24} />,
    features: ['مسارات الحافلات', 'قوائم المشرفين'],
  },
]

const categories = [
  'الكل',
  'الإدارة الأكاديمية',
  'شؤون الطلاب والمعلمين',
  'الجداول والمتابعة',
  'التقارير والتحليلات',
]

export default function AppsPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('الكل')

  let linkedCount = 0
  for (const app of applications) {
    if (app.path !== '') {
      linkedCount++
    }
  }

  const unavailableCount = applications.length - linkedCount

  const searchText = search.trim().toLowerCase()
  const filteredApps: Application[] = []

  for (const app of applications) {
    const name = app.name.toLowerCase()
    const description = app.description.toLowerCase()
    const features = app.features.join(' ').toLowerCase()

    const matchesSearch = name.includes(searchText) ||
      description.includes(searchText) ||
      features.includes(searchText)

    const matchesCategory = category === 'الكل' || app.category === category

    if (matchesSearch && matchesCategory) {
      filteredApps.push(app)
    }
  }

  function getCategoryCount(categoryName: string) {
    if (categoryName === 'الكل') {
      return applications.length
    }

    let count = 0
    for (const app of applications) {
      if (app.category === categoryName) {
        count++
      }
    }

    return count
  }

  return (
    <div>
      <PageHeader
        title="لوحة التطبيقات والخدمات الأكاديمية والإدارية"
        description="منظومة موحدة لإدارة العمليات التعليمية وشؤون الطلاب والجداول المدرسية عبر منصة مركزية."
        breadcrumb={<span>الرئيسية / لوحة التطبيقات والخدمات</span>}
      />

      <div className="relative mx-auto -mt-8 max-w-[1440px] space-y-6 px-4 pb-10 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="إجمالي التطبيقات والخدمات" value={applications.length} icon={<LayoutGrid size={22} />} description="تطبيق" />
          <StatCard title="التطبيقات المرتبطة بمسار" value={linkedCount} icon={<Link2 size={22} />} description="تطبيق" />
          <StatCard title="أقسام التطبيقات" value={categories.length - 1} icon={<Layers size={22} />} description="قسم" />
          <StatCard title="الخدمات غير المتاحة" value={unavailableCount} icon={<Clock size={22} />} description="خدمة" />
        </div>

        <Card contentClassName="p-4!">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="أقسام التطبيقات">
              {categories.map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={category === item ? 'primary' : 'outline'}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item} ({getCategoryCount(item)})
                </Button>
              ))}
            </div>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="ابحث عن تطبيق أو خدمة..."
              className="xl:max-w-[280px]"
            />
          </div>
        </Card>

        {filteredApps.length === 0 ? (
          <Card>
            <EmptyState title="لا توجد تطبيقات" description="جرّب البحث باسم آخر أو اختر قسماً مختلفاً." />
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => (
              <Card key={app.name} className="h-full" contentClassName="flex h-full flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-brand/15 text-brand-dark">
                    {app.icon}
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-ink">{app.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{app.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {app.features.map((feature) => (
                    <Badge key={feature}>{feature}</Badge>
                  ))}
                </div>

                <div className="mt-auto border-t border-line pt-4">
                  <Button
                    variant="secondary"
                    disabled={!app.path}
                    onClick={() => navigate(app.path)} >
                  
                    {app.path ? 'فتح التطبيق' : 'غير متاح حالياً'}
                    <ArrowLeft size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}