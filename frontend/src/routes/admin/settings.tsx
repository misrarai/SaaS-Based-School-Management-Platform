import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const AdminSettingsPage = lazy(() => import('../../features/admin/settings/AdminSettingsPage').then((module) => ({ default: module.AdminSettingsPage })));
const AutomationPage = lazy(() => import('../../features/admin/settings/AutomationPage').then((module) => ({ default: module.AutomationPage })));
const SchoolSettingsPage = lazy(() => import('../../features/admin/settings/SchoolSettingsPage').then((module) => ({ default: module.SchoolSettingsPage })));
const PromotionPage = lazy(() => import('../../features/admin/settings/PromotionPage').then((module) => ({ default: module.PromotionPage })));

export const adminSettingsRoutes: AppRoute[] = [
  { path: "/admin/settings", element: guard(["admin"], <AdminSettingsPage />) },
  { path: "/admin/settings/automation", element: guard(["admin"], <AutomationPage />) },
  { path: "/admin/settings/school", element: guard(["admin"], <SchoolSettingsPage />) },
  { path: "/admin/settings/promotion", element: guard(["admin"], <PromotionPage />) },
];
