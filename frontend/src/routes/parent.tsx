import { lazy } from "react";
import { guard, type AppRoute } from "./guard";
import { examsParentRoutes } from "../features/modules/examsModule";
import { libraryParentRoutes } from "../features/modules/libraryModule";

const ParentDashboard = lazy(() => import('../features/parent/ParentDashboard').then((module) => ({ default: module.ParentDashboard })));
const ParentTimetablePage = lazy(() => import('../features/parent/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const ParentAttendanceSummaryPage = lazy(() => import('../features/parent/attendance/AttendanceSummaryPage').then((module) => ({ default: module.AttendanceSummaryPage })));
const ParentFeesPage = lazy(() => import('../features/parent/fees/ParentFeesPage').then((module) => ({ default: module.ParentFeesPage })));
const ParentGradebookPage = lazy(() => import('../features/parent/assignments/GradebookPage').then((module) => ({ default: module.GradebookPage })));
const ParentMessagesPage = lazy(() => import('../features/parent/messages/ParentMessagesPage').then((module) => ({ default: module.ParentMessagesPage })));
const ParentNoticesPage = lazy(() => import('../features/parent/notices/ParentNoticesPage').then((module) => ({ default: module.ParentNoticesPage })));
const ParentAssignmentsPage = lazy(() => import('../features/parent/assignments/ParentAssignmentsPage').then((module) => ({ default: module.ParentAssignmentsPage })));
const ParentLiveClassesPage = lazy(() => import('../features/parent/live/ParentLiveClassesPage').then((module) => ({ default: module.ParentLiveClassesPage })));
const ParentVideosPage = lazy(() => import('../features/parent/videos/ParentVideosPage').then((module) => ({ default: module.ParentVideosPage })));
const ParentBooksPage = lazy(() => import('../features/parent/books/ParentBooksPage').then((module) => ({ default: module.ParentBooksPage })));

export const parentRoutes: AppRoute[] = [
  { path: "/parent", element: guard(["parent"], <ParentDashboard />) },
  { path: "/parent/timetable", element: guard(["parent"], <ParentTimetablePage />) },
  { path: "/parent/attendance", element: guard(["parent"], <ParentAttendanceSummaryPage />) },
  { path: "/parent/fees", element: guard(["parent"], <ParentFeesPage />) },
  { path: "/parent/gradebook", element: guard(["parent"], <ParentGradebookPage />) },
  { path: "/parent/messages", element: guard(["parent"], <ParentMessagesPage />) },
  { path: "/parent/notices", element: guard(["parent"], <ParentNoticesPage />) },
  { path: "/parent/assignments", element: guard(["parent"], <ParentAssignmentsPage />) },
  { path: "/parent/live-classes", element: guard(["parent"], <ParentLiveClassesPage />) },
  { path: "/parent/videos", element: guard(["parent"], <ParentVideosPage />) },
  { path: "/parent/books", element: guard(["parent"], <ParentBooksPage />) },
  ...examsParentRoutes,
  ...libraryParentRoutes,
];
