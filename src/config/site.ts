import type { ILangType } from "~/types/lang";

/**
 * Public address of the portfolio (no trailing slash)
 */
export const PORTFOLIO_URL = "https://portfolio.stexcore.net";

/**
 * Languages of the site, in sitemap order
 */
export const SITE_LANGS: ILangType[] = ["es", "en"];

/**
 * Language for visitors whose language we do not have (hreflang x-default)
 */
export const DEFAULT_LANG: ILangType = "es";

/**
 * Share image per language for pages without their own (in public/, 1200 x 630)
 */
export const DEFAULT_SHARE_IMAGE: Record<ILangType, string> = { es: "/og-image.png", en: "/og-image-en.png" };

/**
 * Files served at the site root that skip the language redirect
 */
export const ROOT_ENDPOINTS = ["/sitemap.xml"];
