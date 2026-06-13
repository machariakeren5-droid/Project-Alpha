import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The web app runs on 5173 and proxies any /api request to the
// Express server on 4000, so the browser only ever talks to one origin.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
