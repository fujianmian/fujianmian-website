import { publicPagePaths, siteUrl } from "#shared/site";

export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  const pages = publicPagePaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages}
</urlset>`;
});
