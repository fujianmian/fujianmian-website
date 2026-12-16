import { publicPagePaths } from "./shared/site";
import { systemThemeQuery, themeFavicons, themeStorageKey } from "./shared/theme";

const imageDensities = [1, 2];
const imageWidths = [80, 160, 320, 340, 345, 388, 400, 432, 440, 560, 600, 656, 864];
// Vercel needs every responsive width, including high-density variants, in its allowlist.
const imageScreens = Object.fromEntries(
  imageWidths.flatMap((width) => imageDensities.map((density) => {
    const variantWidth = width * density;
    return [`image${variantWidth}`, variantWidth];
  })),
);

const initializeTheme = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme = saved === "light" || saved === "dark"
    ? saved
    : matchMedia(${JSON.stringify(systemThemeQuery)}).matches ? "dark" : "light";
})();`;

export default defineNuxtConfig({
  modules: ["@nuxt/scripts", "@nuxt/image"],
  image: {
    screens: imageScreens,
    densities: imageDensities,
    quality: 85,
    vercel: { formats: ["image/webp"] },
  },
  compatibilityDate: "2026-12-09",
  css: [
    "@fontsource-variable/dm-sans/wght.css",
    "@fontsource-variable/ibm-plex-sans/wght.css",
    "@fontsource/ibm-plex-mono/latin-500.css",
    "@fontsource/instrument-serif/latin-400.css",
    "@fontsource/instrument-serif/latin-400-italic.css",
    "~/assets/css/site.css",
    "~/assets/css/light.css",
  ],
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ key: "site-favicon", rel: "icon", type: "image/png", sizes: "64x64", href: themeFavicons.dark }],
      script: [{ id: "initialize-theme", innerHTML: initializeTheme, tagPriority: "critical" }],
    },
  },
  nitro: {
    prerender: {
      routes: [...publicPagePaths, "/sitemap.xml"],
    },
  },
  scripts: {
    registry: {
      clarity: {
        id: 'zqo0gqdq49',
        trigger: 'onNuxtReady',
        bundle: false,
      }
    }
  }
});
