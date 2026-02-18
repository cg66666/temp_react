/*
 * @Description: file content
 * @Author: cg
 * @Date: 2026-02-18 00:54:03
 * @LastEditors: cg
 * @LastEditTime: 2026-02-18 01:10:02
 */
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import * as path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
