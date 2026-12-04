import { lazy } from "react";
import { guard, type AppRoute } from "../guard";

const FrontDeskDashboardPage = lazy(() => import('../../features/admin/front-office/FrontDeskDashboardPage').then((module) => ({ default: module.FrontDeskDashboardPage })));
const EnquiriesPage = lazy(() => import('../../features/admin/front-office/EnquiriesPage').then((module) => ({ default: module.EnquiriesPage })));
const VisitorsPage = lazy(() => import('../../features/admin/front-office/VisitorsPage').then((module) => ({ default: module.VisitorsPage })));
const ComplaintsPage = lazy(() => import('../../features/admin/front-office/ComplaintsPage').then((module) => ({ default: module.ComplaintsPage })));
const PostalPage = lazy(() => import('../../features/admin/front-office/PostalPage').then((module) => ({ default: module.PostalPage })));
const GatePassesPage = lazy(() => import('../../features/admin/front-office/GatePassesPage').then((module) => ({ default: module.GatePassesPage })));
const CallLogPage = lazy(() => import('../../features/admin/front-office/CallLogPage').then((module) => ({ default: module.CallLogPage })));
const AppointmentsPage = lazy(() => import('../../features/admin/front-office/AppointmentsPage').then((module) => ({ default: module.AppointmentsPage })));
const LostFoundPage = lazy(() => import('../../features/admin/front-office/LostFoundPage').then((module) => ({ default: module.LostFoundPage })));
const FrontDeskReportsPage = lazy(() => import('../../features/admin/front-office/FrontDeskReportsPage').then((module) => ({ default: module.FrontDeskReportsPage })));
const NoticesPage = lazy(() => import('../../features/admin/communication/NoticesPage').then((module) => ({ default: module.NoticesPage })));
const DiaryPage = lazy(() => import('../../features/admin/communication/DiaryPage').then((module) => ({ default: module.DiaryPage })));
const MessagesPage = lazy(() => import('../../features/admin/communication/MessagesPage').then((module) => ({ default: module.MessagesPage })));
const EventsPage = lazy(() => import('../../features/admin/communication/EventsPage').then((module) => ({ default: module.EventsPage })));
const TodosPage = lazy(() => import('../../features/admin/communication/TodosPage').then((module) => ({ default: module.TodosPage })));
const SendSmsPage = lazy(() => import('../../features/admin/communication/SendSmsPage').then((module) => ({ default: module.SendSmsPage })));

export const adminCommunicationRoutes: AppRoute[] = [
  { path: "/admin/front-office", element: guard(["admin"], <FrontDeskDashboardPage />) },
  { path: "/admin/front-office/enquiries", element: guard(["admin"], <EnquiriesPage />) },
  { path: "/admin/front-office/visitors", element: guard(["admin"], <VisitorsPage />) },
  { path: "/admin/front-office/complaints", element: guard(["admin"], <ComplaintsPage />) },
  { path: "/admin/front-office/postal", element: guard(["admin"], <PostalPage />) },
  { path: "/admin/front-office/gate-passes", element: guard(["admin"], <GatePassesPage />) },
  { path: "/admin/front-office/calls", element: guard(["admin"], <CallLogPage />) },
  { path: "/admin/front-office/appointments", element: guard(["admin"], <AppointmentsPage />) },
  { path: "/admin/front-office/lost-found", element: guard(["admin"], <LostFoundPage />) },
  { path: "/admin/front-office/reports", element: guard(["admin"], <FrontDeskReportsPage />) },
  { path: "/admin/communication/notices", element: guard(["admin"], <NoticesPage />) },
  { path: "/admin/communication/diary", element: guard(["admin"], <DiaryPage />) },
  { path: "/admin/communication/messages", element: guard(["admin"], <MessagesPage />) },
  { path: "/admin/communication/events", element: guard(["admin"], <EventsPage />) },
  { path: "/admin/communication/todos", element: guard(["admin"], <TodosPage />) },
  { path: "/admin/communication/sms", element: guard(["admin"], <SendSmsPage />) },
];
