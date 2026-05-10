import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("uye/gelen-kutusu", "modules/messaging/routes/uye.gelen-kutusu.tsx"),
  route("uye/mesaj/:id", "modules/messaging/routes/uye.mesaj.$id.tsx"),
  route("uye/bildirimler", "modules/messaging/routes/uye.bildirimler.tsx"),
  route(
    "uye/bildirim-tercihleri",
    "modules/messaging/routes/uye.bildirim-tercihleri.tsx",
  ),
] satisfies RouteConfig;
