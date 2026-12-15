import { useEffect, useState } from 'react'
import { CalendarCheck, GraduationCap, School, Users } from 'lucide-react'
import Avatar from '../../components/common/Avatar'
import PageHeader from '../../components/common/PageHeader'
import Alert from '../../components/ui/Alert'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import StatCard from '../../components/ui/StatCard'
import { getAttendance } from '../../services/attendance.service'
import { getClassrooms } from '../../services/classrooms.service'
import { getStudents } from '../../services/students.service'
import { getTeachers } from '../../services/teachers.service'
import type { Attendance } from '../../types/attendance.types'
import type { Classroom } from '../../types/classroom.types'
import type { Student } from '../../types/student.types'
import type { Teacher } from '../../types/teacher.types'
import AbsenceChart from './AbsenceChart'
import ClassesChart from './ClassesChart'
import RecentActivity from './RecentActivity'
import { getDailyAttendance, isAttending } from './dashboardData'
import { todayDate } from '../../constants/academicCalendar'

export default function DashboardPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [attendance, setAttendance] = useState<Attendance[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  // Load all the data the dashboard needs from Supabase.
  useEffect(() => {
    let active = true

    Promise.all([getStudents(), getTeachers(), getClassrooms(), getAttendance()])
      .then(([studentsData, teachersData, classroomsData, attendanceData]) => {
        if (!active) return
        setStudents(studentsData)
        setTeachers(teachersData)
        setClassrooms(classroomsData)
        setAttendance(attendanceData)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reload])

  function retry() {
    setLoading(true)
    setError('')
    setReload(reload + 1)
  }

  // Students who are still in the school
  const currentStudents = students.filter((student) => student.status !== 'transferred')

  // Attendance rate on the latest recorded day
  const today = todayDate()
  const { records: dailyAttendance, conflictCount } = getDailyAttendance(attendance, today)
  const latestDate = dailyAttendance.reduce((latest, record) => record.date > latest ? record.date : latest, '')
  const latestDayRecords = dailyAttendance.filter((record) => record.date === latestDate)
  const attendingCount = latestDayRecords.filter(isAttending).length
  const attendanceRate = latestDayRecords.length > 0
    ? Math.round((attendingCount / latestDayRecords.length) * 100)
    : 0

  // Number of students in each classroom
  const studentsByClass = classrooms.map((classroom) => ({
    id: classroom.id,
    label: String(classroom.gradeLevel),
    name: classroom.name,
    count: currentStudents.filter((student) => student.classroomId === classroom.id).length,
  }))

  // Students with the best attendance
  const topStudents = currentStudents
    .map((student) => {
      const records = dailyAttendance.filter((record) => record.studentId === student.id)
      const days = records.filter(isAttending).length
      const percent = records.length > 0 ? Math.round((days / records.length) * 100) : 0

      return { student, days, percent }
    })
    .filter((item) => item.days > 0)
    .sort((a, b) => b.percent - a.percent || b.days - a.days)
    .slice(0, 6)

  return (
    <div>
      <PageHeader
        title="مرحباً بك في لوحة التحكم"
        description="نظرة عامة على بيانات المدرسة والطلاب وسجلات الحضور اليومية"
      />

      <div className="mx-auto -mt-8 max-w-[1440px] px-4 pb-16 md:px-8">

        {/* Statistics */}
        <section className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="إجمالي الطلاب"
            value={loading || error ? '—' : currentStudents.length}
            description="طالب وطالبة"
            icon={<GraduationCap size={22} />}
          />

          <StatCard
            title="الكادر التعليمي"
            value={loading || error ? '—' : teachers.length}
            description="معلم ومعلمة"
            icon={<Users size={22} />}
          />

          <StatCard
            title="الفصول الدراسية"
            value={loading || error ? '—' : classrooms.length}
            description="شعبة دراسية"
            icon={<School size={22} />}
          />

          <StatCard
            title="نسبة الحضور اليومي"
            value={loading || error || !latestDate ? '—' : `${attendanceRate}%`}
            icon={<CalendarCheck size={22} />}
            progress={latestDate && !loading && !error ? attendanceRate : undefined}
            progressLabel={`${latestDate} · ${attendingCount}/${latestDayRecords.length} من المرصودين`}
            description={!loading && !error && !latestDate ? 'لا توجد سجلات يومية' : undefined}
          />
        </section>

        {loading ? (
          <LoadingSpinner label="جاري تحميل البيانات..." className="py-20" />
        ) : error ? (
          <Alert variant="error" title="تعذر تحميل البيانات">
            {error}
            <div className="mt-3">
              <Button variant="outline" onClick={retry}>
                إعادة المحاولة
              </Button>
            </div>
          </Alert>
        ) : (
          <>
            {conflictCount > 0 && <Alert variant="warning" className="mb-5">تم استبعاد {conflictCount} من سجلات الحضور اليومية المتعارضة من الإحصائيات.</Alert>}
            {/* Charts */}
            <section className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <ClassesChart data={studentsByClass} />
              <AbsenceChart attendance={dailyAttendance} today={today} />
            </section>

            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Top attendance */}
              <Card title="الأعلى حضوراً" description="أفضل 6 طلاب حسب جميع أيام الحضور المرصودة">
                {topStudents.length === 0 && (
                  <EmptyState title="لا توجد سجلات حضور" className="py-6!" />
                )}

                <ul className="divide-y divide-line">
                  {topStudents.map((item) => (
                    <li key={item.student.id} className="flex items-center justify-between gap-3 py-2.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={item.student.fullName} size="sm" />

                        <span className="text-sm font-medium text-ink">
                          {item.student.fullName}
                        </span>

                        <Badge variant={item.percent === 100 ? 'success' : 'neutral'}>
                          {item.percent}%
                        </Badge>
                      </div>

                      <span className="text-sm text-muted">
                        <span className="font-bold text-ink">{item.days}</span> يوم
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <RecentActivity
                attendance={dailyAttendance}
                students={students}
                classrooms={classrooms}
              />
            </section>
          </>
        )}
      </div>
    </div>
  )
}