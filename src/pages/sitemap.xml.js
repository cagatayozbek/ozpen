import { routes, SITE_URL } from "../site/routes.js";

// Yalnızca indekslenecek ve kendi kanonik adresi olan sayfalar.
export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .filter((r) => !r.noindex && !r.canonical)
    .map(
      (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${(r.priority ?? 0.8).toFixed(1)}</priority>
  </url>`
    )
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
}
