import { lazy, Suspense } from "react";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ROUTES } from "../constants/routes";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public Pages
const HomePage = lazy(() => import("../pages/home/HomePage"));
const AboutPage = lazy(() => import("../pages/about/AboutPage"));

// Authentication Pages
const LoginPage = lazy(() => import("../pages/auth/LoginPage"));

// Applications
const AppsPage = lazy(() => import("../pages/apps/AppsPage"));

// Dashboard Pages
const DashboardPage = lazy(() => import("../pages/dashboard/DashboardPage"));
const ClassesPage = lazy(() => import("../pages/classes/ClassesPage"));
const SubjectsPage = lazy(() => import("../pages/subjects/SubjectsPage"));
const TeachersPage = lazy(() => import("../pages/teachers/TeachersPage"));
const StudentsPage = lazy(() => import("../pages/students/StudentsPage"));
const SchedulePage = lazy(() => import("../pages/schedule/SchedulePage"));
const GradesPage = lazy(() => import("../pages/grades/GradesPage"));
const AttendancePage = lazy(() => import("../pages/attendance/AttendancePage"));
const ContactPage = lazy(() => import("../pages/contact/ContactPage"));
// Error Pages
const NotFoundPage = lazy(() => import("../pages/not-found/NotFoundPage"));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner fullPage label="جاري تحميل الصفحة..." />}>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          </Route>

          {/* Authentication Routes */}
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          </Route>

          {/* Internal Application Routes */}
          <Route element={<DashboardLayout />}>
            <Route path={ROUTES.APPS} element={<AppsPage />} />

            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />

            <Route path={ROUTES.CLASSES} element={<ClassesPage />} />

            <Route path={ROUTES.SUBJECTS} element={<SubjectsPage />} />

            <Route path={ROUTES.TEACHERS} element={<TeachersPage />} />

            <Route path={ROUTES.STUDENTS} element={<StudentsPage />} />

            <Route path={ROUTES.SCHEDULE} element={<SchedulePage />} />

            <Route path={ROUTES.GRADES} element={<GradesPage />} />

            <Route path={ROUTES.ATTENDANCE} element={<AttendancePage />} />
          </Route>

          {/* Fallback Route */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
