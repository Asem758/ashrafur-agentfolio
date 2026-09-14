import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const staticPaths = ["/", "/about", "/projects", "/skills", "/blog", "/contact"];
        const urls = [
          ...staticPaths,
          ...projects.map((p) => `/projects/${p.slug}`),
          ...posts.map((p) => `/blog/${p.slug}`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${origin}${u}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
