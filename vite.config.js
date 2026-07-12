import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],

  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    "process.env": {},
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: true,

    rolldownOptions: {
      input: {
        trends: resolve(__dirname, "src/embeds/trends/main.jsx"),
        "trend-ticker": resolve(
          __dirname,
          "src/embeds/trend-ticker/main.jsx"
        ),
      },

      output: {
        entryFileNames: "embed/[name].js",
        chunkFileNames: "embed/chunks/[name]-[hash].js",
        assetFileNames: ({ names }) => {
          const filename = names?.[0] ?? "";

          if (filename.includes("trend-ticker")) {
            return "embed/trend-ticker.css";
          }

          if (filename.endsWith(".css")) {
            return "embed/style.css";
          }

          return "embed/[name][extname]";
        },
      },
    },
  },
});