import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
const NotFoundPage = lazy(() => import('../features/account/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));
const ProfilePage = lazy(() => import('../features/account/ProfilePage').then((module) => ({ default: module.ProfilePage })));
const ChangePasswordPage = lazy(() => import('../features/account/ChangePasswordPage').then((module) => ({ default: module.ChangePasswordPage })));
import { ProtectedRoute } from "../auth/ProtectedRoute";
import { useAuth } from "../auth/AuthContext";
const LoginPage = lazy(() => import('../pages/LoginPage').then((module) => ({ default: module.LoginPage })));
const OnboardingPage = lazy(() => import('../pages/OnboardingPage').then((module) => ({ default: module.OnboardingPage })));
const ForgotPasswordPage = lazy(() => import('../pages/ForgotPasswordPage').then((module) => ({ default: module.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('../pages/ResetPasswordPage').then((module) => ({ default: module.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import('../pages/VerifyEmailPage').then((module) => ({ default: module.VerifyEmailPage })));
const AdminDashboard = lazy(() => import('../features/admin/AdminDashboard').then((module) => ({ default: module.AdminDashboard })));
const ClassesPage = lazy(() => import('../features/admin/ClassesPage').then((module) => ({ default: module.ClassesPage })));
const SectionsPage = lazy(() => import('../features/admin/classes/SectionsPage').then((module) => ({ default: module.SectionsPage })));
const SubjectsPage = lazy(() => import('../features/admin/classes/SubjectsPage').then((module) => ({ default: module.SubjectsPage })));
const TeachersPage = lazy(() => import('../features/admin/TeachersPage').then((module) => ({ default: module.TeachersPage })));
const StudentsPage = lazy(() => import('../features/admin/StudentsPage').then((module) => ({ default: module.StudentsPage })));
const FamiliesPage = lazy(() => import('../features/admin/FamiliesPage').then((module) => ({ default: module.FamiliesPage })));
const StaffPage = lazy(() => import('../features/admin/StaffPage').then((module) => ({ default: module.StaffPage })));
const RegisterStudentPage = lazy(() => import('../features/admin/students/RegisterStudentPage').then((module) => ({ default: module.RegisterStudentPage })));
const ImportStudentsPage = lazy(() => import('../features/admin/students/ImportStudentsPage').then((module) => ({ default: module.ImportStudentsPage })));
const WithdrawalRegisterPage = lazy(() => import('../features/admin/students/WithdrawalRegisterPage').then((module) => ({ default: module.WithdrawalRegisterPage })));
const StudentDocumentsPage = lazy(() => import('../features/admin/students/StudentDocumentsPage').then((module) => ({ default: module.StudentDocumentsPage })));
const ExtraCoachingPage = lazy(() => import('../features/admin/students/ExtraCoachingPage').then((module) => ({ default: module.ExtraCoachingPage })));
const StudentReportsPage = lazy(() => import('../features/admin/students/StudentReportsPage').then((module) => ({ default: module.StudentReportsPage })));
const StudentCertificatesPage = lazy(() => import('../features/admin/students/StudentCertificatesPage').then((module) => ({ default: module.StudentCertificatesPage })));
const StudentCardsPage = lazy(() => import('../features/admin/students/StudentCardsPage').then((module) => ({ default: module.StudentCardsPage })));
const AdminTimetablePage = lazy(() => import('../features/admin/schedule/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const AttendanceAnalyticsPage = lazy(() => import('../features/admin/attendance/AttendanceAnalyticsPage').then((module) => ({ default: module.AttendanceAnalyticsPage })));
const TeacherAttendancePage = lazy(() => import('../features/admin/attendance/TeacherAttendancePage').then((module) => ({ default: module.TeacherAttendancePage })));
const StaffAttendancePage = lazy(() => import('../features/admin/attendance/StaffAttendancePage').then((module) => ({ default: module.StaffAttendancePage })));
const FeePlansPage = lazy(() => import('../features/admin/fees/FeePlansPage').then((module) => ({ default: module.FeePlansPage })));
const InvoicesPage = lazy(() => import('../features/admin/fees/InvoicesPage').then((module) => ({ default: module.InvoicesPage })));
const StudentSubscriptionsPage = lazy(() => import('../features/admin/fees/StudentSubscriptionsPage').then((module) => ({ default: module.StudentSubscriptionsPage })));
const PaymentsPage = lazy(() => import('../features/admin/fees/PaymentsPage').then((module) => ({ default: module.PaymentsPage })));
const PendingPaymentsPage = lazy(() => import('../features/admin/fees/PendingPaymentsPage').then((module) => ({ default: module.PendingPaymentsPage })));
const PaymentVerificationPage = lazy(() => import('../features/admin/fees/PaymentVerificationPage').then((module) => ({ default: module.PaymentVerificationPage })));
const ReceiptsPage = lazy(() => import('../features/admin/fees/ReceiptsPage').then((module) => ({ default: module.ReceiptsPage })));
const FeeReportsPage = lazy(() => import('../features/admin/fees/ReportsPage').then((module) => ({ default: module.ReportsPage })));
const CollectFeePage = lazy(() => import('../features/admin/fees/CollectFeePage').then((module) => ({ default: module.CollectFeePage })));
const CollectFamilyFeePage = lazy(() => import('../features/admin/fees/CollectFamilyFeePage').then((module) => ({ default: module.CollectFamilyFeePage })));
const ViewChallanPage = lazy(() => import('../features/admin/fees/ViewChallanPage').then((module) => ({ default: module.ViewChallanPage })));
const FeeHeadsPage = lazy(() => import('../features/admin/fees/FeeHeadsPage').then((module) => ({ default: module.FeeHeadsPage })));
const SlipsPage = lazy(() => import('../features/admin/fees/SlipsPage').then((module) => ({ default: module.SlipsPage })));
const FeeCollectionReportsPage = lazy(() => import('../features/admin/fees/FeeCollectionReportsPage').then((module) => ({ default: module.FeeCollectionReportsPage })));
const FeeAnalyticsPage = lazy(() => import('../features/admin/fees/FeeAnalyticsPage').then((module) => ({ default: module.FeeAnalyticsPage })));
const CreateChallanPage = lazy(() => import('../features/admin/fees/CreateChallanPage').then((module) => ({ default: module.CreateChallanPage })));
const FeeSendSMSPage = lazy(() => import('../features/admin/fees/SendSMSPage').then((module) => ({ default: module.SendSMSPage })));
const FeeSettingPage = lazy(() => import('../features/admin/fees/FeeSettingPage').then((module) => ({ default: module.FeeSettingPage })));
const SecurityFeePage = lazy(() => import('../features/admin/fees/SecurityFeePage').then((module) => ({ default: module.SecurityFeePage })));
const FeeStructurePage = lazy(() => import('../features/admin/fees/FeeStructurePage').then((module) => ({ default: module.FeeStructurePage })));
const FeeHubPage = lazy(() => import('../features/admin/fees/FeeHubPage').then((module) => ({ default: module.FeeHubPage })));
const PayoutRatesPage = lazy(() => import('../features/admin/payouts/PayoutRatesPage').then((module) => ({ default: module.PayoutRatesPage })));
const PayoutsPage = lazy(() => import('../features/admin/payouts/PayoutsPage').then((module) => ({ default: module.PayoutsPage })));
const NotificationsPage = lazy(() => import('../features/admin/notifications/NotificationsPage').then((module) => ({ default: module.NotificationsPage })));
const AcademicYearsPage = lazy(() => import('../features/admin/academics/AcademicYearsPage').then((module) => ({ default: module.AcademicYearsPage })));
const CoursesPage = lazy(() => import('../features/admin/academics/CoursesPage').then((module) => ({ default: module.CoursesPage })));
const ChartOfAccountsPage = lazy(() => import('../features/admin/accounting/ChartOfAccountsPage').then((module) => ({ default: module.ChartOfAccountsPage })));
const IncomeExpensePage = lazy(() => import('../features/admin/accounting/IncomeExpensePage').then((module) => ({ default: module.IncomeExpensePage })));
const VouchersPage = lazy(() => import('../features/admin/accounting/VouchersPage').then((module) => ({ default: module.VouchersPage })));
const FrontDeskDashboardPage = lazy(() => import('../features/admin/front-office/FrontDeskDashboardPage').then((module) => ({ default: module.FrontDeskDashboardPage })));
const ComingSoonPage = lazy(() => import('../features/admin/ComingSoonPage').then((module) => ({ default: module.ComingSoonPage })));
const AppointmentsPage = lazy(() => import('../features/admin/front-office/AppointmentsPage').then((module) => ({ default: module.AppointmentsPage })));
const LostFoundPage = lazy(() => import('../features/admin/front-office/LostFoundPage').then((module) => ({ default: module.LostFoundPage })));
const FrontDeskReportsPage = lazy(() => import('../features/admin/front-office/FrontDeskReportsPage').then((module) => ({ default: module.FrontDeskReportsPage })));
const AdminLiveClassesPage = lazy(() => import('../features/admin/lms/LiveClassesPage').then((module) => ({ default: module.AdminLiveClassesPage })));
const VideoLecturesPage = lazy(() => import('../features/admin/lms/VideoLecturesPage').then((module) => ({ default: module.VideoLecturesPage })));
const AdminAssignmentsPage = lazy(() => import('../features/admin/lms/AssignmentsPage').then((module) => ({ default: module.AdminAssignmentsPage })));
const AdminQuizzesPage = lazy(() => import('../features/admin/lms/QuizzesPage').then((module) => ({ default: module.AdminQuizzesPage })));
const LmsReportsPage = lazy(() => import('../features/admin/lms/ReportsPage').then((module) => ({ default: module.LmsReportsPage })));
const LibraryDashboardPage = lazy(() => import('../features/admin/library/LibraryDashboardPage').then((module) => ({ default: module.LibraryDashboardPage })));
const BookItemsPage = lazy(() => import('../features/admin/library/BookItemsPage').then((module) => ({ default: module.BookItemsPage })));
const QuickScanPage = lazy(() => import('../features/admin/library/QuickScanPage').then((module) => ({ default: module.QuickScanPage })));
const StockAuditPage = lazy(() => import('../features/admin/library/StockAuditPage').then((module) => ({ default: module.StockAuditPage })));
const LibraryReportsPage = lazy(() => import('../features/admin/library/LibraryReportsPage').then((module) => ({ default: module.LibraryReportsPage })));
const ExamDashboardPage = lazy(() => import('../features/admin/exams/ExamDashboardPage').then((module) => ({ default: module.ExamDashboardPage })));
const AdmitCardsPage = lazy(() => import('../features/admin/exams/AdmitCardsPage').then((module) => ({ default: module.AdmitCardsPage })));
const PrintReportsPage = lazy(() => import('../features/admin/exams/PrintReportsPage').then((module) => ({ default: module.PrintReportsPage })));
const NoticesPage = lazy(() => import('../features/admin/communication/NoticesPage').then((module) => ({ default: module.NoticesPage })));
const DiaryPage = lazy(() => import('../features/admin/communication/DiaryPage').then((module) => ({ default: module.DiaryPage })));
const MessagesPage = lazy(() => import('../features/admin/communication/MessagesPage').then((module) => ({ default: module.MessagesPage })));
const EventsPage = lazy(() => import('../features/admin/communication/EventsPage').then((module) => ({ default: module.EventsPage })));
const TodosPage = lazy(() => import('../features/admin/communication/TodosPage').then((module) => ({ default: module.TodosPage })));
const SendSmsPage = lazy(() => import('../features/admin/communication/SendSmsPage').then((module) => ({ default: module.SendSmsPage })));
const InventoryDashboardPage = lazy(() => import('../features/admin/inventory/InventoryDashboardPage').then((module) => ({ default: module.InventoryDashboardPage })));
const CatalogPage = lazy(() => import('../features/admin/inventory/CatalogPage').then((module) => ({ default: module.CatalogPage })));
const StockPage = lazy(() => import('../features/admin/inventory/StockPage').then((module) => ({ default: module.StockPage })));
const AssetsPage = lazy(() => import('../features/admin/inventory/AssetsPage').then((module) => ({ default: module.AssetsPage })));
const InventoryReportsPage = lazy(() => import('../features/admin/inventory/ReportsPage').then((module) => ({ default: module.InventoryReportsPage })));
const RequisitionsPage = lazy(() => import('../features/admin/inventory/RequisitionsPage').then((module) => ({ default: module.RequisitionsPage })));
const PayRunsPage = lazy(() => import('../features/admin/payroll/PayRunsPage').then((module) => ({ default: module.PayRunsPage })));
const AdvancesPage = lazy(() => import('../features/admin/payroll/AdvancesPage').then((module) => ({ default: module.AdvancesPage })));
const SaleTerminalPage = lazy(() => import('../features/admin/pos/SaleTerminalPage').then((module) => ({ default: module.SaleTerminalPage })));
const PosDashboardPage = lazy(() => import('../features/admin/pos/PosDashboardPage').then((module) => ({ default: module.PosDashboardPage })));
const PosReportsPage = lazy(() => import('../features/admin/pos/PosReportsPage').then((module) => ({ default: module.PosReportsPage })));
const AutomationPage = lazy(() => import('../features/admin/settings/AutomationPage').then((module) => ({ default: module.AutomationPage })));
const HalqasPage = lazy(() => import('../features/admin/hifz/HalqasPage').then((module) => ({ default: module.HalqasPage })));
const EnrolmentsPage = lazy(() => import('../features/admin/hifz/EnrolmentsPage').then((module) => ({ default: module.EnrolmentsPage })));
const PromotionPage = lazy(() => import('../features/admin/settings/PromotionPage').then((module) => ({ default: module.PromotionPage })));
const DonorsPage = lazy(() => import('../features/admin/hifz/DonorsPage').then((module) => ({ default: module.DonorsPage })));
const SponsorshipsPage = lazy(() => import('../features/admin/hifz/SponsorshipsPage').then((module) => ({ default: module.SponsorshipsPage })));
const DownloadCenterPage = lazy(() => import('../features/admin/downloads/DownloadCenterPage').then((module) => ({ default: module.DownloadCenterPage })));
const RecruitmentPage = lazy(() => import('../features/admin/hr/RecruitmentPage').then((module) => ({ default: module.RecruitmentPage })));
const HolidayCalendarPage = lazy(() => import('../features/admin/attendance/HolidayCalendarPage').then((module) => ({ default: module.HolidayCalendarPage })));
const PeopleDirectoryPage = lazy(() => import('../features/admin/people/PeopleDirectoryPage').then((module) => ({ default: module.PeopleDirectoryPage })));
const CurriculumPage = lazy(() => import('../features/admin/curriculum/CurriculumPage').then((module) => ({ default: module.CurriculumPage })));
const AttendanceSettingsPage = lazy(() => import('../features/admin/attendance/AttendanceSettingsPage').then((module) => ({ default: module.AttendanceSettingsPage })));
const AttendanceReportsPage = lazy(() => import('../features/admin/attendance/AttendanceReportsPage').then((module) => ({ default: module.AttendanceReportsPage })));
const DatesheetManagerPage = lazy(() => import('../features/admin/datesheet/DatesheetManagerPage').then((module) => ({ default: module.DatesheetManagerPage })));
const ParentsListPage = lazy(() => import('../features/admin/parents/ParentsListPage').then((module) => ({ default: module.ParentsListPage })));
const SendMessageToParentPage = lazy(() => import('../features/admin/parents/SendMessageToParentPage').then((module) => ({ default: module.SendMessageToParentPage })));
const ParentMessagesPage = lazy(() => import('../features/parent/messages/ParentMessagesPage').then((module) => ({ default: module.ParentMessagesPage })));
const ParentLiveClassesPage = lazy(() => import('../features/parent/live/ParentLiveClassesPage').then((module) => ({ default: module.ParentLiveClassesPage })));
const ParentVideosPage = lazy(() => import('../features/parent/videos/ParentVideosPage').then((module) => ({ default: module.ParentVideosPage })));
const ParentBooksPage = lazy(() => import('../features/parent/books/ParentBooksPage').then((module) => ({ default: module.ParentBooksPage })));
const ParentNoticesPage = lazy(() => import('../features/parent/notices/ParentNoticesPage').then((module) => ({ default: module.ParentNoticesPage })));
const ParentAssignmentsPage = lazy(() => import('../features/parent/assignments/ParentAssignmentsPage').then((module) => ({ default: module.ParentAssignmentsPage })));
const AdminVideosPage = lazy(() => import('../features/admin/lms/AdminVideosPage').then((module) => ({ default: module.AdminVideosPage })));
const AdminBooksPage = lazy(() => import('../features/admin/lms/AdminBooksPage').then((module) => ({ default: module.AdminBooksPage })));
const AdminSettingsPage = lazy(() => import('../features/admin/settings/AdminSettingsPage').then((module) => ({ default: module.AdminSettingsPage })));
const SchoolSettingsPage = lazy(() => import('../features/admin/settings/SchoolSettingsPage').then((module) => ({ default: module.SchoolSettingsPage })));
const EnquiriesPage = lazy(() => import('../features/admin/front-office/EnquiriesPage').then((module) => ({ default: module.EnquiriesPage })));
const VisitorsPage = lazy(() => import('../features/admin/front-office/VisitorsPage').then((module) => ({ default: module.VisitorsPage })));
const ComplaintsPage = lazy(() => import('../features/admin/front-office/ComplaintsPage').then((module) => ({ default: module.ComplaintsPage })));
const PostalPage = lazy(() => import('../features/admin/front-office/PostalPage').then((module) => ({ default: module.PostalPage })));
const GatePassesPage = lazy(() => import('../features/admin/front-office/GatePassesPage').then((module) => ({ default: module.GatePassesPage })));
const CallLogPage = lazy(() => import('../features/admin/front-office/CallLogPage').then((module) => ({ default: module.CallLogPage })));
const EmployeesPage = lazy(() => import('../features/admin/payroll/EmployeesPage').then((module) => ({ default: module.EmployeesPage })));
const DepartmentsPage = lazy(() => import('../features/admin/payroll/DepartmentsPage').then((module) => ({ default: module.DepartmentsPage })));
const SalaryStructuresPage = lazy(() => import('../features/admin/payroll/SalaryStructuresPage').then((module) => ({ default: module.SalaryStructuresPage })));
const LeaveRequestsPage = lazy(() => import('../features/admin/payroll/LeaveRequestsPage').then((module) => ({ default: module.LeaveRequestsPage })));
const LeaveTypesPage = lazy(() => import('../features/admin/payroll/LeaveTypesPage').then((module) => ({ default: module.LeaveTypesPage })));
const VehiclesPage = lazy(() => import('../features/admin/transport/VehiclesPage').then((module) => ({ default: module.VehiclesPage })));
const DriversPage = lazy(() => import('../features/admin/transport/DriversPage').then((module) => ({ default: module.DriversPage })));
const TransportRoutesPage = lazy(() => import('../features/admin/transport/RoutesPage').then((module) => ({ default: module.RoutesPage })));
const TransportAllocationsPage = lazy(() => import('../features/admin/transport/TransportAllocationsPage').then((module) => ({ default: module.TransportAllocationsPage })));
const TransportFeesPage = lazy(() => import('../features/admin/transport/TransportFeesPage').then((module) => ({ default: module.TransportFeesPage })));
const TransportReportsPage = lazy(() => import('../features/admin/transport/TransportReportsPage').then((module) => ({ default: module.TransportReportsPage })));
const HostelsPage = lazy(() => import('../features/admin/hostel/HostelsPage').then((module) => ({ default: module.HostelsPage })));
const HostelAllocationsPage = lazy(() => import('../features/admin/hostel/HostelAllocationsPage').then((module) => ({ default: module.HostelAllocationsPage })));
import {
  examsAdminRoutes,
  examsParentRoutes,
  examsStudentRoutes,
  examsTeacherRoutes,
} from "../features/examsModule";
import {
  libraryAdminRoutes,
  libraryParentRoutes,
  libraryStudentRoutes,
  libraryTeacherRoutes,
} from "../features/libraryModule";
const TeacherDashboard = lazy(() => import('../features/teacher/TeacherDashboard').then((module) => ({ default: module.TeacherDashboard })));
const MyClassesPage = lazy(() => import('../features/teacher/classes/MyClassesPage').then((module) => ({ default: module.MyClassesPage })));
const MyStudentsPage = lazy(() => import('../features/teacher/students/MyStudentsPage').then((module) => ({ default: module.MyStudentsPage })));
const TeacherTimetablePage = lazy(() => import('../features/teacher/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const MarkAttendancePage = lazy(() => import('../features/teacher/attendance/MarkAttendancePage').then((module) => ({ default: module.MarkAttendancePage })));
const MyAttendancePage = lazy(() => import('../features/teacher/attendance/MyAttendancePage').then((module) => ({ default: module.MyAttendancePage })));
const TeacherResourceLibraryPage = lazy(() => import('../features/teacher/resources/ResourceLibraryPage').then((module) => ({ default: module.ResourceLibraryPage })));
const TeacherAssignmentsPage = lazy(() => import('../features/teacher/assignments/AssignmentsPage').then((module) => ({ default: module.AssignmentsPage })));
const SubmissionsReviewPage = lazy(() => import('../features/teacher/assignments/SubmissionsReviewPage').then((module) => ({ default: module.SubmissionsReviewPage })));
const TeacherQuizzesPage = lazy(() => import('../features/teacher/quizzes/QuizzesPage').then((module) => ({ default: module.QuizzesPage })));
const QuizBuilderPage = lazy(() => import('../features/teacher/quizzes/QuizBuilderPage').then((module) => ({ default: module.QuizBuilderPage })));
const QuizResultsPage = lazy(() => import('../features/teacher/quizzes/QuizResultsPage').then((module) => ({ default: module.QuizResultsPage })));
const GradeAttemptPage = lazy(() => import('../features/teacher/quizzes/GradeAttemptPage').then((module) => ({ default: module.GradeAttemptPage })));
const TeacherGradebookPage = lazy(() => import('../features/teacher/gradebook/GradebookPage').then((module) => ({ default: module.GradebookPage })));
const LiveClassesPage = lazy(() => import('../features/teacher/live/LiveClassesPage').then((module) => ({ default: module.LiveClassesPage })));
const TeacherLiveClassesPage = lazy(() => import('../features/teacher/live/TeacherLiveClassesPage').then((module) => ({ default: module.TeacherLiveClassesPage })));
const TeacherVideosPage = lazy(() => import('../features/teacher/videos/TeacherVideosPage').then((module) => ({ default: module.TeacherVideosPage })));
const TeacherBooksPage = lazy(() => import('../features/teacher/books/TeacherBooksPage').then((module) => ({ default: module.TeacherBooksPage })));
const MyPayoutsPage = lazy(() => import('../features/teacher/payouts/MyPayoutsPage').then((module) => ({ default: module.MyPayoutsPage })));
const TeacherProfilePage = lazy(() => import('../features/teacher/TeacherProfilePage').then((module) => ({ default: module.TeacherProfilePage })));
const StudentDashboard = lazy(() => import('../features/student/StudentDashboard').then((module) => ({ default: module.StudentDashboard })));
const StudentTimetablePage = lazy(() => import('../features/student/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const ResourceCenterPage = lazy(() => import('../features/student/resources/ResourceCenterPage').then((module) => ({ default: module.ResourceCenterPage })));
const StudentAssignmentsPage = lazy(() => import('../features/student/assignments/AssignmentsPage').then((module) => ({ default: module.AssignmentsPage })));
const StudentQuizListPage = lazy(() => import('../features/student/quizzes/QuizListPage').then((module) => ({ default: module.QuizListPage })));
const TakeQuizPage = lazy(() => import('../features/student/quizzes/TakeQuizPage').then((module) => ({ default: module.TakeQuizPage })));
const StudentLiveClassesPage = lazy(() => import('../features/student/live/StudentLiveClassesPage').then((module) => ({ default: module.StudentLiveClassesPage })));
const StudentVideosPage = lazy(() => import('../features/student/videos/StudentVideosPage').then((module) => ({ default: module.StudentVideosPage })));
const StudentBooksPage = lazy(() => import('../features/student/books/StudentBooksPage').then((module) => ({ default: module.StudentBooksPage })));
const StudentAttendancePage = lazy(() => import('../features/student/attendance/StudentAttendancePage').then((module) => ({ default: module.StudentAttendancePage })));
const StudentProgressPage = lazy(() => import('../features/student/progress/StudentProgressPage').then((module) => ({ default: module.StudentProgressPage })));
const StudentNoticesPage = lazy(() => import('../features/student/notices/StudentNoticesPage').then((module) => ({ default: module.StudentNoticesPage })));
const StudentHomeworkPage = lazy(() => import('../features/student/homework/StudentHomeworkPage').then((module) => ({ default: module.StudentHomeworkPage })));
const StudentProfilePage = lazy(() => import('../features/student/profile/StudentProfilePage').then((module) => ({ default: module.StudentProfilePage })));
const StudentExamSchedulePage = lazy(() => import('../features/student/exams/StudentExamSchedulePage').then((module) => ({ default: module.StudentExamSchedulePage })));
const QuizHistoryPage = lazy(() => import('../features/student/quizzes/QuizHistoryPage').then((module) => ({ default: module.QuizHistoryPage })));
const MyFeesPage = lazy(() => import('../features/student/fees/MyFeesPage').then((module) => ({ default: module.MyFeesPage })));
const MyMarksPage = lazy(() => import('../features/student/marks/MyMarksPage').then((module) => ({ default: module.MyMarksPage })));
const AdminQuizBuilderPage = lazy(() => import('../features/admin/lms/AdminQuizBuilderPage').then((module) => ({ default: module.AdminQuizBuilderPage })));
const StudentAnalyticsPage = lazy(() => import('../features/admin/students/StudentAnalyticsPage').then((module) => ({ default: module.StudentAnalyticsPage })));
const ParentDashboard = lazy(() => import('../features/parent/ParentDashboard').then((module) => ({ default: module.ParentDashboard })));
const ParentTimetablePage = lazy(() => import('../features/parent/TimetablePage').then((module) => ({ default: module.TimetablePage })));
const ParentAttendanceSummaryPage = lazy(() => import('../features/parent/attendance/AttendanceSummaryPage').then((module) => ({ default: module.AttendanceSummaryPage })));
const ParentFeesPage = lazy(() => import('../features/parent/fees/ParentFeesPage').then((module) => ({ default: module.ParentFeesPage })));
const ParentGradebookPage = lazy(() => import('../features/parent/assignments/GradebookPage').then((module) => ({ default: module.GradebookPage })));
const SuperAdminDashboard = lazy(() => import('../features/superAdmin/SuperAdminDashboard').then((module) => ({ default: module.SuperAdminDashboard })));
const SchoolsPage = lazy(() => import('../features/superAdmin/SchoolsPage').then((module) => ({ default: module.SchoolsPage })));

function HomeRedirect() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading…</div>;
  if (!user) return <Navigate to="/register" replace />;
  return <Navigate to={`/${user.role}`} replace />;
}

export function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Routes>
      <Route path="/register" element={<OnboardingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      {/* Super Admin routes */}
      <Route
        path="/super_admin"
        element={
          <ProtectedRoute allowedRoles={["super_admin"]}>
            <SuperAdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/super_admin/schools"
        element={
          <ProtectedRoute allowedRoles={["super_admin"]}>
            <SchoolsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/classes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/classes/sections"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <SectionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/classes/subjects"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <SubjectsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/academic-years"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AcademicYearsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CoursesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/teachers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TeachersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/analytics"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentAnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/register"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <RegisterStudentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/import"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ImportStudentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/withdrawals"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <WithdrawalRegisterPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/documents"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentDocumentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/extra-coaching"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ExtraCoachingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/certificates"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentCertificatesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students/cards"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentCardsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/families"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <FamiliesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StaffPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/schedule"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminTimetablePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AttendanceAnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance/teachers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TeacherAttendancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance/staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StaffAttendancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <FeeHubPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/invoices"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <InvoicesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/subscriptions"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StudentSubscriptionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/payments/all"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PaymentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/payments/pending"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PendingPaymentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/payments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PaymentVerificationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/receipts"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ReceiptsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fees/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <FeeReportsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/admin/fees/collect" element={<ProtectedRoute allowedRoles={["admin"]}><CollectFeePage /></ProtectedRoute>} />
      <Route path="/admin/fees/collect-family" element={<ProtectedRoute allowedRoles={["admin"]}><CollectFamilyFeePage /></ProtectedRoute>} />
      <Route path="/admin/fees/challan" element={<ProtectedRoute allowedRoles={["admin"]}><ViewChallanPage /></ProtectedRoute>} />
      <Route path="/admin/fees/security" element={<ProtectedRoute allowedRoles={["admin"]}><SecurityFeePage /></ProtectedRoute>} />
      <Route path="/admin/fees/heads" element={<ProtectedRoute allowedRoles={["admin"]}><FeeHeadsPage /></ProtectedRoute>} />
      <Route path="/admin/fees/structure" element={<ProtectedRoute allowedRoles={["admin"]}><FeeStructurePage /></ProtectedRoute>} />
      <Route path="/admin/fees/slips" element={<ProtectedRoute allowedRoles={["admin"]}><SlipsPage /></ProtectedRoute>} />
      <Route path="/admin/fees/collection-reports" element={<ProtectedRoute allowedRoles={["admin"]}><FeeCollectionReportsPage /></ProtectedRoute>} />
      <Route path="/admin/fees/analytics" element={<ProtectedRoute allowedRoles={["admin"]}><FeeAnalyticsPage /></ProtectedRoute>} />
      <Route path="/admin/fees/create-challan" element={<ProtectedRoute allowedRoles={["admin"]}><CreateChallanPage /></ProtectedRoute>} />
      <Route path="/admin/fees/sms" element={<ProtectedRoute allowedRoles={["admin"]}><FeeSendSMSPage /></ProtectedRoute>} />
      <Route path="/admin/fees/settings" element={<ProtectedRoute allowedRoles={["admin"]}><FeeSettingPage /></ProtectedRoute>} />
      <Route
        path="/admin/payouts"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PayoutsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payouts/rates"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PayoutRatesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/accounting/accounts"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ChartOfAccountsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/accounting/income-expenses"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <IncomeExpensePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/accounting/vouchers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <VouchersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/soon/:slug"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ComingSoonPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/live-classes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLiveClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/lectures"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <VideoLecturesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/assignments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminAssignmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/quizzes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminQuizzesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/quizzes/new"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminQuizBuilderPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LmsReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/videos"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminVideosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/lms/books"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminBooksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminSettingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/library/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LibraryDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/library/items"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <BookItemsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/library/scan"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <QuickScanPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/library/stocktake"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <StockAuditPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/library/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LibraryReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <FrontDeskDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/enquiries"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <EnquiriesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/visitors"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <VisitorsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/complaints"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ComplaintsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/postal"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PostalPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/gate-passes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <GatePassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/calls"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CallLogPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/appointments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AppointmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/lost-found"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LostFoundPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/front-office/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <FrontDeskReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll/employees"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <EmployeesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll/departments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DepartmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll/salary-structures"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <SalaryStructuresPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll/leaves"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LeaveRequestsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll/leave-types"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <LeaveTypesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/vehicles"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <VehiclesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/drivers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DriversPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/routes"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TransportRoutesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/allocations"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TransportAllocationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/fees"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TransportFeesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transport/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <TransportReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/hostel"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <HostelsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/hostel/allocations"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <HostelAllocationsPage />
          </ProtectedRoute>
        }
      />
      {/* ── People Directory ── */}
      <Route
        path="/admin/people-directory"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <PeopleDirectoryPage />
          </ProtectedRoute>
        }
      />
      {/* ── Curriculum ── */}
      <Route
        path="/admin/curriculum"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CurriculumPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/curriculum/subjects"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <CurriculumPage />
          </ProtectedRoute>
        }
      />
      {/* ── Date Sheet standalone ── */}
      <Route
        path="/admin/datesheet"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DatesheetManagerPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/datesheet/view"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DatesheetManagerPage />
          </ProtectedRoute>
        }
      />
      {/* ── Attendance extras ── */}
      <Route
        path="/admin/attendance/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AttendanceReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance/settings"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AttendanceSettingsPage />
          </ProtectedRoute>
        }
      />
      {/* ── Admin Parents ── */}
      <Route
        path="/admin/parents"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ParentsListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/parents/message"
        element={
          <ProtectedRoute allowedRoles={["admin", "teacher"]}>
            <SendMessageToParentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/classes"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <MyClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/students"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <MyStudentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/timetable"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherTimetablePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/attendance"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <MarkAttendancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/my-attendance"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <MyAttendancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/resources"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherResourceLibraryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/assignments"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherAssignmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/assignments/:assignmentId/submissions"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <SubmissionsReviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/quizzes"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherQuizzesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/quizzes/new"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <QuizBuilderPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/quizzes/:quizId/results"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <QuizResultsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/quizzes/attempts/:attemptId/grade"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <GradeAttemptPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/gradebook"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherGradebookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/live-classes"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <LiveClassesPage />
          </ProtectedRoute>
        }
      />
      {/* ── Teacher new dedicated pages ── */}
      <Route
        path="/teacher/live"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherLiveClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/videos"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherVideosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/books"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherBooksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/payouts"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <MyPayoutsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/profile"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/parents/message"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <SendMessageToParentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/timetable"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentTimetablePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/resources"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ResourceCenterPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/assignments"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentAssignmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/quizzes"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentQuizListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/quizzes/:quizId/take"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <TakeQuizPage />
          </ProtectedRoute>
        }
      />
      {/* ── Student new pages ── */}
      <Route
        path="/student/notices"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentNoticesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/homework"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentHomeworkPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/live-classes"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentLiveClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/videos"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentVideosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/books"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentBooksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/attendance"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentAttendancePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/progress"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentProgressPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/quiz-history"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <QuizHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/exams"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentExamSchedulePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/fees"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <MyFeesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/marks"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <MyMarksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/timetable"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentTimetablePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/attendance"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentAttendanceSummaryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/fees"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentFeesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/gradebook"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentGradebookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/messages"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentMessagesPage />
          </ProtectedRoute>
        }
      />
      {/* ── Parent new pages ── */}
      <Route
        path="/parent/notices"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentNoticesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/assignments"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentAssignmentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/live-classes"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentLiveClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/videos"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentVideosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/books"
        element={
          <ProtectedRoute allowedRoles={["parent"]}>
            <ParentBooksPage />
          </ProtectedRoute>
        }
      />
      {examsAdminRoutes.map((route) => <Route key={route.path} {...route} />)}
      <Route path="/admin/exams/dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><ExamDashboardPage /></ProtectedRoute>} />
      <Route path="/admin/exams/admit-cards" element={<ProtectedRoute allowedRoles={["admin"]}><AdmitCardsPage /></ProtectedRoute>} />
      <Route path="/admin/exams/print" element={<ProtectedRoute allowedRoles={["admin"]}><PrintReportsPage /></ProtectedRoute>} />
      <Route path="/admin/communication/notices" element={<ProtectedRoute allowedRoles={["admin"]}><NoticesPage /></ProtectedRoute>} />
      <Route path="/admin/communication/diary" element={<ProtectedRoute allowedRoles={["admin"]}><DiaryPage /></ProtectedRoute>} />
      <Route path="/admin/communication/messages" element={<ProtectedRoute allowedRoles={["admin"]}><MessagesPage /></ProtectedRoute>} />
      <Route path="/admin/communication/events" element={<ProtectedRoute allowedRoles={["admin"]}><EventsPage /></ProtectedRoute>} />
      <Route path="/admin/communication/todos" element={<ProtectedRoute allowedRoles={["admin"]}><TodosPage /></ProtectedRoute>} />
      <Route path="/admin/communication/sms" element={<ProtectedRoute allowedRoles={["admin"]}><SendSmsPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><InventoryDashboardPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/catalog" element={<ProtectedRoute allowedRoles={["admin"]}><CatalogPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/stock" element={<ProtectedRoute allowedRoles={["admin"]}><StockPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/assets" element={<ProtectedRoute allowedRoles={["admin"]}><AssetsPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/reports" element={<ProtectedRoute allowedRoles={["admin"]}><InventoryReportsPage /></ProtectedRoute>} />
      <Route path="/admin/inventory/requisitions" element={<ProtectedRoute allowedRoles={["admin"]}><RequisitionsPage /></ProtectedRoute>} />
      <Route path="/admin/payroll/runs" element={<ProtectedRoute allowedRoles={["admin"]}><PayRunsPage /></ProtectedRoute>} />
      <Route path="/admin/payroll/advances" element={<ProtectedRoute allowedRoles={["admin"]}><AdvancesPage /></ProtectedRoute>} />
      <Route path="/admin/pos/dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><PosDashboardPage /></ProtectedRoute>} />
      <Route path="/admin/pos/sale" element={<ProtectedRoute allowedRoles={["admin"]}><SaleTerminalPage /></ProtectedRoute>} />
      <Route path="/admin/pos/reports" element={<ProtectedRoute allowedRoles={["admin"]}><PosReportsPage /></ProtectedRoute>} />
      <Route path="/admin/settings/automation" element={<ProtectedRoute allowedRoles={["admin"]}><AutomationPage /></ProtectedRoute>} />
      <Route path="/admin/settings/school" element={<ProtectedRoute allowedRoles={["admin"]}><SchoolSettingsPage /></ProtectedRoute>} />
      <Route path="/admin/hifz/halqas" element={<ProtectedRoute allowedRoles={["admin"]}><HalqasPage /></ProtectedRoute>} />
      <Route path="/admin/hifz/enrolments" element={<ProtectedRoute allowedRoles={["admin"]}><EnrolmentsPage /></ProtectedRoute>} />
      <Route path="/admin/settings/promotion" element={<ProtectedRoute allowedRoles={["admin"]}><PromotionPage /></ProtectedRoute>} />
      <Route path="/admin/hifz/donors" element={<ProtectedRoute allowedRoles={["admin"]}><DonorsPage /></ProtectedRoute>} />
      <Route path="/admin/hifz/sponsorships" element={<ProtectedRoute allowedRoles={["admin"]}><SponsorshipsPage /></ProtectedRoute>} />
      <Route path="/admin/downloads" element={<ProtectedRoute allowedRoles={["admin"]}><DownloadCenterPage /></ProtectedRoute>} />
      <Route path="/admin/hr/recruitment" element={<ProtectedRoute allowedRoles={["admin"]}><RecruitmentPage /></ProtectedRoute>} />
      <Route path="/admin/attendance/holidays" element={<ProtectedRoute allowedRoles={["admin"]}><HolidayCalendarPage /></ProtectedRoute>} />

      {examsTeacherRoutes.map((route) => <Route key={route.path} {...route} />)}
      {examsStudentRoutes.map((route) => <Route key={route.path} {...route} />)}
      {examsParentRoutes.map((route) => <Route key={route.path} {...route} />)}
      {libraryAdminRoutes.map((route) => <Route key={route.path} {...route} />)}
      {libraryTeacherRoutes.map((route) => <Route key={route.path} {...route} />)}
      {libraryStudentRoutes.map((route) => <Route key={route.path} {...route} />)}
      {libraryParentRoutes.map((route) => <Route key={route.path} {...route} />)}
      {/* ── Alias / redirect fixes for navbar paths ── */}
      {/* /admin/schedule/timetable → AdminTimetablePage */}
      <Route path="/admin/schedule/timetable" element={<ProtectedRoute allowedRoles={["admin"]}><AdminTimetablePage /></ProtectedRoute>} />
      {/* /admin/lms/quiz-results → AdminQuizzesPage */}
      <Route path="/admin/lms/quiz-results" element={<ProtectedRoute allowedRoles={["admin"]}><AdminQuizzesPage /></ProtectedRoute>} />
      {/* /admin/fees/plans → FeePlansPage */}
      <Route path="/admin/fees/plans" element={<ProtectedRoute allowedRoles={["admin"]}><FeePlansPage /></ProtectedRoute>} />
      {/* /admin/fees/pending → PendingPaymentsPage */}
      <Route path="/admin/fees/pending" element={<ProtectedRoute allowedRoles={["admin"]}><PendingPaymentsPage /></ProtectedRoute>} />
      {/* ── Account pages — accessible to every authenticated role ── */}
      <Route path="/account/profile" element={<ProtectedRoute allowedRoles={["super_admin", "admin", "teacher", "student", "parent"]}><ProfilePage /></ProtectedRoute>} />
      <Route path="/account/password" element={<ProtectedRoute allowedRoles={["super_admin", "admin", "teacher", "student", "parent"]}><ChangePasswordPage /></ProtectedRoute>} />

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
