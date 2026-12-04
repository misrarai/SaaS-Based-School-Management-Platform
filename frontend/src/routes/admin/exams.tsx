import { lazy } from "react";
import { guard, type AppRoute } from "../guard";
import { examsAdminRoutes } from "../../features/modules/examsModule";

const ExamDashboardPage = lazy(() => import('../../features/admin/exams/ExamDashboardPage').then((module) => ({ default: module.ExamDashboardPage })));
const AdmitCardsPage = lazy(() => import('../../features/admin/exams/AdmitCardsPage').then((module) => ({ default: module.AdmitCardsPage })));
const PrintReportsPage = lazy(() => import('../../features/admin/exams/PrintReportsPage').then((module) => ({ default: module.PrintReportsPage })));

export const adminExamsRoutes: AppRoute[] = [
  { path: "/admin/exams/dashboard", element: guard(["admin"], <ExamDashboardPage />) },
  { path: "/admin/exams/admit-cards", element: guard(["admin"], <AdmitCardsPage />) },
  { path: "/admin/exams/print", element: guard(["admin"], <PrintReportsPage />) },
  ...examsAdminRoutes,
];
