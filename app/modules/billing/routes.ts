import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("premium", "modules/billing/routes/premium.tsx"),
  route("odeme", "modules/billing/routes/odeme.tsx"),
  route("odeme/basarili", "modules/billing/routes/odeme.basarili.tsx"),
  route("odeme/basarisiz", "modules/billing/routes/odeme.basarisiz.tsx"),
  route("uye/odemeler", "modules/billing/routes/uye.odemeler.tsx"),
  route(
    "uye/odemeler/:id/fatura",
    "modules/billing/routes/uye.odemeler.$id.fatura.tsx",
  ),
  route("uye/islemler", "modules/billing/routes/uye.islemler.tsx"),
  route("uye/islemler/:id", "modules/billing/routes/uye.islemler.$id.tsx"),
] satisfies RouteConfig;
