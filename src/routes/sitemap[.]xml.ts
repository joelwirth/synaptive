import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { cases } from "@/lib/cases";
import { posts } from "@/lib/posts";

const BASE_URL = "https://synaptive.studio";
const TODAY = new Date().toISOString().slice(0, 10);

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", lastmod: TODAY, changefreq: "weekly", priority: "1.0" },
          { path: "/projekte", lastmod: TODAY, changefreq: "weekly", priority: "0.9" },
          { path: "/ueber-uns", lastmod: TODAY, changefreq: "monthly", priority: "0.7" },
          { path: "/kontakt", lastmod: TODAY, changefreq: "monthly", priority: "0.7" },
          { path: "/blog", lastmod: TODAY, changefreq: "weekly", priority: "0.8" },
          ...posts.map((p) => ({
            path: p.href,
            lastmod: p.isoDate,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...cases.map((c) => ({
            path: `/projekte/${c.slug}`,
            lastmod: `${c.year}-01-01`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
