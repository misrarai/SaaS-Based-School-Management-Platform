import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const InventoryDashboardPage = lazy(() => import('../../features/admin/inventory/InventoryDashboardPage').then((module) => ({ default: module.InventoryDashboardPage })));
const CatalogPage = lazy(() => import('../../features/admin/inventory/CatalogPage').then((module) => ({ default: module.CatalogPage })));
const StockPage = lazy(() => import('../../features/admin/inventory/StockPage').then((module) => ({ default: module.StockPage })));
const AssetsPage = lazy(() => import('../../features/admin/inventory/AssetsPage').then((module) => ({ default: module.AssetsPage })));
const InventoryReportsPage = lazy(() => import('../../features/admin/inventory/ReportsPage').then((module) => ({ default: module.InventoryReportsPage })));
const RequisitionsPage = lazy(() => import('../../features/admin/inventory/RequisitionsPage').then((module) => ({ default: module.RequisitionsPage })));

export const adminInventoryRoutes: AppRoute[] = [
  { path: "/admin/inventory/dashboard", element: guard(["admin"], <InventoryDashboardPage />) },
  { path: "/admin/inventory/catalog", element: guard(["admin"], <CatalogPage />) },
  { path: "/admin/inventory/stock", element: guard(["admin"], <StockPage />) },
  { path: "/admin/inventory/assets", element: guard(["admin"], <AssetsPage />) },
  { path: "/admin/inventory/reports", element: guard(["admin"], <InventoryReportsPage />) },
  { path: "/admin/inventory/requisitions", element: guard(["admin"], <RequisitionsPage />) },
];
