import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: process.env.SITE_URL || "https://labdepublicidade.com.br",
  adapter: vercel(),
  integrations: [sitemap()],
});
