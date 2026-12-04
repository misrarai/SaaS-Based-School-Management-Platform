import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const AttendanceAnalyticsPage = lazy(() => import('../../features/admin/attendance/AttendanceAnalyticsPage').then((module) => ({ default: module.AttendanceAnalyticsPage })));
const TeacherAttendancePage = lazy(() => import('../../features/admin/attendance/TeacherAttendancePage').then((module) => ({ default: module.TeacherAttendancePage })));
const StaffAttendancePage = lazy(() => import('../../features/admin/attendance/StaffAttendancePage').then((module) => ({ default: module.StaffAttendancePage })));
const AttendanceReportsPage = lazy(() => import('../../features/admin/attendance/AttendanceReportsPage').then((module) => ({ default: module.AttendanceReportsPage })));
const AttendanceSettingsPage = lazy(() => import('../../features/admin/attendance/AttendanceSettingsPage').then((module) => ({ default: module.AttendanceSettingsPage })));
const HolidayCalendarPage = lazy(() => import('../../features/admin/attendance/HolidayCalendarPage').then((module) => ({ default: module.HolidayCalendarPage })));

export const adminAttendanceRoutes: AppRoute[] = [
  { path: "/admin/attendance", element: guard(["admin"], <AttendanceAnalyticsPage />) },
  { path: "/admin/attendance/teachers", element: guard(["admin"], <TeacherAttendancePage />) },
  { path: "/admin/attendance/staff", element: guard(["admin"], <StaffAttendancePage />) },
  { path: "/admin/attendance/reports", element: guard(["admin"], <AttendanceReportsPage />) },
  { path: "/admin/attendance/settings", element: guard(["admin"], <AttendanceSettingsPage />) },
  { path: "/admin/attendance/holidays", element: guard(["admin"], <HolidayCalendarPage />) },
];
