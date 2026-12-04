import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import type { AppRoute } from "./guard";
import { publicRoutes } from "./public";
import { superAdminRoutes } from "./superAdmin";
import { adminRoutes } from "./admin";
import { teacherRoutes } from "./teacher";
import { studentRoutes } from "./student";
import { parentRoutes } from "./parent";
import { accountRoutes } from "./account";

const NotFoundPage = lazy(() => import('../features/account/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));

/**
 * Route map. Each role has its own file in this folder; the admin portal is split
 * further into one file per module under ./admin. To add a page, add it to the
 * matching file; nothing here needs to change.
 */
const allRoutes: AppRoute[] = [
  ...publicRoutes,
  ...superAdminRoutes,
  ...adminRoutes,
  ...teacherRoutes,
  ...studentRoutes,
  ...parentRoutes,
  ...accountRoutes,
];

function HomeRedirect() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading…</div>;
  if (!user) return <Navigate to="/register" replace />;
  return <Navigate to={`/${user.role}`} replace />;
}

export function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Routes>
        {allRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        <Route path="/" element={<HomeRedirect />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
