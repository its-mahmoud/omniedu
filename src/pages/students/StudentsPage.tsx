import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  Award,
  ClipboardList,
  Download,
  UserPlus,
  RotateCcw,
  LayoutGrid,
  List,
  Eye,
  Pencil,
  ChevronLeft,
  FileText,
  Mail,
  Archive,
} from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import Table, { type TableColumn } from "../../components/ui/Table";
import Select from "../../components/ui/Select";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";
import IconButton from "../../components/ui/IconButton";
import Modal from "../../components/ui/Modal";
import Alert from "../../components/ui/Alert";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import {
  getStudents,
  addStudent,
  updateStudent,
  type StudentInput,
} from "../../services/students.service";
import { getClassrooms } from "../../services/classrooms.service";
import { getAttendance } from "../../services/attendance.service";
import { getSession } from "../../services/auth.service";
import { ROUTES } from "../../constants/routes";
import type { Student, StudentStatus } from "../../types/student.types";
import type { Classroom } from "../../types/classroom.types";
import type { Attendance } from "../../types/attendance.types";

const statuses = {
  active: "منتظم",
  pending: "قيد المعالجة",
  transferred: "منقول",
};
const stages = {
  primary: "الابتدائية",
  middle: "الإعدادية",
  secondary: "الثانوية",
};
const all = { value: "", label: "الكل" };
const fields = [
  { name: "fullName", label: "اسم الطالب" },
  { name: "academicNumber", label: "الرقم الأكاديمي" },
  { name: "nationalId", label: "رقم الهوية" },
  { name: "guardianName", label: "اسم ولي الأمر" },
  { name: "guardianPhone", label: "هاتف ولي الأمر" },
] as const;
const errorText = (err: unknown) =>
  err instanceof Error ? err.message : "حدث خطأ غير متوقع.";

function attendanceSummary(records: Attendance[]) {
  const attended = records.filter(
    (record) => record.status === "present" || record.status === "late",
  ).length;
  return {
    rate: records.length ? Math.round((attended / records.length) * 100) : null,
    absent: records.filter((record) => record.status === "absent").length,
  };
}

export default function StudentsPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Classroom[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [filters, setFilters] = useState({
    search: "",
    stage: "",
    classroom: "",
    status: "",
  });
  const [view, setView] = useState<"table" | "grid">("table");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [form, setForm] = useState<{ student: Student | null } | null>(null);
  const [details, setDetails] = useState<Student | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    getSession()
      .then((session) => {
        if (!session) throw new Error("يرجى تسجيل الدخول لعرض سجلات الطلاب.");
        return Promise.all([getStudents(), getClassrooms(), getAttendance()]);
      })
      .then(([s, c, a]) => {
        if (active) {
          setStudents(s);
          setClasses(c);
          setAttendance(a);
        }
      })
      .catch((err) => {
        if (active) setError(errorText(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reload]);

  const className = (student: Student) =>
    classes.find((c) => c.id === student.classroomId)?.name ?? "غير محدد";
  const summary = (student: Student) =>
    attendanceSummary(attendance.filter((a) => a.studentId === student.id));
  const activeStudents = students.filter((s) => s.status === "active");
  const overall = attendanceSummary(
    attendance.filter((a) => activeStudents.some((s) => s.id === a.studentId)),
  );
  const outstanding = activeStudents.filter(
    (s) => s.gpa !== null && s.gpa >= 95,
  );
  const followUp = students.filter(
    (s) =>
      s.status !== "transferred" &&
      (s.status === "pending" || (summary(s).rate ?? 100) < 85),
  );
  const filtered = students.filter((s) => {
    const query = filters.search.trim().toLowerCase();
    return (
      [s.fullName, s.academicNumber, s.nationalId].some((v) =>
        String(v ?? "")
          .toLowerCase()
          .includes(query),
      ) &&
      (!filters.stage ||
        classes.some(
          (c) => c.id === s.classroomId && c.stage === filters.stage,
        )) &&
      (!filters.classroom || s.classroomId === filters.classroom) &&
      (!filters.status || s.status === filters.status)
    );
  });
  const currentPage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  );
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const classOptions = classes
    .filter((c) => !filters.stage || c.stage === filters.stage)
    .map((c) => ({ value: c.id, label: c.name }));
  const statusOptions = Object.entries(statuses).map(([value, label]) => ({
    value,
    label,
  }));
  const graded = activeStudents.filter((s) => s.gpa !== null);
  const levels = [
    {
      label: "ممتاز (90% فأعلى)",
      count: graded.filter((s) => s.gpa! >= 90).length,
      color: "bg-brand",
    },
    {
      label: "جيد جداً (80–89%)",
      count: graded.filter((s) => s.gpa! >= 80 && s.gpa! < 90).length,
      color: "bg-navy",
    },
    {
      label: "جيد (70–79%)",
      count: graded.filter((s) => s.gpa! >= 70 && s.gpa! < 80).length,
      color: "bg-muted",
    },
    {
      label: "يحتاج إلى دعم (أقل من 70%)",
      count: graded.filter((s) => s.gpa! < 70).length,
      color: "bg-error",
    },
  ];

  function changeFilter(name: keyof typeof filters, value: string) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "stage" ? { classroom: "" } : {}),
    }));
    setPage(1);
  }

  async function openForm(student: Student | null) {
    setFormError("");
    setNotice("");
    try {
      if (!(await getSession())) {
        navigate(ROUTES.LOGIN);
        return;
      }
      setForm({ student });
    } catch (err) {
      setNotice(errorText(err));
    }
  }

  async function saveStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !form) return;
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const values: Omit<StudentInput, "gpa"> = {
      fullName: text("fullName"),
      academicNumber: text("academicNumber"),
      nationalId: text("nationalId"),
      guardianName: text("guardianName"),
      guardianPhone: text("guardianPhone"),
      classroomId: text("classroomId"),
      status: text("status") as StudentStatus,
    };
    if (
      fields.some((field) => !values[field.name]) ||
      !classes.some((c) => c.id === values.classroomId) ||
      !Object.hasOwn(statuses, values.status)
    ) {
      setFormError("يرجى تعبئة جميع الحقول بشكل صحيح.");
      return;
    }
    setSaving(true);
    setFormError("");
    try {
      if (!(await getSession()))
        throw new Error("انتهت جلسة تسجيل الدخول. يرجى تسجيل الدخول مجدداً.");
      const saved = form.student
        ? await updateStudent(form.student.id, values)
        : await addStudent({ ...values, gpa: null });
      setStudents((prev) =>
        (form.student
          ? prev.map((s) => (s.id === saved.id ? saved : s))
          : [...prev, saved]
        ).sort((a, b) => a.fullName.localeCompare(b.fullName, "ar")),
      );
      setForm(null);
      setNotice("تم حفظ بيانات الطالب بنجاح.");
    } catch (err) {
      setFormError(errorText(err));
    } finally {
      setSaving(false);
    }
  }

  function exportRecords() {
    const csvCell = (value: string | number) =>
      '"' +
      String(value)
        .replace(/^[=+\-@\t\r\n]/, (match) => "'" + match)
        .replaceAll('"', '""') +
      '"';
    const rows = [
      ["الاسم", "الرقم الأكاديمي", "الصف", "المعدل", "الحالة"],
      ...filtered.map((s) => [
        s.fullName,
        s.academicNumber,
        className(s),
        s.gpa ?? "",
        statuses[s.status],
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob(
        ["\uFEFF", rows.map((row) => row.map(csvCell).join(",")).join("\r\n")],
        { type: "text/csv;charset=utf-8" },
      ),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function attendanceCell(student: Student) {
    const { rate, absent } = summary(student);
    if (rate === null) return <span className="text-muted">لا توجد سجلات</span>;
    return (
      <div className="min-w-28">
        <div className="mb-1 flex justify-between text-xs">
          <b>{rate}%</b>
          <span className="text-muted">غياب: {absent} سجل</span>
        </div>
        <div className="h-1.5 rounded-full bg-line">
          <div
            className={`h-full rounded-full ${rate < 85 ? "bg-error" : "bg-brand"}`}
            style={{ width: `${rate}%` }}
          />
        </div>
      </div>
    );
  }
  function actions(student: Student) {
    return (
      <div className="flex gap-1">
        <IconButton label="عرض الطالب" onClick={() => setDetails(student)}>
          <Eye size={17} />
        </IconButton>
        <IconButton label="تعديل الطالب" onClick={() => void openForm(student)}>
          <Pencil size={17} />
        </IconButton>
      </div>
    );
  }
  const columns: TableColumn<Student>[] = [
    {
      key: "name",
      header: "الطالب / الرقم الأكاديمي",
      render: (s) => (
        <>
          <b>{s.fullName}</b>
          <p className="text-xs text-muted">{s.academicNumber}</p>
        </>
      ),
    },
    {
      key: "class",
      header: "الصف والشعبة",
      render: (s) => <Badge>{className(s)}</Badge>,
    },
    {
      key: "guardian",
      header: "ولي الأمر والتواصل",
      render: (s) => (
        <>
          <p>{s.guardianName}</p>
          <p dir="ltr" className="text-start text-xs text-muted">
            {s.guardianPhone}
          </p>
        </>
      ),
    },
    {
      key: "gpa",
      header: "المعدل الأكاديمي (GPA)",
      render: (s) => (
        <b className={s.gpa !== null && s.gpa >= 95 ? "text-brand-dark" : ""}>
          {s.gpa === null ? "—" : `${s.gpa}%`}
        </b>
      ),
    },
    {
      key: "attendance",
      header: "نسبة الحضور والانتظام",
      render: attendanceCell,
    },
    { key: "actions", header: "الإجراءات", render: actions },
  ];
  const pagination = (
    <Pagination
      page={currentPage}
      pageSize={pageSize}
      totalItems={filtered.length}
      onPageChange={setPage}
      onPageSizeChange={(size) => {
        setPageSize(size);
        setPage(1);
      }}
    />
  );

  return (
    <div dir="rtl">
      <PageHeader
        title="شؤون الطلاب والملفات الأكاديمية"
        description="إدارة القيود والوثائق ومتابعة السجلات الأكاديمية والسلوكية وبيانات أولياء الأمور وحالات التسجيل."
        breadcrumb={
          <>
            <Link to={ROUTES.DASHBOARD}>الرئيسية</Link>
            <ChevronLeft size={14} />
            <span className="text-brand">شؤون الطلاب والملفات الأكاديمية</span>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              icon={<Download size={18} />}
              disabled={loading || !!error || !filtered.length}
              onClick={exportRecords}
            >
              تصدير السجلات
            </Button>
            <Button
              icon={<UserPlus size={18} />}
              disabled={loading || !!error}
              onClick={() => void openForm(null)}
            >
              تسجيل قيد طالب جديد
            </Button>
          </>
        }
      />
      <div className="relative mx-auto -mt-8 max-w-[1440px] space-y-6 px-4 pb-12 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="إجمالي الطلاب المقيدين"
            value={loading || error ? "—" : activeStudents.length}
            icon={<Users size={20} />}
            description="طالباً وطالبة"
          />
          <StatCard
            title="نسبة الحضور والانتظام التراكمي"
            value={
              loading || error || overall.rate === null
                ? "—"
                : `${overall.rate}%`
            }
            icon={<UserCheck size={20} />}
            className="!bg-brand !border-0 !ring-0"
          />{" "}
          <StatCard
            title="الطلاب المتفوقون"
            value={loading || error ? "—" : outstanding.length}
            icon={<Award size={20} />}
            description="معدل 95% فأعلى"
          />
          <StatCard
            title="حالات تتطلب متابعة مستمرة"
            value={loading || error ? "—" : followUp.length}
            icon={<ClipboardList size={20} className="text-error" />}
            description="قيد معلق أو حضور منخفض"
          />
        </div>
        {notice && (
          <Alert variant="info" onClose={() => setNotice("")}>
            {notice}
          </Alert>
        )}
        {error && (
          <Alert variant="error" title="تعذر تحميل البيانات">
            {error}{" "}
            <Link className="underline" to={ROUTES.LOGIN}>
              تسجيل الدخول
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="ms-2"
              onClick={() => {
                setError("");
                setLoading(true);
                setReload((n) => n + 1);
              }}
            >
              إعادة المحاولة
            </Button>
          </Alert>
        )}
        <Card contentClassName="flex flex-wrap items-center gap-3 p-4!">
          <SearchBar
            className="flex-1 min-w-56"
            value={filters.search}
            onChange={(v) => changeFilter("search", v)}
            placeholder="ابحث باسم الطالب أو الرقم الأكاديمي أو رقم الهوية..."
          />
          <div className="w-40">
            <Select
              aria-label="المرحلة"
              value={filters.stage}
              options={[
                { ...all, label: "المرحلة: جميع المراحل" },
                ...Object.entries(stages).map(([value, label]) => ({
                  value,
                  label,
                })),
              ]}
              onChange={(e) => changeFilter("stage", e.target.value)}
            />
          </div>
          <div className="w-40">
            <Select
              aria-label="الصف"
              value={filters.classroom}
              options={[{ ...all, label: "الصف: الكل" }, ...classOptions]}
              onChange={(e) => changeFilter("classroom", e.target.value)}
            />
          </div>
          <div className="w-36">
            <Select
              aria-label="حالة القيد"
              value={filters.status}
              options={[
                { ...all, label: "حالة القيد: الكل" },
                ...statusOptions,
              ]}
              onChange={(e) => changeFilter("status", e.target.value)}
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={<RotateCcw size={15} />}
            onClick={() => {
              setFilters({ search: "", stage: "", classroom: "", status: "" });
              setPage(1);
            }}
          >
            إعادة ضبط
          </Button>
          <span className="text-xs text-muted">
            عرض {visible.length} من {filtered.length}
          </span>
          <div className="flex rounded-lg border border-line bg-surface">
            {(
              [
                { id: "table", Icon: List },
                { id: "grid", Icon: LayoutGrid },
              ] as const
            ).map(({ id, Icon }) => (
              <IconButton
                key={id}
                label={id === "table" ? "عرض الجدول" : "عرض البطاقات"}
                aria-pressed={view === id}
                className={view === id ? "bg-card text-brand-dark!" : ""}
                onClick={() => setView(id)}
              >
                <Icon size={17} />
              </IconButton>
            ))}
          </div>
        </Card>
        {view === "table" ? (
          <Table
            columns={columns}
            data={error ? [] : visible}
            rowKey={(s) => s.id}
            loading={loading}
            emptyTitle={error ? "تعذر تحميل الطلاب" : "لا توجد نتائج"}
            rowClassName={(s) =>
              (summary(s).rate ?? 100) < 85 ? "bg-error/5" : ""
            }
            footer={pagination}
          />
        ) : (
          <Card>
            {loading ? (
              <LoadingSpinner />
            ) : error || !visible.length ? (
              <EmptyState
                title={error ? "تعذر تحميل الطلاب" : "لا توجد نتائج"}
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((s) => (
                  <Card
                    key={s.id}
                    title={s.fullName}
                    description={s.academicNumber}
                    action={actions(s)}
                  >
                    <div className="space-y-3 text-sm">
                      <Badge>{className(s)}</Badge>
                      <Badge>{statuses[s.status]}</Badge>
                      <p>ولي الأمر: {s.guardianName}</p>
                      <p>المعدل: {s.gpa === null ? "—" : `${s.gpa}%`}</p>
                      {attendanceCell(s)}
                    </div>
                  </Card>
                ))}
              </div>
            )}
            {pagination}
          </Card>
        )}
        {!loading && !error && (
          <div className="grid gap-4 xl:grid-cols-3">
            <Card
              title="توزيع المستويات الأكاديمية"
              description="مؤشرات المعدلات المسجلة للطلاب المنتظمين"
            >
              <div className="space-y-5">
                {levels.map((level) => {
                  const percent = graded.length
                    ? Math.round((level.count / graded.length) * 100)
                    : 0;
                  return (
                    <div key={level.label}>
                      <div className="mb-2 flex justify-between gap-2 text-xs">
                        <span>{level.label}</span>
                        <b>
                          {percent}% ({level.count} طالب)
                        </b>
                      </div>
                      <div className="h-2 rounded-full bg-line">
                        <div
                          className={`h-full rounded-full ${level.color}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card
              title="تنبيهات السجلات العاجلة"
              description="متابعة شؤون القيد والحضور"
            >
              <div className="space-y-3">
                {followUp.slice(0, 3).map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-2 rounded-lg border-e-4 border-error bg-chip p-3"
                  >
                    <div>
                      <b className="text-sm">{s.fullName}</b>
                      <p className="text-xs text-muted">
                        {s.status === "pending"
                          ? "قيد المعالجة"
                          : "انخفاض نسبة الحضور"}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setDetails(s)}
                    >
                      متابعة
                    </Button>
                  </div>
                ))}
                {!followUp.length && (
                  <p className="text-sm text-muted">
                    لا توجد حالات متابعة مسجلة.
                  </p>
                )}
              </div>
            </Card>
            <Card
              title="إجراءات وإصدار شهادات سريعة"
              description="الخدمات الإدارية المباشرة للطلاب"
            >
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "شهادة قيد طالب", Icon: FileText },
                  { label: "كشف درجات دوري", Icon: Award },
                  { label: "إشعار ولي الأمر", Icon: Mail },
                  { label: "أرشفة الملفات", Icon: Archive },
                ].map(({ label, Icon }) => (
                  <Button
                    key={label}
                    variant="outline"
                    disabled
                    className="min-h-20 flex-col"
                    icon={<Icon size={19} />}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">
                هذه الخدمات غير متاحة حالياً.
              </p>
            </Card>
          </div>
        )}
      </div>
      <Modal
        open={!!form}
        title={form?.student ? "تعديل بيانات الطالب" : "تسجيل قيد طالب جديد"}
        onClose={() => {
          if (!saving) setForm(null);
        }}
        size="lg"
      >
        {form && (
          <form onSubmit={saveStudent} className="space-y-4">
            {formError && <Alert variant="error">{formError}</Alert>}
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <Input
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  defaultValue={form.student?.[field.name] ?? ""}
                  required
                  maxLength={150}
                  disabled={saving}
                />
              ))}
              <Select
                label="الصف والشعبة"
                name="classroomId"
                options={classes.map((c) => ({ value: c.id, label: c.name }))}
                placeholder="اختر الصف"
                defaultValue={form.student?.classroomId ?? ""}
                required
                disabled={saving}
              />
              <Select
                label="حالة القيد"
                name="status"
                options={statusOptions}
                defaultValue={form.student?.status ?? "active"}
                required
                disabled={saving}
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                disabled={saving}
                onClick={() => setForm(null)}
              >
                إلغاء
              </Button>
              <Button type="submit" loading={saving}>
                حفظ البيانات
              </Button>
            </div>
          </form>
        )}
      </Modal>
      <Modal
        open={!!details}
        title="الملف الأكاديمي للطالب"
        onClose={() => setDetails(null)}
      >
        {details && (
          <div className="space-y-4">
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                ...fields.map((f) => [f.label, details[f.name]]),
                ["الصف", className(details)],
                ["الحالة", statuses[details.status]],
                ["المعدل", details.gpa === null ? "—" : `${details.gpa}%`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            {attendanceCell(details)}
            <Button
              onClick={() => {
                setDetails(null);
                void openForm(details);
              }}
              icon={<Pencil size={16} />}
            >
              تعديل البيانات
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
