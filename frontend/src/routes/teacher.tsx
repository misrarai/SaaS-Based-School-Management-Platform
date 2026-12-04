import { lazy } from "react";
import { guard, type AppRoute } from "./guard";
import { examsTeacherRoutes } from "../features/modules/examsModule";
import { libraryTeacherRoutes } from "../features/modules/libraryModule";

const TeacherDashboard = lazy(() => import('../features/teacher/TeacherDashboard').then((module) => ({ default: module.TeacherDashboard })));
const MyClassesPage = lazy(() => import('../features/teacher/classes/MyClassesPage').then((module) => ({ default: module.MyClassesPage })));
const MyStudentsPage = lazy(() => import('../features/teacher/students/MyStudentsPage').then((module) => ({ default: module.MyStudentsPage })));
const TeacherTimetablePage = lazy(() => import('../features/teacher/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const MarkAttendancePage = lazy(() => import('../features/teacher/attendance/MarkAttendancePage').then((module) => ({ default: module.MarkAttendancePage })));
const MyAttendancePage = lazy(() => import('../features/teacher/attendance/MyAttendancePage').then((module) => ({ default: module.MyAttendancePage })));
const TeacherResourceLibraryPage = lazy(() => import('../features/teacher/resources/ResourceLibraryPage').then((module) => ({ default: module.ResourceLibraryPage })));
const TeacherAssignmentsPage = lazy(() => import('../features/teacher/assignments/AssignmentsPage').then((module) => ({ default: module.AssignmentsPage })));
const SubmissionsReviewPage = lazy(() => import('../features/teacher/assignments/SubmissionsReviewPage').then((module) => ({ default: module.SubmissionsReviewPage })));
const TeacherQuizzesPage = lazy(() => import('../features/teacher/quizzes/QuizzesPage').then((module) => ({ default: module.QuizzesPage })));
const QuizBuilderPage = lazy(() => import('../features/teacher/quizzes/QuizBuilderPage').then((module) => ({ default: module.QuizBuilderPage })));
const QuizResultsPage = lazy(() => import('../features/teacher/quizzes/QuizResultsPage').then((module) => ({ default: module.QuizResultsPage })));
const GradeAttemptPage = lazy(() => import('../features/teacher/quizzes/GradeAttemptPage').then((module) => ({ default: module.GradeAttemptPage })));
const TeacherGradebookPage = lazy(() => import('../features/teacher/gradebook/GradebookPage').then((module) => ({ default: module.GradebookPage })));
const LiveClassesPage = lazy(() => import('../features/teacher/live/LiveClassesPage').then((module) => ({ default: module.LiveClassesPage })));
const TeacherLiveClassesPage = lazy(() => import('../features/teacher/live/TeacherLiveClassesPage').then((module) => ({ default: module.TeacherLiveClassesPage })));
const TeacherVideosPage = lazy(() => import('../features/teacher/videos/TeacherVideosPage').then((module) => ({ default: module.TeacherVideosPage })));
const TeacherBooksPage = lazy(() => import('../features/teacher/books/TeacherBooksPage').then((module) => ({ default: module.TeacherBooksPage })));
const MyPayoutsPage = lazy(() => import('../features/teacher/payouts/MyPayoutsPage').then((module) => ({ default: module.MyPayoutsPage })));
const TeacherProfilePage = lazy(() => import('../features/teacher/TeacherProfilePage').then((module) => ({ default: module.TeacherProfilePage })));
const SendMessageToParentPage = lazy(() => import('../features/admin/parents/SendMessageToParentPage').then((module) => ({ default: module.SendMessageToParentPage })));

export const teacherRoutes: AppRoute[] = [
  { path: "/teacher", element: guard(["teacher"], <TeacherDashboard />) },
  { path: "/teacher/classes", element: guard(["teacher"], <MyClassesPage />) },
  { path: "/teacher/students", element: guard(["teacher"], <MyStudentsPage />) },
  { path: "/teacher/timetable", element: guard(["teacher"], <TeacherTimetablePage />) },
  { path: "/teacher/attendance", element: guard(["teacher"], <MarkAttendancePage />) },
  { path: "/teacher/my-attendance", element: guard(["teacher"], <MyAttendancePage />) },
  { path: "/teacher/resources", element: guard(["teacher"], <TeacherResourceLibraryPage />) },
  { path: "/teacher/assignments", element: guard(["teacher"], <TeacherAssignmentsPage />) },
  { path: "/teacher/assignments/:assignmentId/submissions", element: guard(["teacher"], <SubmissionsReviewPage />) },
  { path: "/teacher/quizzes", element: guard(["teacher"], <TeacherQuizzesPage />) },
  { path: "/teacher/quizzes/new", element: guard(["teacher"], <QuizBuilderPage />) },
  { path: "/teacher/quizzes/:quizId/results", element: guard(["teacher"], <QuizResultsPage />) },
  { path: "/teacher/quizzes/attempts/:attemptId/grade", element: guard(["teacher"], <GradeAttemptPage />) },
  { path: "/teacher/gradebook", element: guard(["teacher"], <TeacherGradebookPage />) },
  { path: "/teacher/live-classes", element: guard(["teacher"], <LiveClassesPage />) },
  { path: "/teacher/live", element: guard(["teacher"], <TeacherLiveClassesPage />) },
  { path: "/teacher/videos", element: guard(["teacher"], <TeacherVideosPage />) },
  { path: "/teacher/books", element: guard(["teacher"], <TeacherBooksPage />) },
  { path: "/teacher/payouts", element: guard(["teacher"], <MyPayoutsPage />) },
  { path: "/teacher/profile", element: guard(["teacher"], <TeacherProfilePage />) },
  { path: "/teacher/parents/message", element: guard(["teacher"], <SendMessageToParentPage />) },
  ...examsTeacherRoutes,
  ...libraryTeacherRoutes,
];
