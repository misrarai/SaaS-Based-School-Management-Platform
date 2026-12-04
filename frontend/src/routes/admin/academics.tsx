import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const ClassesPage = lazy(() => import('../../features/admin/ClassesPage').then((module) => ({ default: module.ClassesPage })));
const SectionsPage = lazy(() => import('../../features/admin/classes/SectionsPage').then((module) => ({ default: module.SectionsPage })));
const SubjectsPage = lazy(() => import('../../features/admin/classes/SubjectsPage').then((module) => ({ default: module.SubjectsPage })));
const AcademicYearsPage = lazy(() => import('../../features/admin/academics/AcademicYearsPage').then((module) => ({ default: module.AcademicYearsPage })));
const CoursesPage = lazy(() => import('../../features/admin/academics/CoursesPage').then((module) => ({ default: module.CoursesPage })));
const AdminTimetablePage = lazy(() => import('../../features/admin/schedule/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const CurriculumPage = lazy(() => import('../../features/admin/curriculum/CurriculumPage').then((module) => ({ default: module.CurriculumPage })));
const DatesheetManagerPage = lazy(() => import('../../features/admin/datesheet/DatesheetManagerPage').then((module) => ({ default: module.DatesheetManagerPage })));

export const adminAcademicsRoutes: AppRoute[] = [
  { path: "/admin/classes", element: guard(["admin"], <ClassesPage />) },
  { path: "/admin/classes/sections", element: guard(["admin"], <SectionsPage />) },
  { path: "/admin/classes/subjects", element: guard(["admin"], <SubjectsPage />) },
  { path: "/admin/academic-years", element: guard(["admin"], <AcademicYearsPage />) },
  { path: "/admin/courses", element: guard(["admin"], <CoursesPage />) },
  { path: "/admin/schedule", element: guard(["admin"], <AdminTimetablePage />) },
  { path: "/admin/curriculum", element: guard(["admin"], <CurriculumPage />) },
  { path: "/admin/curriculum/subjects", element: guard(["admin"], <CurriculumPage />) },
  { path: "/admin/datesheet", element: guard(["admin"], <DatesheetManagerPage />) },
  { path: "/admin/datesheet/view", element: guard(["admin"], <DatesheetManagerPage />) },
  { path: "/admin/schedule/timetable", element: guard(["admin"], <AdminTimetablePage />) },
];
