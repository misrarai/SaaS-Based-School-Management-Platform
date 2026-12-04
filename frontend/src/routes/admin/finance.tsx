import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const ChartOfAccountsPage = lazy(() => import('../../features/admin/accounting/ChartOfAccountsPage').then((module) => ({ default: module.ChartOfAccountsPage })));
const IncomeExpensePage = lazy(() => import('../../features/admin/accounting/IncomeExpensePage').then((module) => ({ default: module.IncomeExpensePage })));
const VouchersPage = lazy(() => import('../../features/admin/accounting/VouchersPage').then((module) => ({ default: module.VouchersPage })));
const PosDashboardPage = lazy(() => import('../../features/admin/pos/PosDashboardPage').then((module) => ({ default: module.PosDashboardPage })));
const SaleTerminalPage = lazy(() => import('../../features/admin/pos/SaleTerminalPage').then((module) => ({ default: module.SaleTerminalPage })));
const PosReportsPage = lazy(() => import('../../features/admin/pos/PosReportsPage').then((module) => ({ default: module.PosReportsPage })));

export const adminFinanceRoutes: AppRoute[] = [
  { path: "/admin/accounting/accounts", element: guard(["admin"], <ChartOfAccountsPage />) },
  { path: "/admin/accounting/income-expenses", element: guard(["admin"], <IncomeExpensePage />) },
  { path: "/admin/accounting/vouchers", element: guard(["admin"], <VouchersPage />) },
  { path: "/admin/pos/dashboard", element: guard(["admin"], <PosDashboardPage />) },
  { path: "/admin/pos/sale", element: guard(["admin"], <SaleTerminalPage />) },
  { path: "/admin/pos/reports", element: guard(["admin"], <PosReportsPage />) },
];
