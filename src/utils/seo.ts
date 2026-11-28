import { projects } from "~/content/projects/registry";
import { SITE_LANGS } from "~/config/site";
import { languageAlternates, localizedUrl } from "./lang-path";

/**
 * Escape text for XML
 * @param value - Raw text
 */
function xml(value: string): string {
    return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);
}

/**
 * Page listed in the sitemap
 */
interface SitemapPage {
    /** Path after the language */
    rest: string;
    /** How often it changes */
    changefreq: "weekly" | "monthly" | "yearly";
    /** Relative importance, 0 to 1 */
    priority: string;
    /** Last change, yyyy-mm-dd */
    lastmod?: string;
}

/**
 * Sitemap of every page in every language, each with its language versions
 */
export function buildSitemap(): string {
    const pages: SitemapPage[] = [
        { rest: "/", changefreq: "monthly", priority: "1.0" },
        { rest: "/projects/", changefreq: "monthly", priority: "0.9" },
        ...projects.map((project) => ({
            rest: `/projects/${project.slug}/`,
            changefreq: "monthly" as const,
            priority: project.featured ? "0.8" : "0.6",
            lastmod: project.date,
        })),
        { rest: "/contact/", changefreq: "yearly", priority: "0.5" },
    ];

    const urls = pages.flatMap((page) =>
        SITE_LANGS.map((lang) => {
            const links = languageAlternates(page.rest)
                .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${xml(alt.href)}"/>`)
                .join("\n");
            return [
                "  <url>",
                `    <loc>${xml(localizedUrl(lang, page.rest))}</loc>`,
                links,
                page.lastmod ? `    <lastmod>${page.lastmod}</lastmod>` : null,
                `    <changefreq>${page.changefreq}</changefreq>`,
                `    <priority>${page.priority}</priority>`,
                "  </url>",
            ]
                .filter(Boolean)
                .join("\n");
        }),
    );

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...urls,
        "</urlset>",
        "",
    ].join("\n");
}
