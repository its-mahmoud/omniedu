import { useEffect, useState } from "react";
import {
  GraduationCap,
  UserRound,
  Users,
  CalendarDays,
  CalendarX,
  Download,
  UserPlus,
  LayoutGrid,
  List,
  RotateCcw,
  ChevronLeft,
  Pencil,
  DoorOpen,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import StatCard from "../../components/ui/StatCard";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import IconButton from "../../components/ui/IconButton";
import Table from "../../components/ui/Table";
import Modal from "../../components/ui/Modal";
import Alert from "../../components/ui/Alert";
import EmptyState from "../../components/ui/EmptyState";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import Input from "../../components/ui/Input";
import {
  getTeachers,
  addTeacher,
  updateTeacher,
  type TeacherInput,
} from "../../services/teachers.service";
import { getSubjects } from "../../services/subjects.service";
import { getSchedule } from "../../services/schedule.service";
import { getClassrooms } from "../../services/classrooms.service";
import { getSession, signIn } from "../../services/auth.service";
import type { Teacher } from "../../types/teacher.types";
import type { Subject } from "../../types/subject.types";
import type { Schedule } from "../../types/schedule.types";
import type { Classroom } from "../../types/classroom.types";
import { ROUTES } from "../../constants/routes";
import TeacherForm from "./TeacherForm";
import { stages, statuses } from "./teacherOptions";

const weekdays = {
  sunday: "الأحد",
  monday: "الاثنين",
  tuesday: "الثلاثاء",
  wednesday: "الأربعاء",
  thursday: "الخميس",
};
const all = { value: "", label: "الكل" };

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [schedule, setSchedule] = useState<Schedule[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [stage, setStage] = useState("");
  const [loadFilter, setLoadFilter] = useState("");
  const [status, setStatus] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [form, setForm] = useState<{ teacher: Teacher | null } | null>(null);
  const [details, setDetails] = useState<{
    teacher: Teacher;
    mode: "profile" | "schedule";
  } | null>(null);
  const [login, setLogin] = useState<{ teacher: Teacher | null } | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([getTeachers(), getSubjects(), getSchedule(), getClassrooms()])
      .then(([t, s, w, c]) => {
        if (active) {
          setTeachers(t);
          setSubjects(s);
          setSchedule(w);
          setClassrooms(c);
        }
      })
      .catch((err) => {
        if (active)
          setError(err instanceof Error ? err.message : "تعذر تحميل البيانات.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reload]);

  // Use the latest available academic year, semester and week, not all historical lessons.
  const latest = [...schedule].sort(
    (a, b) =>
      b.academicYear.localeCompare(a.academicYear) ||
      Number(b.semester === "second") - Number(a.semester === "second") ||
      b.weekNumber - a.weekNumber,
  )[0];
  const weekly = latest
    ? schedule.filter(
        (s) =>
          s.academicYear === latest.academicYear &&
          s.semester === latest.semester &&
          s.weekNumber === latest.weekNumber,
      )
    : [];
  const lessons = (teacher: Teacher) =>
    weekly.filter((s) => (s.substituteTeacherId ?? s.teacherId) === teacher.id);
  const percent = (teacher: Teacher) =>
    teacher.maxWeeklyLessons > 0
      ? Math.round((lessons(teacher).length / teacher.maxWeeklyLessons) * 100)
      : 0;
  const assigned = (teacher: Teacher) =>
    classrooms.filter((c) =>
      lessons(teacher).some((s) => s.classroomId === c.id),
    );
  const subjectNames = (teacher: Teacher) =>
    subjects
      .filter((s) => teacher.subjectIds.includes(s.id))
      .map((s) => s.name);
  const stageName = (teacher: Teacher) =>
    stages.find((s) => s.value === teacher.stage)?.label ?? teacher.stage;
  const statusName = (teacher: Teacher) =>
    statuses.find((s) => s.value === teacher.status)?.label ?? teacher.status;
  const filtered = teachers.filter((t) => {
    const query = search.trim().toLowerCase(),
      p = percent(t);
    return (
      [t.fullName, t.employeeNumber, t.specialization, ...subjectNames(t)].some(
        (v) => v.toLowerCase().includes(query),
      ) &&
      (!specialization || t.specialization === specialization) &&
      (!stage || t.stage === stage) &&
      (!status || t.status === status) &&
      (!loadFilter ||
        (loadFilter === "full"
          ? p >= 100
          : loadFilter === "near"
            ? p >= 80 && p < 100
            : p < 80))
    );
  });
  const safePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  );
  const visible = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );
  const activeCount = teachers.filter((t) => t.status === "active").length;
  const capacity = teachers.reduce((sum, t) => sum + t.maxWeeklyLessons, 0);
  const totalLessons = teachers.reduce((sum, t) => sum + lessons(t).length, 0);
  const utilization = capacity
    ? Math.round((totalLessons / capacity) * 100)
    : 0;
  function reset() {
    setSearch("");
    setSpecialization("");
    setStage("");
    setStatus("");
    setLoadFilter("");
    setPage(1);
  }
  function retry() {
    setLoading(true);
    setError("");
    setReload((n) => n + 1);
  }
  async function openForm(teacher: Teacher | null) {
    setNotice("");
    try {
      if (await getSession()) setForm({ teacher });
      else {
        setLogin({ teacher });
        setLoginError("");
        setPassword("");
      }
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "تعذر التحقق من الجلسة.");
    }
  }
  async function save(values: TeacherInput) {
    const editing = form?.teacher;
    const saved = editing
      ? await updateTeacher(editing.id, values)
      : await addTeacher(values);
    setTeachers((old) =>
      (editing
        ? old.map((t) => (t.id === saved.id ? saved : t))
        : [...old, saved]
      ).sort((a, b) => a.fullName.localeCompare(b.fullName, "ar")),
    );
    setForm(null);
    setNotice(
      editing ? "تم تعديل بيانات المعلم بنجاح." : "تم إضافة المعلم بنجاح.",
    );
  }
  function exportCsv() {
    const escape = (value: string | number) =>
      '"' +
      String(value)
        .replace(/^[=+\-@\t\r\n]/, "'$&")
        .replaceAll('"', '""') +
      '"';
    const rows = [
      [
        "الاسم",
        "الرقم الوظيفي",
        "التخصص",
        "المرحلة",
        "الحالة",
        "النصاب",
        "الحصص المسندة",
      ],
      ...filtered.map((t) => [
        t.fullName,
        t.employeeNumber,
        t.specialization,
        stageName(t),
        statusName(t),
        t.maxWeeklyLessons,
        lessons(t).length,
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob(
        ["\uFEFF" + rows.map((r) => r.map(escape).join(",")).join("\r\n")],
        { type: "text/csv;charset=utf-8" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "teachers.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function workload(t: Teacher) {
    return (
      <div className="rounded-lg border border-line bg-surface p-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="text-muted">النصاب التدريسي الأسبوعي</span>
          <span className="font-bold">
            {lessons(t).length} / {t.maxWeeklyLessons} حصة{" "}
            <span className="text-brand-dark">({percent(t)}%)</span>
          </span>
        </div>
        <div className="h-2 rounded-full bg-line">
          <div
            className={`h-full rounded-full ${percent(t) >= 80 ? "bg-brand" : "bg-muted"}`}
            style={{ width: `${Math.min(100, percent(t))}%` }}
          />
        </div>
      </div>
    );
  }
  function actions(t: Teacher) {
    return (
      <div className="flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 bg-chip text-ink"
          icon={<CalendarDays size={15} />}
          onClick={() => setDetails({ teacher: t, mode: "schedule" })}
        >
          جدول الحصص
        </Button>
        <Button
          size="sm"
          className="flex-1"
          icon={<UserRound size={15} />}
          onClick={() => setDetails({ teacher: t, mode: "profile" })}
        >
          الملف الكامل
        </Button>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-surface">
      <PageHeader
        title="إدارة الكادر التعليمي"
        description="متابعة وتوزيع المعلمين، نصاب الحصص الأسبوعية، والتخصصات الأكاديمية بدقة تشغيلية متكاملة."
        breadcrumb={
          <>
            <Link to={ROUTES.DASHBOARD}>الرئيسية</Link>
            <ChevronLeft size={13} />
            <span className="text-brand">الكادر التعليمي</span>
            {latest && (
              <span className="ms-2 rounded-full bg-brand/15 px-2 text-brand">
                العام الأكاديمي {latest.academicYear}
              </span>
            )}
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              icon={<Download size={16} />}
              disabled={loading || !!error || !filtered.length}
              onClick={exportCsv}
            >
              تصدير القوائم
            </Button>
            <Button
              icon={<UserPlus size={18} />}
              disabled={loading || !!error}
              onClick={() => void openForm(null)}
            >
              إضافة معلم جديد
            </Button>
          </>
        }
      />
      <div className="relative mx-auto -mt-8 max-w-[1440px] space-y-6 px-4 pb-12 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="إجمالي الكادر التعليمي"
            value={loading || error ? "—" : teachers.length}
            description="معلماً ومعلمة"
            icon={<GraduationCap size={24} />}
          />
          <StatCard
            title="معدل اكتمال النصاب التدريسي"
            value={loading || error ? "—" : `${utilization}%`}
            description={`${totalLessons} / ${capacity} حصة أسبوعية`}
            icon={<Clock size={24} />}
            className="bg-brand!"
          />
          <StatCard
            title="على رأس العمل"
            value={loading || error ? "—" : activeCount}
            description="معلماً متواجداً"
            icon={<Users size={23} className="text-brand-dark" />}
          />
          <StatCard
            title="في إجازة / تدريب أكاديمي"
            value={loading || error ? "—" : teachers.length - activeCount}
            description={`${teachers.filter((t) => t.status === "on_leave").length} إجازة · ${teachers.filter((t) => t.status === "on_assignment").length} انتداب`}
            icon={<CalendarX size={23} />}
          />
        </div>
        {notice && (
          <Alert variant="info" onClose={() => setNotice("")}>
            {notice}
          </Alert>
        )}
        <Card contentClassName="flex flex-wrap items-center justify-between gap-4 p-4!">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <SearchBar
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="بحث باسم المعلم، الرقم الوظيفي، أو المادة..."
            />
            <Select
              aria-label="التخصص"
              value={specialization}
              options={[
                { value: "", label: "التخصص / المادة: الكل" },
                ...Array.from(
                  new Set(teachers.map((t) => t.specialization)),
                ).map((v) => ({ value: v, label: v })),
              ]}
              onChange={(e) => {
                setSpecialization(e.target.value);
                setPage(1);
              }}
            />
            <Select
              aria-label="المرحلة"
              value={stage}
              options={[{ ...all, label: "المرحلة: الكل" }, ...stages]}
              onChange={(e) => {
                setStage(e.target.value);
                setPage(1);
              }}
            />
            <Select
              aria-label="حالة النصاب"
              value={loadFilter}
              options={[
                { ...all, label: "حالة النصاب: الكل" },
                { value: "full", label: "نصاب مكتمل (100% فأكثر)" },
                { value: "near", label: "شبه مكتمل (80% - 99%)" },
                { value: "partial", label: "نصاب جزئي (أقل من 80%)" },
              ]}
              onChange={(e) => {
                setLoadFilter(e.target.value);
                setPage(1);
              }}
            />
            <Select
              aria-label="حالة المعلم"
              value={status}
              options={[{ ...all, label: "حالة المعلم: الكل" }, ...statuses]}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span>
              المعروض: <b className="text-ink">{filtered.length}</b> من أصل{" "}
              {teachers.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              icon={<RotateCcw size={15} />}
              onClick={reset}
            >
              إعادة ضبط
            </Button>
            <div className="flex rounded-lg border border-line bg-chip p-1">
              <IconButton
                label="عرض البطاقات"
                aria-pressed={view === "grid"}
                className={view === "grid" ? "bg-card text-brand-dark" : ""}
                onClick={() => setView("grid")}
              >
                <LayoutGrid size={17} />
              </IconButton>
              <IconButton
                label="عرض القائمة"
                aria-pressed={view === "list"}
                className={view === "list" ? "bg-card text-brand-dark" : ""}
                onClick={() => setView("list")}
              >
                <List size={19} />
              </IconButton>
            </div>
          </div>
        </Card>
        {loading ? (
          <LoadingSpinner
            label="جاري تحميل الكادر التعليمي..."
            className="py-20"
          />
        ) : error ? (
          <Alert variant="error" title="تعذر تحميل البيانات">
            {error}
            <div className="mt-3">
              <Button variant="outline" onClick={retry}>
                إعادة المحاولة
              </Button>
            </div>
          </Alert>
        ) : !filtered.length ? (
          <Card>
            <EmptyState
              title="لا يوجد معلمون مطابقون"
              description="جرّب تغيير البحث أو الفلاتر."
              action={
                <Button variant="outline" onClick={reset}>
                  إعادة ضبط
                </Button>
              }
            />
          </Card>
        ) : view === "grid" ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((t) => (
              <Card key={t.id} contentClassName="flex h-full flex-col gap-4">
                <div className="flex justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold">{t.fullName}</h2>
                    <p className="text-xs text-muted">
                      {t.jobTitle} · {t.specialization}
                    </p>
                  </div>
                  <IconButton
                    label={`تعديل ${t.fullName}`}
                    onClick={() => void openForm(t)}
                  >
                    <Pencil size={17} />
                  </IconButton>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge>{stageName(t)}</Badge>
                  <Badge>الرقم الوظيفي: {t.employeeNumber}</Badge>
                  <Badge
                    variant={t.status === "active" ? "success" : "warning"}
                  >
                    {statusName(t)}
                  </Badge>
                </div>
                {workload(t)}
                <div className="flex-1">
                  <p className="mb-2 text-xs text-muted">
                    الفصول الدراسية المسندة:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {assigned(t).length ? (
                      assigned(t).map((c) => (
                        <Badge key={c.id} className="gap-1">
                          <DoorOpen size={12} />
                          {c.name}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-muted">
                        لا توجد فصول مسندة
                      </span>
                    )}
                  </div>
                </div>
                <div className="border-t border-line pt-3">{actions(t)}</div>
              </Card>
            ))}
          </div>
        ) : (
          <Table
            ariaLabel="الكادر التعليمي"
            data={visible}
            rowKey={(t) => t.id}
            columns={[
              {
                key: "name",
                header: "المعلم",
                render: (t) => (
                  <div>
                    <b>{t.fullName}</b>
                    <p className="text-xs text-muted">{t.employeeNumber}</p>
                  </div>
                ),
              },
              {
                key: "specialization",
                header: "التخصص",
                render: (t) => t.specialization,
              },
              { key: "stage", header: "المرحلة", render: stageName },
              {
                key: "status",
                header: "الحالة",
                render: (t) => (
                  <Badge
                    variant={t.status === "active" ? "success" : "warning"}
                  >
                    {statusName(t)}
                  </Badge>
                ),
              },
              {
                key: "load",
                header: "النصاب",
                render: (t) =>
                  `${lessons(t).length} / ${t.maxWeeklyLessons} (${percent(t)}%)`,
              },
              {
                key: "actions",
                header: "الإجراءات",
                render: (t) => (
                  <div className="flex gap-2">
                    {actions(t)}
                    <IconButton label="تعديل" onClick={() => void openForm(t)}>
                      <Pencil size={16} />
                    </IconButton>
                  </div>
                ),
              },
            ]}
          />
        )}
        {!loading && !error && filtered.length > 0 && (
          <Card contentClassName="p-2!">
            <p className="px-4 pt-2 text-xs text-muted">
              عرض {(safePage - 1) * pageSize + 1} -{" "}
              {Math.min(safePage * pageSize, filtered.length)} من إجمالي{" "}
              {filtered.length} عضواً في الكادر التعليمي
            </p>
            <Pagination
              page={safePage}
              pageSize={pageSize}
              totalItems={filtered.length}
              onPageChange={setPage}
              pageSizeOptions={[6, 12, 24]}
              onPageSizeChange={(v) => {
                setPageSize(v);
                setPage(1);
              }}
            />
          </Card>
        )}
      </div>
      {details && (
        <Modal
          open
          title={
            details.mode === "profile" ? "الملف الكامل" : "جدول الحصص الأسبوعي"
          }
          description={details.teacher.fullName}
          onClose={() => setDetails(null)}
          size="lg"
        >
          {details.mode === "profile" ? (
            <div className="space-y-4">
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                {[
                  ["الرقم الوظيفي", details.teacher.employeeNumber],
                  ["المسمى الوظيفي", details.teacher.jobTitle],
                  ["التخصص", details.teacher.specialization],
                  ["المرحلة", stageName(details.teacher)],
                  ["الحالة", statusName(details.teacher)],
                  [
                    "المواد",
                    subjectNames(details.teacher).join("، ") || "لا توجد مواد",
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-surface p-3">
                    <p className="text-xs text-muted">{label}</p>
                    <p className="font-bold">{value}</p>
                  </div>
                ))}
              </div>
              {workload(details.teacher)}
              <Button
                icon={<Pencil size={16} />}
                onClick={() => {
                  const t = details.teacher;
                  setDetails(null);
                  void openForm(t);
                }}
              >
                تعديل البيانات
              </Button>
            </div>
          ) : (
            <Table
              data={[...lessons(details.teacher)].sort(
                (a, b) =>
                  Object.keys(weekdays).indexOf(a.day) -
                    Object.keys(weekdays).indexOf(b.day) || a.period - b.period,
              )}
              rowKey={(s) => s.id}
              emptyTitle="لا توجد حصص مسندة"
              columns={[
                { key: "day", header: "اليوم", render: (s) => weekdays[s.day] },
                { key: "period", header: "الحصة", render: (s) => s.period },
                {
                  key: "subject",
                  header: "المادة",
                  render: (s) =>
                    subjects.find((t) => t.id === s.subjectId)?.name ?? "—",
                },
                {
                  key: "class",
                  header: "الفصل",
                  render: (s) =>
                    classrooms.find((c) => c.id === s.classroomId)?.name ?? "—",
                },
                {
                  key: "time",
                  header: "الوقت",
                  render: (s) =>
                    `${s.startTime.slice(0, 5)} - ${s.endTime.slice(0, 5)}`,
                },
              ]}
            />
          )}
        </Modal>
      )}
      {form && (
        <TeacherForm
          teacher={form.teacher}
          subjects={subjects}
          onClose={() => setForm(null)}
          onSave={save}
        />
      )}
      {login && (
        <Modal
          open
          title="تسجيل الدخول لحفظ التعديلات"
          description="استخدم حساب الفريق على Supabase. القراءة متاحة دون تسجيل الدخول."
          onClose={() => {
            if (!signingIn) {
              setLogin(null);
              setPassword("");
            }
          }}
          closeOnBackdrop={!signingIn}
          closeOnEscape={!signingIn}
        >
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setSigningIn(true);
              setLoginError("");
              try {
                await signIn(email, password);
                setForm({ teacher: login.teacher });
                setLogin(null);
                setPassword("");
              } catch (err) {
                setLoginError(
                  err instanceof Error ? err.message : "تعذر تسجيل الدخول.",
                );
              } finally {
                setSigningIn(false);
              }
            }}
          >
            {loginError && <Alert variant="error">{loginError}</Alert>}
            <Input
              label="البريد الإلكتروني"
              required
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="كلمة المرور"
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" loading={signingIn}>
              تسجيل الدخول
            </Button>
          </form>
        </Modal>
      )}
    </div>
  );
}
