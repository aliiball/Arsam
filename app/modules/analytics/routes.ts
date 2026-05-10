import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("uye/analitik", "modules/analytics/routes/uye.analitik.tsx"),
  route(
    "uye/kayitli-aramalar",
    "modules/analytics/routes/uye.kayitli-aramalar.tsx",
  ),
] satisfies RouteConfig;
