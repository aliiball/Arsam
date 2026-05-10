import type { Config } from "@react-router/dev/config";

// GitHub Pages alt-path desteği:
// - Local dev: BASE_PATH boş → basename "/"
// - GitHub Actions build: BASE_PATH=/Arsam/ → basename "/Arsam"
const baseFromEnv = process.env.BASE_PATH;
const basename =
  !baseFromEnv || baseFromEnv === "/"
    ? "/"
    : baseFromEnv.replace(/\/$/, "");

export default {
  ssr: false,
  prerender: false,
  basename,
} satisfies Config;
