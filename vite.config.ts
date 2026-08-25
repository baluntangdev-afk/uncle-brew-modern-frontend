import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: rootDir,
  plugins: [react()],
  resolve: {
    // Fixes Windows junction/symlink path issues (C:\Users\... -> D:\repos\...)
    preserveSymlinks: true,
  },
  server: {
    port: 5174,
    strictPort: true,
    host: "127.0.0.1",
    fs: {
      allow: [rootDir, path.resolve(rootDir, "..")],
    },
  },
});
