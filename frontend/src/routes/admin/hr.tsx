import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const EmployeesPage = lazy(() => import('../../features/admin/payroll/EmployeesPage').then((module) => ({ default: module.EmployeesPage })));
const DepartmentsPage = lazy(() => import('../../features/admin/payroll/DepartmentsPage').then((module) => ({ default: module.DepartmentsPage })));
const SalaryStructuresPage = lazy(() => import('../../features/admin/payroll/SalaryStructuresPage').then((module) => ({ default: module.SalaryStructuresPage })));
const LeaveRequestsPage = lazy(() => import('../../features/admin/payroll/LeaveRequestsPage').then((module) => ({ default: module.LeaveRequestsPage })));
const LeaveTypesPage = lazy(() => import('../../features/admin/payroll/LeaveTypesPage').then((module) => ({ default: module.LeaveTypesPage })));
const PayRunsPage = lazy(() => import('../../features/admin/payroll/PayRunsPage').then((module) => ({ default: module.PayRunsPage })));
const AdvancesPage = lazy(() => import('../../features/admin/payroll/AdvancesPage').then((module) => ({ default: module.AdvancesPage })));
const RecruitmentPage = lazy(() => import('../../features/admin/hr/RecruitmentPage').then((module) => ({ default: module.RecruitmentPage })));

export const adminHrRoutes: AppRoute[] = [
  { path: "/admin/payroll/employees", element: guard(["admin"], <EmployeesPage />) },
  { path: "/admin/payroll/departments", element: guard(["admin"], <DepartmentsPage />) },
  { path: "/admin/payroll/salary-structures", element: guard(["admin"], <SalaryStructuresPage />) },
  { path: "/admin/payroll/leaves", element: guard(["admin"], <LeaveRequestsPage />) },
  { path: "/admin/payroll/leave-types", element: guard(["admin"], <LeaveTypesPage />) },
  { path: "/admin/payroll/runs", element: guard(["admin"], <PayRunsPage />) },
  { path: "/admin/payroll/advances", element: guard(["admin"], <AdvancesPage />) },
  { path: "/admin/hr/recruitment", element: guard(["admin"], <RecruitmentPage />) },
];
