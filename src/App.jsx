import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ROLES } from './constants/roles';

const lazyNamed = (importer, name) =>
  lazy(() => importer().then((m) => ({ default: m[name] })));

// Auth
const Login = lazyNamed(() => import('./modules/auth/Login'), 'Login');

// Principal Modules
const PrincipalOverview   = lazyNamed(() => import('./modules/principal/PrincipalOverview'), 'PrincipalOverview');
const TeacherManagement   = lazyNamed(() => import('./modules/principal/TeacherManagement'), 'TeacherManagement');
const StudentManagement   = lazyNamed(() => import('./modules/principal/StudentManagement'), 'StudentManagement');
const ClassManagement     = lazyNamed(() => import('./modules/principal/ClassManagement'), 'ClassManagement');
const SubjectManagement   = lazyNamed(() => import('./modules/principal/SubjectManagement'), 'SubjectManagement');
const PrincipalAttendance = lazyNamed(() => import('./modules/principal/PrincipalAttendance'), 'PrincipalAttendance');
const PrincipalExams      = lazyNamed(() => import('./modules/principal/PrincipalExams'), 'PrincipalExams');
const PrincipalResults    = lazyNamed(() => import('./modules/principal/PrincipalResults'), 'PrincipalResults');
const CulturalManagement  = lazyNamed(() => import('./modules/principal/CulturalManagement'), 'CulturalManagement');
const SportsManagement    = lazyNamed(() => import('./modules/principal/SportsManagement'), 'SportsManagement');
const NoticeManagement    = lazyNamed(() => import('./modules/principal/NoticeManagement'), 'NoticeManagement');
const ReportsAnalytics    = lazyNamed(() => import('./modules/principal/ReportsAnalytics'), 'ReportsAnalytics');

// Teacher Modules
const TeacherOverview     = lazyNamed(() => import('./modules/teacher/TeacherOverview'), 'TeacherOverview');
const TeacherClasses      = lazyNamed(() => import('./modules/teacher/TeacherClasses'), 'TeacherClasses');
const TeacherStudents     = lazyNamed(() => import('./modules/teacher/TeacherStudents'), 'TeacherStudents');
const DailyAttendance     = lazyNamed(() => import('./modules/teacher/DailyAttendance'), 'DailyAttendance');
const MonthlyAttendance   = lazyNamed(() => import('./modules/teacher/MonthlyAttendance'), 'MonthlyAttendance');
const AttendanceHistory   = lazyNamed(() => import('./modules/teacher/AttendanceHistory'), 'AttendanceHistory');
const MarksEntry          = lazyNamed(() => import('./modules/teacher/MarksEntry'), 'MarksEntry');
const TeacherResults      = lazyNamed(() => import('./modules/teacher/TeacherResults'), 'TeacherResults');
const TeacherCultural     = lazyNamed(() => import('./modules/teacher/TeacherCultural'), 'TeacherCultural');
const TeacherSports       = lazyNamed(() => import('./modules/teacher/TeacherSports'), 'TeacherSports');
const TeacherNotices      = lazyNamed(() => import('./modules/teacher/TeacherNotices'), 'TeacherNotices');

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      <p className="text-indigo-700 font-semibold text-sm">लोड होत आहे…</p>
    </div>
  </div>
);

function RootRedirect() {
  const { currentUser, loading } = useAuth();
  if (loading) return <Loader />;
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role === ROLES.PRINCIPAL) return <Navigate to="/principal" replace />;
  return <Navigate to="/teacher" replace />;
}

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Root redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Principal Protected Routes */}
        <Route path="/principal" element={<ProtectedRoute allowedRole={ROLES.PRINCIPAL} />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<PrincipalOverview />} />
            <Route path="teachers"   element={<TeacherManagement />} />
            <Route path="students"   element={<StudentManagement />} />
            <Route path="classes"    element={<ClassManagement />} />
            <Route path="subjects"   element={<SubjectManagement />} />
            <Route path="attendance" element={<PrincipalAttendance />} />
            <Route path="exams"      element={<PrincipalExams />} />
            <Route path="results"    element={<PrincipalResults />} />
            <Route path="cultural"   element={<CulturalManagement />} />
            <Route path="sports"     element={<SportsManagement />} />
            <Route path="notices"    element={<NoticeManagement />} />
            <Route path="reports"    element={<ReportsAnalytics />} />
          </Route>
        </Route>

        {/* Teacher Protected Routes */}
        <Route path="/teacher" element={<ProtectedRoute allowedRole={ROLES.TEACHER} />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<TeacherOverview />} />
            <Route path="classes"            element={<TeacherClasses />} />
            <Route path="students"           element={<TeacherStudents />} />
            <Route path="daily-attendance"   element={<DailyAttendance />} />
            <Route path="monthly-attendance" element={<MonthlyAttendance />} />
            <Route path="attendance-history" element={<AttendanceHistory />} />
            <Route path="marks-entry"        element={<MarksEntry />} />
            <Route path="results"            element={<TeacherResults />} />
            <Route path="cultural"           element={<TeacherCultural />} />
            <Route path="sports"             element={<TeacherSports />} />
            <Route path="notices"            element={<TeacherNotices />} />
          </Route>
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
