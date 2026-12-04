import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const AdminDashboard = lazy(() => import('../../features/admin/AdminDashboard').then((module) => ({ default: module.AdminDashboard })));
const NotificationsPage = lazy(() => import('../../features/admin/notifications/NotificationsPage').then((module) => ({ default: module.NotificationsPage })));
const ComingSoonPage = lazy(() => import('../../features/admin/ComingSoonPage').then((module) => ({ default: module.ComingSoonPage })));
const DownloadCenterPage = lazy(() => import('../../features/admin/downloads/DownloadCenterPage').then((module) => ({ default: module.DownloadCenterPage })));

export const adminDashboardRoutes: AppRoute[] = [
  { path: "/admin", element: guard(["admin"], <AdminDashboard />) },
  { path: "/admin/notifications", element: guard(["admin"], <NotificationsPage />) },
  { path: "/admin/soon/:slug", element: guard(["admin"], <ComingSoonPage />) },
  { path: "/admin/downloads", element: guard(["admin"], <DownloadCenterPage />) },
];
