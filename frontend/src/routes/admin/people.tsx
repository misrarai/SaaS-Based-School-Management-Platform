import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const TeachersPage = lazy(() => import('../../features/admin/TeachersPage').then((module) => ({ default: module.TeachersPage })));
const StudentAnalyticsPage = lazy(() => import('../../features/admin/students/StudentAnalyticsPage').then((module) => ({ default: module.StudentAnalyticsPage })));
const StudentsPage = lazy(() => import('../../features/admin/StudentsPage').then((module) => ({ default: module.StudentsPage })));
const RegisterStudentPage = lazy(() => import('../../features/admin/students/RegisterStudentPage').then((module) => ({ default: module.RegisterStudentPage })));
const ImportStudentsPage = lazy(() => import('../../features/admin/students/ImportStudentsPage').then((module) => ({ default: module.ImportStudentsPage })));
const WithdrawalRegisterPage = lazy(() => import('../../features/admin/students/WithdrawalRegisterPage').then((module) => ({ default: module.WithdrawalRegisterPage })));
const StudentDocumentsPage = lazy(() => import('../../features/admin/students/StudentDocumentsPage').then((module) => ({ default: module.StudentDocumentsPage })));
const ExtraCoachingPage = lazy(() => import('../../features/admin/students/ExtraCoachingPage').then((module) => ({ default: module.ExtraCoachingPage })));
const StudentReportsPage = lazy(() => import('../../features/admin/students/StudentReportsPage').then((module) => ({ default: module.StudentReportsPage })));
const StudentCertificatesPage = lazy(() => import('../../features/admin/students/StudentCertificatesPage').then((module) => ({ default: module.StudentCertificatesPage })));
const StudentCardsPage = lazy(() => import('../../features/admin/students/StudentCardsPage').then((module) => ({ default: module.StudentCardsPage })));
const FamiliesPage = lazy(() => import('../../features/admin/FamiliesPage').then((module) => ({ default: module.FamiliesPage })));
const StaffPage = lazy(() => import('../../features/admin/StaffPage').then((module) => ({ default: module.StaffPage })));
const PeopleDirectoryPage = lazy(() => import('../../features/admin/people/PeopleDirectoryPage').then((module) => ({ default: module.PeopleDirectoryPage })));
const ParentsListPage = lazy(() => import('../../features/admin/parents/ParentsListPage').then((module) => ({ default: module.ParentsListPage })));
const SendMessageToParentPage = lazy(() => import('../../features/admin/parents/SendMessageToParentPage').then((module) => ({ default: module.SendMessageToParentPage })));

export const adminPeopleRoutes: AppRoute[] = [
  { path: "/admin/teachers", element: guard(["admin"], <TeachersPage />) },
  { path: "/admin/students/analytics", element: guard(["admin"], <StudentAnalyticsPage />) },
  { path: "/admin/students", element: guard(["admin"], <StudentsPage />) },
  { path: "/admin/students/register", element: guard(["admin"], <RegisterStudentPage />) },
  { path: "/admin/students/import", element: guard(["admin"], <ImportStudentsPage />) },
  { path: "/admin/students/withdrawals", element: guard(["admin"], <WithdrawalRegisterPage />) },
  { path: "/admin/students/documents", element: guard(["admin"], <StudentDocumentsPage />) },
  { path: "/admin/students/extra-coaching", element: guard(["admin"], <ExtraCoachingPage />) },
  { path: "/admin/students/reports", element: guard(["admin"], <StudentReportsPage />) },
  { path: "/admin/students/certificates", element: guard(["admin"], <StudentCertificatesPage />) },
  { path: "/admin/students/cards", element: guard(["admin"], <StudentCardsPage />) },
  { path: "/admin/families", element: guard(["admin"], <FamiliesPage />) },
  { path: "/admin/staff", element: guard(["admin"], <StaffPage />) },
  { path: "/admin/people-directory", element: guard(["admin"], <PeopleDirectoryPage />) },
  { path: "/admin/parents", element: guard(["admin"], <ParentsListPage />) },
  { path: "/admin/parents/message", element: guard(["admin", "teacher"], <SendMessageToParentPage />) },
];
