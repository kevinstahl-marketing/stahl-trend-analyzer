import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],

  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,

    rollupOptions: {
      input: {
        trends: resolve(__dirname, "src/embeds/trends/main.jsx"),
      },

      output: {
        entryFileNames: "embed/[name].js",
        chunkFileNames: "embed/[name]-[hash].js",
        assetFileNames: "embed/[name][extname]",
      },
    },
  },
});