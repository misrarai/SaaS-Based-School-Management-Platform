import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const AdminLiveClassesPage = lazy(() => import('../../features/admin/lms/LiveClassesPage').then((module) => ({ default: module.AdminLiveClassesPage })));
const VideoLecturesPage = lazy(() => import('../../features/admin/lms/VideoLecturesPage').then((module) => ({ default: module.VideoLecturesPage })));
const AdminAssignmentsPage = lazy(() => import('../../features/admin/lms/AssignmentsPage').then((module) => ({ default: module.AdminAssignmentsPage })));
const AdminQuizzesPage = lazy(() => import('../../features/admin/lms/QuizzesPage').then((module) => ({ default: module.AdminQuizzesPage })));
const AdminQuizBuilderPage = lazy(() => import('../../features/admin/lms/AdminQuizBuilderPage').then((module) => ({ default: module.AdminQuizBuilderPage })));
const LmsReportsPage = lazy(() => import('../../features/admin/lms/ReportsPage').then((module) => ({ default: module.LmsReportsPage })));
const AdminVideosPage = lazy(() => import('../../features/admin/lms/AdminVideosPage').then((module) => ({ default: module.AdminVideosPage })));
const AdminBooksPage = lazy(() => import('../../features/admin/lms/AdminBooksPage').then((module) => ({ default: module.AdminBooksPage })));

export const adminLmsRoutes: AppRoute[] = [
  { path: "/admin/lms/live-classes", element: guard(["admin"], <AdminLiveClassesPage />) },
  { path: "/admin/lms/lectures", element: guard(["admin"], <VideoLecturesPage />) },
  { path: "/admin/lms/assignments", element: guard(["admin"], <AdminAssignmentsPage />) },
  { path: "/admin/lms/quizzes", element: guard(["admin"], <AdminQuizzesPage />) },
  { path: "/admin/lms/quizzes/new", element: guard(["admin"], <AdminQuizBuilderPage />) },
  { path: "/admin/lms/reports", element: guard(["admin"], <LmsReportsPage />) },
  { path: "/admin/lms/videos", element: guard(["admin"], <AdminVideosPage />) },
  { path: "/admin/lms/books", element: guard(["admin"], <AdminBooksPage />) },
  { path: "/admin/lms/quiz-results", element: guard(["admin"], <AdminQuizzesPage />) },
];
