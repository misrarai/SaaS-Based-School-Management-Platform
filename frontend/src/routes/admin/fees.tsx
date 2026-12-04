import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const FeeHubPage = lazy(() => import('../../features/admin/fees/FeeHubPage').then((module) => ({ default: module.FeeHubPage })));
const InvoicesPage = lazy(() => import('../../features/admin/fees/InvoicesPage').then((module) => ({ default: module.InvoicesPage })));
const StudentSubscriptionsPage = lazy(() => import('../../features/admin/fees/StudentSubscriptionsPage').then((module) => ({ default: module.StudentSubscriptionsPage })));
const PaymentsPage = lazy(() => import('../../features/admin/fees/PaymentsPage').then((module) => ({ default: module.PaymentsPage })));
const PendingPaymentsPage = lazy(() => import('../../features/admin/fees/PendingPaymentsPage').then((module) => ({ default: module.PendingPaymentsPage })));
const PaymentVerificationPage = lazy(() => import('../../features/admin/fees/PaymentVerificationPage').then((module) => ({ default: module.PaymentVerificationPage })));
const ReceiptsPage = lazy(() => import('../../features/admin/fees/ReceiptsPage').then((module) => ({ default: module.ReceiptsPage })));
const FeeReportsPage = lazy(() => import('../../features/admin/fees/ReportsPage').then((module) => ({ default: module.ReportsPage })));
const CollectFeePage = lazy(() => import('../../features/admin/fees/CollectFeePage').then((module) => ({ default: module.CollectFeePage })));
const CollectFamilyFeePage = lazy(() => import('../../features/admin/fees/CollectFamilyFeePage').then((module) => ({ default: module.CollectFamilyFeePage })));
const ViewChallanPage = lazy(() => import('../../features/admin/fees/ViewChallanPage').then((module) => ({ default: module.ViewChallanPage })));
const SecurityFeePage = lazy(() => import('../../features/admin/fees/SecurityFeePage').then((module) => ({ default: module.SecurityFeePage })));
const FeeHeadsPage = lazy(() => import('../../features/admin/fees/FeeHeadsPage').then((module) => ({ default: module.FeeHeadsPage })));
const FeeStructurePage = lazy(() => import('../../features/admin/fees/FeeStructurePage').then((module) => ({ default: module.FeeStructurePage })));
const SlipsPage = lazy(() => import('../../features/admin/fees/SlipsPage').then((module) => ({ default: module.SlipsPage })));
const FeeCollectionReportsPage = lazy(() => import('../../features/admin/fees/FeeCollectionReportsPage').then((module) => ({ default: module.FeeCollectionReportsPage })));
const FeeAnalyticsPage = lazy(() => import('../../features/admin/fees/FeeAnalyticsPage').then((module) => ({ default: module.FeeAnalyticsPage })));
const CreateChallanPage = lazy(() => import('../../features/admin/fees/CreateChallanPage').then((module) => ({ default: module.CreateChallanPage })));
const FeeSendSMSPage = lazy(() => import('../../features/admin/fees/SendSMSPage').then((module) => ({ default: module.SendSMSPage })));
const FeeSettingPage = lazy(() => import('../../features/admin/fees/FeeSettingPage').then((module) => ({ default: module.FeeSettingPage })));
const PayoutsPage = lazy(() => import('../../features/admin/payouts/PayoutsPage').then((module) => ({ default: module.PayoutsPage })));
const PayoutRatesPage = lazy(() => import('../../features/admin/payouts/PayoutRatesPage').then((module) => ({ default: module.PayoutRatesPage })));
const FeePlansPage = lazy(() => import('../../features/admin/fees/FeePlansPage').then((module) => ({ default: module.FeePlansPage })));

export const adminFeesRoutes: AppRoute[] = [
  { path: "/admin/fees", element: guard(["admin"], <FeeHubPage />) },
  { path: "/admin/fees/invoices", element: guard(["admin"], <InvoicesPage />) },
  { path: "/admin/fees/subscriptions", element: guard(["admin"], <StudentSubscriptionsPage />) },
  { path: "/admin/fees/payments/all", element: guard(["admin"], <PaymentsPage />) },
  { path: "/admin/fees/payments/pending", element: guard(["admin"], <PendingPaymentsPage />) },
  { path: "/admin/fees/payments", element: guard(["admin"], <PaymentVerificationPage />) },
  { path: "/admin/fees/receipts", element: guard(["admin"], <ReceiptsPage />) },
  { path: "/admin/fees/reports", element: guard(["admin"], <FeeReportsPage />) },
  { path: "/admin/fees/collect", element: guard(["admin"], <CollectFeePage />) },
  { path: "/admin/fees/collect-family", element: guard(["admin"], <CollectFamilyFeePage />) },
  { path: "/admin/fees/challan", element: guard(["admin"], <ViewChallanPage />) },
  { path: "/admin/fees/security", element: guard(["admin"], <SecurityFeePage />) },
  { path: "/admin/fees/heads", element: guard(["admin"], <FeeHeadsPage />) },
  { path: "/admin/fees/structure", element: guard(["admin"], <FeeStructurePage />) },
  { path: "/admin/fees/slips", element: guard(["admin"], <SlipsPage />) },
  { path: "/admin/fees/collection-reports", element: guard(["admin"], <FeeCollectionReportsPage />) },
  { path: "/admin/fees/analytics", element: guard(["admin"], <FeeAnalyticsPage />) },
  { path: "/admin/fees/create-challan", element: guard(["admin"], <CreateChallanPage />) },
  { path: "/admin/fees/sms", element: guard(["admin"], <FeeSendSMSPage />) },
  { path: "/admin/fees/settings", element: guard(["admin"], <FeeSettingPage />) },
  { path: "/admin/payouts", element: guard(["admin"], <PayoutsPage />) },
  { path: "/admin/payouts/rates", element: guard(["admin"], <PayoutRatesPage />) },
  { path: "/admin/fees/plans", element: guard(["admin"], <FeePlansPage />) },
  { path: "/admin/fees/pending", element: guard(["admin"], <PendingPaymentsPage />) },
];
