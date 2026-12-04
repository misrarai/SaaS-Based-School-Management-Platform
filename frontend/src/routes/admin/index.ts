import { adminDashboardRoutes } from "./dashboard";
import { adminAcademicsRoutes } from "./academics";
import { adminPeopleRoutes } from "./people";
import { adminAttendanceRoutes } from "./attendance";
import { adminFeesRoutes } from "./fees";
import { adminFinanceRoutes } from "./finance";
import { adminLmsRoutes } from "./lms";
import { adminSettingsRoutes } from "./settings";
import { adminLibraryRoutes } from "./library";
import { adminCommunicationRoutes } from "./communication";
import { adminHrRoutes } from "./hr";
import { adminTransportHostelRoutes } from "./transportHostel";
import { adminExamsRoutes } from "./exams";
import { adminInventoryRoutes } from "./inventory";
import { adminHifzRoutes } from "./hifz";

import type { AppRoute } from "../guard";

/** All admin portal routes, grouped by module (one file per module in this folder). */
export const adminRoutes: AppRoute[] = [
  ...adminDashboardRoutes,
  ...adminAcademicsRoutes,
  ...adminPeopleRoutes,
  ...adminAttendanceRoutes,
  ...adminFeesRoutes,
  ...adminFinanceRoutes,
  ...adminLmsRoutes,
  ...adminSettingsRoutes,
  ...adminLibraryRoutes,
  ...adminCommunicationRoutes,
  ...adminHrRoutes,
  ...adminTransportHostelRoutes,
  ...adminExamsRoutes,
  ...adminInventoryRoutes,
  ...adminHifzRoutes,
];
