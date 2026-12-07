import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const port = Number(env.PORT ?? 8080);
  const listen = { host: "0.0.0.0", port, strictPort: true };

  return { plugins: [react()], server: listen, preview: listen };
});
