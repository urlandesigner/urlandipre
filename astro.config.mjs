import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://urlandipre.com.br",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "preserve" },
  compressHTML: true,
  prefetch: { defaultStrategy: "hover", prefetchAll: true },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } },
      serialize: (item) => ({ ...item, url: item.url.replace(/\/en$/, "/en/") }),
      filter: (page) => !page.includes("404") && !page.includes("/compropay-redesign"),
    }),
  ],
});
