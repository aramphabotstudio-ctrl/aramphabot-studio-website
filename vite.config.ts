import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  build: isSsrBuild ? {
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: "prerender.mjs" } },
  } : {},
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
