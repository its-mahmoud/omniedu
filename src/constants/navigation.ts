import { ROUTES } from './routes'

export const DASHBOARD_NAVIGATION = [
  {
    label: 'نظرة عامة',
    path: ROUTES.DASHBOARD,
  },
  {
    label: 'الحضور',
    path: ROUTES.ATTENDANCE,
  },
  {
    label: 'الطلاب',
    path: ROUTES.STUDENTS,
  },
  {
    label: 'الفصول',
    path: ROUTES.CLASSES,
  },
  {
    label: 'التقارير',
    path: ROUTES.REPORTS,
  },
]

export const PUBLIC_NAVIGATION = [
  {
    label: 'الرئيسية',
    path: ROUTES.HOME,
  },
  {
    label: 'من نحن',
    path: ROUTES.ABOUT,
  },
  {
    label: 'تواصل معنا',
    path: ROUTES.CONTACT,
  },
]