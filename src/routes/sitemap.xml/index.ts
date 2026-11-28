import type { RequestHandler } from "@builder.io/qwik-city";
import { buildSitemap } from "~/utils/seo";

/**
 * Sitemap for search engines: every page in Spanish and English, each with
 * its language versions (hreflang)
 */
export const onGet: RequestHandler = async ({ send, headers, cacheControl }) => {
    cacheControl({ public: true, maxAge: 60 * 60, staleWhileRevalidate: 60 * 60 * 24 });
    headers.set("Content-Type", "application/xml; charset=utf-8");
    send(200, buildSitemap());
};
