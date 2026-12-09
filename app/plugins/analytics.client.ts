import { inject } from "@vercel/analytics";

export default defineNuxtPlugin(() => {
  if (import.meta.dev) return;

  inject(
    {
      framework: "nuxt",
      basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH,
    },
    import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
  );
});
