import { useState } from 'react'
import { CalendarCheck, GraduationCap, School, Users } from 'lucide-react'
import Avatar from '../../components/common/Avatar'
import PageHeader from '../../components/common/PageHeader'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import Select from '../../components/ui/Select'
import StatCard from '../../components/ui/StatCard'
import AbsenceChart from './AbsenceChart'
import ClassesChart from './ClassesChart'
import GenderChart from './GenderChart'
import RecentActivity from './RecentActivity'
import { semesterData, semesterOptions, topStudents, yearOptions } from './dashboardData'

export default function DashboardPage() {
  const [semester, setSemester] = useState('first')

  const data = semesterData[semester]

  return (
    <div>
      <PageHeader
        title="مرحباً، محمود 👋"
        description="هذه نظرة عامة على أداء المدرسة والطلاب خلال الفصل الدراسي الحالي."
        actions={
          <>
            <div className="w-full sm:w-56">
              <Select
                aria-label="العام الدراسي"
                options={yearOptions}
                value="2024"
                disabled
              />
            </div>

            <div className="w-full sm:w-40">
              <Select
                aria-label="الفصل الدراسي"
                options={semesterOptions}
                value={semester}
                onChange={(event) => setSemester(event.target.value)}
              />
            </div>
          </>
        }
      />

      <div className="mx-auto -mt-8 max-w-[1440px] px-4 pb-16 md:px-8">

        {/* Statistics */}
        <section className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="إجمالي الطلاب"
            value={data.students.toLocaleString('en-US')}
            description="طالب وطالبة"
            icon={<GraduationCap size={22} />}
          />

          <StatCard
            title="الكادر التعليمي"
            value={data.teachers}
            description="معلم ومعلمة"
            icon={<Users size={22} />}
          />

          <StatCard
            title="الفصول الدراسية"
            value={data.classrooms}
            description="شعبة دراسية"
            icon={<School size={22} />}
          />

          <StatCard
            title="نسبة الحضور اليوم"
            value={`${data.attendance}%`}
            icon={<CalendarCheck size={22} />}
            progress={data.attendance}
            progressLabel="من إجمالي الطلاب"
          />
        </section>

        {/* Charts */}
        <section className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <ClassesChart data={data.studentsByClass} />
          <GenderChart males={data.males} females={data.females} />
        </section>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <AbsenceChart data={data.weeklyAbsence} />

          {/* Top attendance */}
          <Card title="الأعلى حضوراً" description="أفضل 6 طلاب في الالتزام بالحضور">
            <ul className="divide-y divide-line">
              {topStudents.map((student) => (
                <li key={student.name} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={student.name} size="sm" />

                    <span className="text-sm font-medium text-ink">
                      {student.name}
                    </span>

                    <Badge variant={student.percent === 100 ? 'success' : 'neutral'}>
                      {student.percent}%
                    </Badge>
                  </div>

                  <span className="text-sm text-muted">
                    <span className="font-bold text-ink">{student.days}</span> يوم
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <RecentActivity />
        </section>
      </div>
    </div>
  )
}