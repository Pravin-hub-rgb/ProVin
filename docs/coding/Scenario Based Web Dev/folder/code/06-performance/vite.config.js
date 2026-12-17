// A simple performance budget in Vite: warn when a chunk is bigger than 155 KB
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 155, // in KB (the default is 500)
  },
});
