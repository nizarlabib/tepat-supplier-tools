import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Social crawlers do not run scripts, so the home page's address tags are written into the HTML. */
function siteUrlTags(siteUrl: string): Plugin {
  return {
    name: "site-url-tags",
    transformIndexHtml(html) {
      if (!siteUrl) {
        return html;
      }
      return html
        .replaceAll('content="/og-image.jpg"', `content="${siteUrl}/og-image.jpg"`)
        .replace(
          "</head>",
          `    <meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />\n  </head>`,
        );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlTags(siteUrl)],
  };
});
