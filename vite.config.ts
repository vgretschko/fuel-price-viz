import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `BASE_PATH` lets us deploy to GitHub Pages at /<repo>/ while keeping
// local dev (`npm run dev`) working at the root.
const base = process.env.VITE_BASE ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
  },
});
