import { lazy } from "react";
import { guard, type AppRoute } from "./guard";

const ProfilePage = lazy(() => import('../features/account/ProfilePage').then((module) => ({ default: module.ProfilePage })));
const ChangePasswordPage = lazy(() => import('../features/account/ChangePasswordPage').then((module) => ({ default: module.ChangePasswordPage })));

export const accountRoutes: AppRoute[] = [
  { path: "/account/profile", element: guard(["super_admin", "admin", "teacher", "student", "parent"], <ProfilePage />) },
  { path: "/account/password", element: guard(["super_admin", "admin", "teacher", "student", "parent"], <ChangePasswordPage />) },
];
