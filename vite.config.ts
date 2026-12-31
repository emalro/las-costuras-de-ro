import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    // src/server.ts envuelve el SSR para mostrar una página de error propia.
    tanstackStart({ server: { entry: "server" } }),
    // Nitro detecta Vercel, Netlify, etc. al compilar.
    nitro(),
    viteReact(),
  ],
});
