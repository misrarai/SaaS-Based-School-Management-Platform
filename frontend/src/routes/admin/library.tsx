import { lazy } from "react";
import { guard, type AppRoute } from "../guard";
import { libraryAdminRoutes } from "../../features/modules/libraryModule";

const LibraryDashboardPage = lazy(() => import('../../features/admin/library/LibraryDashboardPage').then((module) => ({ default: module.LibraryDashboardPage })));
const BookItemsPage = lazy(() => import('../../features/admin/library/BookItemsPage').then((module) => ({ default: module.BookItemsPage })));
const QuickScanPage = lazy(() => import('../../features/admin/library/QuickScanPage').then((module) => ({ default: module.QuickScanPage })));
const StockAuditPage = lazy(() => import('../../features/admin/library/StockAuditPage').then((module) => ({ default: module.StockAuditPage })));
const LibraryReportsPage = lazy(() => import('../../features/admin/library/LibraryReportsPage').then((module) => ({ default: module.LibraryReportsPage })));

export const adminLibraryRoutes: AppRoute[] = [
  { path: "/admin/library/dashboard", element: guard(["admin"], <LibraryDashboardPage />) },
  { path: "/admin/library/items", element: guard(["admin"], <BookItemsPage />) },
  { path: "/admin/library/scan", element: guard(["admin"], <QuickScanPage />) },
  { path: "/admin/library/stocktake", element: guard(["admin"], <StockAuditPage />) },
  { path: "/admin/library/reports", element: guard(["admin"], <LibraryReportsPage />) },
  ...libraryAdminRoutes,
];
