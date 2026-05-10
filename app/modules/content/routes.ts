import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("blog", "modules/content/routes/blog._index.tsx"),
  route("blog/:slug", "modules/content/routes/blog.$slug.tsx"),
  route("kategori/:slug", "modules/content/routes/kategori.$slug.tsx"),
  route("rehber/:slug", "modules/content/routes/rehber.$slug.tsx"),
] satisfies RouteConfig;
