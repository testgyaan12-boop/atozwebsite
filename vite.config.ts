import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function seoFiles(siteUrl: string): Plugin {
  const baseUrl = siteUrl.replace(/\/+$/, "");
  const lastModified = new Date().toISOString().slice(0, 10);

  const files: Record<string, { body: string; type: string }> = {
    "/robots.txt": {
      type: "text/plain; charset=utf-8",
      body: `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
    },
    "/sitemap.xml": {
      type: "application/xml; charset=utf-8",
      body: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${baseUrl}/</loc>\n    <lastmod>${lastModified}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
    },
  };

  return {
    name: "atoz-seo-files",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url ?? "").split("?")[0];
        const file = files[pathname];

        if (!file) {
          next();
          return;
        }

        res.statusCode = 200;
        res.setHeader("Content-Type", file.type);
        res.setHeader("Cache-Control", "no-cache");
        res.end(file.body);
      });
    },
    generateBundle() {
      for (const [path, file] of Object.entries(files)) {
        this.emitFile({
          type: "asset",
          fileName: path.slice(1),
          source: file.body,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const siteUrl = env.VITE_SITE_URL || "https://atoztechmantra.com";

  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
  };
});
