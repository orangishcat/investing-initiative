// @ts-check
import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

import starlight from "@astrojs/starlight";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  integrations: [starlight({
    title: "blog",
    logo: {
      src: "./src/assets/logo_with_title.svg",
      alt: "Investing Initiative",
      replacesTitle: true,
    },
    customCss: ["./src/styles/blog.css"],
    components: {
      ThemeProvider: "./src/components/starlight/ThemeProvider.astro",
      ThemeSelect: "./src/components/starlight/ThemeSelect.astro",
    },
  }), mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});