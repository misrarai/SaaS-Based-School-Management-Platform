import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const HalqasPage = lazy(() => import('../../features/admin/hifz/HalqasPage').then((module) => ({ default: module.HalqasPage })));
const EnrolmentsPage = lazy(() => import('../../features/admin/hifz/EnrolmentsPage').then((module) => ({ default: module.EnrolmentsPage })));
const DonorsPage = lazy(() => import('../../features/admin/hifz/DonorsPage').then((module) => ({ default: module.DonorsPage })));
const SponsorshipsPage = lazy(() => import('../../features/admin/hifz/SponsorshipsPage').then((module) => ({ default: module.SponsorshipsPage })));

export const adminHifzRoutes: AppRoute[] = [
  { path: "/admin/hifz/halqas", element: guard(["admin"], <HalqasPage />) },
  { path: "/admin/hifz/enrolments", element: guard(["admin"], <EnrolmentsPage />) },
  { path: "/admin/hifz/donors", element: guard(["admin"], <DonorsPage />) },
  { path: "/admin/hifz/sponsorships", element: guard(["admin"], <SponsorshipsPage />) },
];
