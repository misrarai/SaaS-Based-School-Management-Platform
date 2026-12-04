/**
 * Library module wiring. The route arrays are spread into routes/admin/library.tsx and
 * routes/{teacher,student,parent}.tsx; the nav items go into the role nav files:
 *   adminNavItems: [..., libraryAdminNav]; studentNavItems: [..., libraryStudentNav]; etc.
 * Each page already appends its own nav entry (deduplicated) so the module works before nav wiring.
 */
import { lazy } from "react";
import type { ReactNode } from "react";
import { ProtectedRoute } from "../../auth/ProtectedRoute";
import type { Role } from "../../api/auth";
const LibraryCataloguePage = lazy(() => import('../admin/library/CataloguePage').then((module) => ({ default: module.LibraryCataloguePage })));
const LibraryCirculationPage = lazy(() => import('../admin/library/CirculationPage').then((module) => ({ default: module.LibraryCirculationPage })));
const LibraryReservationsPage = lazy(() => import('../admin/library/ReservationsPage').then((module) => ({ default: module.LibraryReservationsPage })));
const LibraryOverdueFinesPage = lazy(() => import('../admin/library/OverdueFinesPage').then((module) => ({ default: module.LibraryOverdueFinesPage })));
const LibrarySettingsPage = lazy(() => import('../admin/library/LibrarySettingsPage').then((module) => ({ default: module.LibrarySettingsPage })));
const StudentLibraryPage = lazy(() => import('../student/library/StudentLibraryPage').then((module) => ({ default: module.StudentLibraryPage })));
const TeacherLibraryPage = lazy(() => import('../teacher/library/TeacherLibraryPage').then((module) => ({ default: module.TeacherLibraryPage })));
const ParentLibraryPage = lazy(() => import('../parent/library/ParentLibraryPage').then((module) => ({ default: module.ParentLibraryPage })));

export { libraryAdminNav, libraryParentNav, libraryStudentNav, libraryTeacherNav } from "../shared/libraryShared";

export interface LibraryRoute {
  path: string;
  element: ReactNode;
}

const guard = (role: Role, page: ReactNode) => <ProtectedRoute allowedRoles={[role]}>{page}</ProtectedRoute>;

export const libraryAdminRoutes: LibraryRoute[] = [
  { path: "/admin/library", element: guard("admin", <LibraryCataloguePage />) },
  { path: "/admin/library/circulation", element: guard("admin", <LibraryCirculationPage />) },
  { path: "/admin/library/reservations", element: guard("admin", <LibraryReservationsPage />) },
  { path: "/admin/library/fines", element: guard("admin", <LibraryOverdueFinesPage />) },
  { path: "/admin/library/settings", element: guard("admin", <LibrarySettingsPage />) },
];

export const libraryStudentRoutes: LibraryRoute[] = [
  { path: "/student/library", element: guard("student", <StudentLibraryPage />) },
];

export const libraryTeacherRoutes: LibraryRoute[] = [
  { path: "/teacher/library", element: guard("teacher", <TeacherLibraryPage />) },
];

export const libraryParentRoutes: LibraryRoute[] = [
  { path: "/parent/library", element: guard("parent", <ParentLibraryPage />) },
];
