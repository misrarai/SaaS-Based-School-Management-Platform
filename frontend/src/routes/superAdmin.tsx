import { lazy } from "react";
import { guard, type AppRoute } from "./guard";

const SuperAdminDashboard = lazy(() => import('../features/superAdmin/SuperAdminDashboard').then((module) => ({ default: module.SuperAdminDashboard })));
const SchoolsPage = lazy(() => import('../features/superAdmin/SchoolsPage').then((module) => ({ default: module.SchoolsPage })));

export const superAdminRoutes: AppRoute[] = [
  { path: "/super_admin", element: guard(["super_admin"], <SuperAdminDashboard />) },
  { path: "/super_admin/schools", element: guard(["super_admin"], <SchoolsPage />) },
];
