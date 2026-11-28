import { nodeServerAdapter } from "@builder.io/qwik-city/adapters/node-server/vite";
import { extendConfig } from "@builder.io/qwik-city/vite";
import baseConfig from "../../vite.config";

export default extendConfig(baseConfig, () => {
  return {
    build: {
      ssr: true,
      rollupOptions: {
        input: ["src/entry.express.tsx", "@qwik-city-plan"],
      },
    },
    // No static pages and no generated sitemap: /sitemap.xml is a route (src/routes/sitemap.xml).
    plugins: [nodeServerAdapter({ name: "express", ssg: { include: [], sitemapOutFile: null } })],
  };
});
