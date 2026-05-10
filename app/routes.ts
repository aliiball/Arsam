import { type RouteConfig, index, route } from "@react-router/dev/routes";

import analyticsRoutes from "./modules/analytics/routes";
import billingRoutes from "./modules/billing/routes";
import complianceRoutes from "./modules/compliance/routes";
import contentRoutes from "./modules/content/routes";
import identityRoutes from "./modules/identity/routes";
import listingsRoutes from "./modules/listings/routes";
import messagingRoutes from "./modules/messaging/routes";
import supportRoutes from "./modules/support/routes";

// Yeni modül eklendikçe buraya import + spread satırı eklenir.
// Catch-all (`*`) en sonda olmalı.

export default [
  index("routes/_index.tsx"),
  ...listingsRoutes,
  ...identityRoutes,
  ...complianceRoutes,
  ...billingRoutes,
  ...messagingRoutes,
  ...supportRoutes,
  ...contentRoutes,
  ...analyticsRoutes,
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
