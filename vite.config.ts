import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { SITE_URL } from "./src/lib/site";

/** Replace __SITE_URL__ in index.html with the deployment origin at build/dev time. */
function siteUrlMeta(): Plugin {
  return {
    name: "site-url-meta",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const origin = (process.env.SITE_URL ?? SITE_URL).replace(/\/$/, "");
        return html.replaceAll("__SITE_URL__", origin);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), siteUrlMeta()],
  server: {
    port: 5173,
    host: "127.0.0.1",
  },
  preview: {
    port: 4173,
    host: "127.0.0.1",
  },
});
