/**
 * WHAT IS THIS FILE?
 *
 * SSR entry point, in all cases the application is rendered outside the browser, this
 * entry point will be the common one.
 *
 * - Server (express, cloudflare...)
 * - npm run start
 * - npm run preview
 * - npm run build
 *
 */
import {
  renderToStream,
  type RenderToStreamOptions,
} from "@builder.io/qwik/server";
import { manifest } from "@qwik-client-manifest";
import Root from "./root";
import { DEFAULT_LANG } from "./config/site";
import { splitLangPath } from "./utils/lang-path";

/**
 * Language of the requested page for <html lang>, read from its address
 * @param opts - Render options (Qwik City passes the URL in serverData)
 */
function pageLang(opts: RenderToStreamOptions): string {
  const url = opts.serverData?.url;
  if (typeof url !== "string") return DEFAULT_LANG;
  try {
    return splitLangPath(new URL(url).pathname).lang ?? DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/**
 * Server render of every page
 * @param opts - Render options
 */
export default function (opts: RenderToStreamOptions) {
  return renderToStream(<Root />, {
    manifest,
    ...opts,
    // Use container attributes to set attributes on the html tag.
    containerAttributes: {
      lang: pageLang(opts),
      ...opts.containerAttributes,
    },
    serverData: {
      ...opts.serverData,
    },
  });
}
