
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    nitro({
      preset: "node-server",
    }),
  ],

  resolve: {
    tsconfigPaths: true,
  },

  server: {
    host: true,
    allowedHosts: [
      ".trycloudflare.com",
      ".lhr.life",
      ".pinggy.link",
      ".pinggy-free.link",
      ".pinggy.io",
    ],
  },
});
