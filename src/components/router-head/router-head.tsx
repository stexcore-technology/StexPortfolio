import { component$ } from "@builder.io/qwik";
import { useDocumentHead, useLocation } from "@builder.io/qwik-city";
import { DEFAULT_LANG, DEFAULT_SHARE_IMAGE, PORTFOLIO_URL } from "~/config/site";
import { languageAlternates, splitLangPath } from "~/utils/lang-path";

/**
 * Site name in shared links, per language
 */
const SITE_NAME = { es: "Portafolio Stexcore", en: "Stexcore Portfolio" } as const;

/**
 * Open Graph locale per language
 */
const OG_LOCALE = { es: "es_LA", en: "en_US" } as const;

/**
 * The RouterHead component is placed inside of the document `<head>` element.
 * Besides each page's title and meta tags it adds what search engines and
 * social networks read: the canonical address (always the public domain,
 * never the internal host, without query strings), the language versions
 * (hreflang) and the shared-link data (Open Graph and Twitter).
 */
export const RouterHead = component$(() => {
  const head = useDocumentHead();
  const loc = useLocation();

  const { lang, rest } = splitLangPath(loc.url.pathname);
  const pageLang = lang ?? DEFAULT_LANG;
  const canonical = `${PORTFOLIO_URL}${loc.url.pathname}`;
  const description = head.meta.find((m) => m.name === "description")?.content ?? "";
  // A page may bring its own share image (projects use their cover).
  const ownImage = head.meta.some((m) => m.property === "og:image");
  const shareImage = `${PORTFOLIO_URL}${DEFAULT_SHARE_IMAGE[pageLang]}`;

  return (
    <>
      <title>{head.title}</title>

      <link rel="canonical" href={canonical} />
      {lang &&
        languageAlternates(rest).map((alt) => <link key={alt.hreflang} rel="alternate" hreflang={alt.hreflang} href={alt.href} />)}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <meta name="theme-color" content="#050816" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME[pageLang]} />
      <meta property="og:locale" content={OG_LOCALE[pageLang]} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={head.title} />
      {description && <meta property="og:description" content={description} />}
      {!ownImage && <meta property="og:image" content={shareImage} />}
      {!ownImage && <meta property="og:image:width" content="1200" />}
      {!ownImage && <meta property="og:image:height" content="630" />}
      <meta name="twitter:card" content="summary_large_image" />

      {head.meta.map((m) => (
        <meta key={m.key} {...m} />
      ))}

      {head.links.map((l) => (
        <link key={l.key} {...l} />
      ))}

      {head.styles.map((s) => (
        <style
          key={s.key}
          {...s.props}
          {...(s.props?.dangerouslySetInnerHTML
            ? {}
            : { dangerouslySetInnerHTML: s.style })}
        />
      ))}

      {head.scripts.map((s) => (
        <script
          key={s.key}
          {...s.props}
          {...(s.props?.dangerouslySetInnerHTML
            ? {}
            : { dangerouslySetInnerHTML: s.script })}
        />
      ))}
    </>
  );
});
