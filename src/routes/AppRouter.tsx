import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ROUTES } from "../constants/routes";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public Pages
import HomePage from "../pages/home/HomePage";
import AboutPage from "../pages/about/AboutPage";

// Authentication Pages
import LoginPage from "../pages/auth/LoginPage";

// Applications
import AppsPage from "../pages/apps/AppsPage";

// Dashboard Pages
import DashboardPage from "../pages/dashboard/DashboardPage";
import ClassesPage from "../pages/classes/ClassesPage";
import SubjectsPage from "../pages/subjects/SubjectsPage";
import TeachersPage from "../pages/teachers/TeachersPage";
import StudentsPage from "../pages/students/StudentsPage";
import SchedulePage from "../pages/schedule/SchedulePage";
import GradesPage from "../pages/grades/GradesPage";
import AttendancePage from "../pages/attendance/AttendancePage";
import ContactPage from "../pages/contact/ContactPage";
// Error Pages
import NotFoundPage from "../pages/not-found/NotFoundPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}
