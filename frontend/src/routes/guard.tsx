import type { ReactNode } from "react";
import type { Role } from "../api/auth";
import { ProtectedRoute } from "../auth/ProtectedRoute";

/** One route entry. Every route file exports an array of these. */
export interface AppRoute {
  path: string;
  element: ReactNode;
}

/** Wraps a page so only the given roles can open it. */
export const guard = (roles: Role[], page: ReactNode) => (
  <ProtectedRoute allowedRoles={roles}>{page}</ProtectedRoute>
);
