import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("ilan", "modules/listings/routes/ilan._index.tsx"),
  route("ilan/:slug", "modules/listings/routes/ilan.$slug.tsx"),
  route("harita", "modules/listings/routes/harita.tsx"),
  route("uye/ilanlarim", "modules/listings/routes/uye.ilanlarim.tsx"),
  route("uye/ilan/yeni", "modules/listings/routes/uye.ilan.yeni.tsx"),
  route("uye/ilan/:id/duzenle", "modules/listings/routes/uye.ilan.$id.duzenle.tsx"),
  route("uye/favorilerim", "modules/listings/routes/uye.favorilerim.tsx"),
] satisfies RouteConfig;
