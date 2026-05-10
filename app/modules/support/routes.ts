import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("destek", "modules/support/routes/destek.tsx"),
  route(
    "uye/destek/biletler",
    "modules/support/routes/uye.destek.biletler.tsx",
  ),
  route(
    "uye/destek/biletler/:id",
    "modules/support/routes/uye.destek.biletler.$id.tsx",
  ),
  route("itiraz", "modules/support/routes/itiraz.tsx"),
  route(
    "uye/anlasmazliklar",
    "modules/support/routes/uye.anlasmazliklar.tsx",
  ),
] satisfies RouteConfig;
