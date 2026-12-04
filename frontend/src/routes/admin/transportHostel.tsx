import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const VehiclesPage = lazy(() => import('../../features/admin/transport/VehiclesPage').then((module) => ({ default: module.VehiclesPage })));
const DriversPage = lazy(() => import('../../features/admin/transport/DriversPage').then((module) => ({ default: module.DriversPage })));
const TransportRoutesPage = lazy(() => import('../../features/admin/transport/RoutesPage').then((module) => ({ default: module.RoutesPage })));
const TransportAllocationsPage = lazy(() => import('../../features/admin/transport/TransportAllocationsPage').then((module) => ({ default: module.TransportAllocationsPage })));
const TransportFeesPage = lazy(() => import('../../features/admin/transport/TransportFeesPage').then((module) => ({ default: module.TransportFeesPage })));
const TransportReportsPage = lazy(() => import('../../features/admin/transport/TransportReportsPage').then((module) => ({ default: module.TransportReportsPage })));
const HostelsPage = lazy(() => import('../../features/admin/hostel/HostelsPage').then((module) => ({ default: module.HostelsPage })));
const HostelAllocationsPage = lazy(() => import('../../features/admin/hostel/HostelAllocationsPage').then((module) => ({ default: module.HostelAllocationsPage })));

export const adminTransportHostelRoutes: AppRoute[] = [
  { path: "/admin/transport/vehicles", element: guard(["admin"], <VehiclesPage />) },
  { path: "/admin/transport/drivers", element: guard(["admin"], <DriversPage />) },
  { path: "/admin/transport/routes", element: guard(["admin"], <TransportRoutesPage />) },
  { path: "/admin/transport/allocations", element: guard(["admin"], <TransportAllocationsPage />) },
  { path: "/admin/transport/fees", element: guard(["admin"], <TransportFeesPage />) },
  { path: "/admin/transport/reports", element: guard(["admin"], <TransportReportsPage />) },
  { path: "/admin/hostel", element: guard(["admin"], <HostelsPage />) },
  { path: "/admin/hostel/allocations", element: guard(["admin"], <HostelAllocationsPage />) },
];
