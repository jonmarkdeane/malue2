// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://jonmarkdeane.github.io",
  base: "/malue2/",
  output: "static",

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Outfit",
      cssVariable: "--font-outfit",
      weights: ["100 900"], // variable font: every weight in one file
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],

  integrations: [mdx()],
});