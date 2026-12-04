import { lazy } from "react";
import { guard, type AppRoute } from "./guard";
import { examsStudentRoutes } from "../features/modules/examsModule";
import { libraryStudentRoutes } from "../features/modules/libraryModule";

const StudentDashboard = lazy(() => import('../features/student/StudentDashboard').then((module) => ({ default: module.StudentDashboard })));
const StudentTimetablePage = lazy(() => import('../features/student/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const ResourceCenterPage = lazy(() => import('../features/student/resources/ResourceCenterPage').then((module) => ({ default: module.ResourceCenterPage })));
const StudentAssignmentsPage = lazy(() => import('../features/student/assignments/AssignmentsPage').then((module) => ({ default: module.AssignmentsPage })));
const StudentQuizListPage = lazy(() => import('../features/student/quizzes/QuizListPage').then((module) => ({ default: module.QuizListPage })));
const TakeQuizPage = lazy(() => import('../features/student/quizzes/TakeQuizPage').then((module) => ({ default: module.TakeQuizPage })));
const StudentNoticesPage = lazy(() => import('../features/student/notices/StudentNoticesPage').then((module) => ({ default: module.StudentNoticesPage })));
const StudentHomeworkPage = lazy(() => import('../features/student/homework/StudentHomeworkPage').then((module) => ({ default: module.StudentHomeworkPage })));
const StudentLiveClassesPage = lazy(() => import('../features/student/live/StudentLiveClassesPage').then((module) => ({ default: module.StudentLiveClassesPage })));
const StudentVideosPage = lazy(() => import('../features/student/videos/StudentVideosPage').then((module) => ({ default: module.StudentVideosPage })));
const StudentBooksPage = lazy(() => import('../features/student/books/StudentBooksPage').then((module) => ({ default: module.StudentBooksPage })));
const StudentAttendancePage = lazy(() => import('../features/student/attendance/StudentAttendancePage').then((module) => ({ default: module.StudentAttendancePage })));
const StudentProgressPage = lazy(() => import('../features/student/progress/StudentProgressPage').then((module) => ({ default: module.StudentProgressPage })));
const QuizHistoryPage = lazy(() => import('../features/student/quizzes/QuizHistoryPage').then((module) => ({ default: module.QuizHistoryPage })));
const StudentProfilePage = lazy(() => import('../features/student/profile/StudentProfilePage').then((module) => ({ default: module.StudentProfilePage })));
const StudentExamSchedulePage = lazy(() => import('../features/student/exams/StudentExamSchedulePage').then((module) => ({ default: module.StudentExamSchedulePage })));
const MyFeesPage = lazy(() => import('../features/student/fees/MyFeesPage').then((module) => ({ default: module.MyFeesPage })));
const MyMarksPage = lazy(() => import('../features/student/marks/MyMarksPage').then((module) => ({ default: module.MyMarksPage })));

export const studentRoutes: AppRoute[] = [
  { path: "/student", element: guard(["student"], <StudentDashboard />) },
  { path: "/student/timetable", element: guard(["student"], <StudentTimetablePage />) },
  { path: "/student/resources", element: guard(["student"], <ResourceCenterPage />) },
  { path: "/student/assignments", element: guard(["student"], <StudentAssignmentsPage />) },
  { path: "/student/quizzes", element: guard(["student"], <StudentQuizListPage />) },
  { path: "/student/quizzes/:quizId/take", element: guard(["student"], <TakeQuizPage />) },
  { path: "/student/notices", element: guard(["student"], <StudentNoticesPage />) },
  { path: "/student/homework", element: guard(["student"], <StudentHomeworkPage />) },
  { path: "/student/live-classes", element: guard(["student"], <StudentLiveClassesPage />) },
  { path: "/student/videos", element: guard(["student"], <StudentVideosPage />) },
  { path: "/student/books", element: guard(["student"], <StudentBooksPage />) },
  { path: "/student/attendance", element: guard(["student"], <StudentAttendancePage />) },
  { path: "/student/progress", element: guard(["student"], <StudentProgressPage />) },
  { path: "/student/quiz-history", element: guard(["student"], <QuizHistoryPage />) },
  { path: "/student/profile", element: guard(["student"], <StudentProfilePage />) },
  { path: "/student/exams", element: guard(["student"], <StudentExamSchedulePage />) },
  { path: "/student/fees", element: guard(["student"], <MyFeesPage />) },
  { path: "/student/marks", element: guard(["student"], <MyMarksPage />) },
  ...examsStudentRoutes,
  ...libraryStudentRoutes,
];
