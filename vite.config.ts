import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// GitHub Pages alt-path desteği:
// - Local dev: BASE_PATH boş → base "/"
// - GitHub Actions build: BASE_PATH=/arsam/ → base "/arsam/"
const baseFromEnv = process.env.BASE_PATH;
const base = baseFromEnv
  ? baseFromEnv.endsWith("/")
    ? baseFromEnv
    : `${baseFromEnv}/`
  : "/";

export default defineConfig({
  base,
  plugins: [reactRouter(), tsconfigPaths()],
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
  server: {
    port: 5173,
  },
  optimizeDeps: {
    include: ["@phosphor-icons/react/dist/ssr"],
  },
});
