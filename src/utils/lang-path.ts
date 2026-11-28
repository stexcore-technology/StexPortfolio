import { DEFAULT_LANG, PORTFOLIO_URL, SITE_LANGS } from "~/config/site";
import type { ILangType } from "~/types/lang";

/**
 * A pathname split into its language and the rest, e.g. "/es/projects/" → { lang: "es", rest: "/projects/" }
 * @param pathname - URL pathname
 */
export function splitLangPath(pathname: string): { lang: ILangType | null; rest: string } {
    const match = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
    const lang = match && SITE_LANGS.includes(match[1] as ILangType) ? (match[1] as ILangType) : null;
    return lang ? { lang, rest: match?.[2] || "/" } : { lang: null, rest: pathname };
}

/**
 * Absolute address of a page in a language
 * @param lang - Language
 * @param rest - Path after the language, starting and ending with "/" (e.g. "/projects/")
 */
export function localizedUrl(lang: ILangType, rest: string): string {
    return `${PORTFOLIO_URL}/${lang}${rest}`;
}

/**
 * Language versions of a page for search engines (hreflang), x-default included
 * @param rest - Path after the language
 */
export function languageAlternates(rest: string): { hreflang: string; href: string }[] {
    return [
        ...SITE_LANGS.map((lang) => ({ hreflang: lang, href: localizedUrl(lang, rest) })),
        { hreflang: "x-default", href: localizedUrl(DEFAULT_LANG, rest) },
    ];
}
