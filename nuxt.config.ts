// https://nuxt.com/docs/api/configuration/nuxt-config
import type { NuxtPage } from "nuxt/schema";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  alias: {
    "@": "./src",
    "@components": "./src/shared/components",
    "@css": fileURLToPath(new URL("./src/shared/css", import.meta.url)),
    images: fileURLToPath(new URL("./assets/images", import.meta.url)),
    style: fileURLToPath(new URL("./assets/style", import.meta.url)),
    data: fileURLToPath(new URL("./assets/data", import.meta.url)),
    obj: fileURLToPath(new URL("./assets/obj", import.meta.url)),
  },

  ssr: false,

  css: ["./src/main.scss"],

  dir: {
    pages: "./src/app/routes",
    layouts: "./src/app/layouts",
  },

  build: {},

  modules: [
    "@nuxt/fonts",
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/test-utils",
    "@nuxtjs/i18n",
    "nuxt-purgecss",
  ],

  hooks: {
    "pages:extend"(pages) {
      function setMiddleware(pages: NuxtPage[]) {
        for (const page of pages) {
          if (/* some condition */ true) {
            page.meta ||= {};
            page.meta.middleware = [];
          }
          if (page.children) {
            setMiddleware(page.children);
          }
        }
      }
      setMiddleware(pages);
    },
  },

  i18n: {
    strategy: "prefix_except_default",
    defaultLocale: "en",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
