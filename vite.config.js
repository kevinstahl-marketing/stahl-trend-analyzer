import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig(({ mode }) => {
  const isTicker = mode === "ticker";

  return {
    plugins: [react()],

    define: {
      "process.env.NODE_ENV": JSON.stringify("production"),
      "process.env": {},
      process: {
        env: {
          NODE_ENV: "production",
        },
      },
    },

    build: {
      outDir: "dist",

      // Main build clears dist. Ticker build adds to it.
      emptyOutDir: !isTicker,

      cssCodeSplit: false,

      lib: {
        entry: resolve(
          __dirname,
          isTicker
            ? "src/embeds/trend-ticker/main.jsx"
            : "src/embeds/trends/main.jsx"
        ),

        name: isTicker ? "StahlTrendTicker" : "StahlTrends",

        formats: ["iife"],

        fileName: () =>
          isTicker
            ? "embed/trend-ticker.js"
            : "embed/trends.js",
      },

      rolldownOptions: {
        output: {
          assetFileNames: isTicker
            ? "embed/trend-ticker.css"
            : "embed/style.css",
        },
      },
    },
  };
});