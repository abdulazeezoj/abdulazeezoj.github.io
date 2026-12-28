import { getPosts, getOrderedProjects } from "~/lib/content.server";
import { absoluteUrl } from "~/lib/seo";

export function loader() {
  const entries: { path: string; lastmod?: string }[] = [
    { path: "/" },
    { path: "/services" },
    { path: "/about" },
    { path: "/projects" },
    { path: "/blog" },
    ...getOrderedProjects().map((p) => ({ path: `/projects/${p.slug}` })),
    ...getPosts().map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) => `  <url><loc>${absoluteUrl(e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}</url>`)
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
