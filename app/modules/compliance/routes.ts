import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("privacy", "modules/compliance/routes/privacy.tsx"),
  route("terms", "modules/compliance/routes/terms.tsx"),
  route("aydinlatma", "modules/compliance/routes/aydinlatma.tsx"),
  route("iz-sil", "modules/compliance/routes/iz-sil.tsx"),
  route("sss", "modules/compliance/routes/sss.tsx"),
] satisfies RouteConfig;
