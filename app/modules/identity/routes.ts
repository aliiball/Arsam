import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("giris", "modules/identity/routes/giris.tsx"),
  route("kaydol", "modules/identity/routes/kaydol.tsx"),
  route("sifre-sifirla", "modules/identity/routes/sifre-sifirla.tsx"),
  route("profil/:username", "modules/identity/routes/profil.$username.tsx"),
  route("uye/hesabim", "modules/identity/routes/uye.hesabim.tsx"),
  route("dogrula", "modules/identity/routes/dogrula.tsx"),
  route(
    "uye/dogrula/durum",
    "modules/identity/routes/uye.dogrula.durum.tsx",
  ),
] satisfies RouteConfig;
