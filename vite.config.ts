import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    // vendor libraries in their own cacheable chunks
    rollupOptions: { output: { manualChunks: { gsap: ["gsap"], motion: ["motion"], react: ["react", "react-dom", "react-router-dom"] } } },
  },
});
