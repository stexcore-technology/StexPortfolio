import type { ILangType } from "~/types/lang";

/**
 * Localized, human-readable strings for a project.
 */
export interface IProjectLocale {
    /** Title shown in the project card and the project page header. */
    title: string;
    /** Short one-line description shown in the project card grid. */
    summary: string;
    /** Longer subtitle shown under the title on the project page. */
    description: string;
    /** SEO keywords for the project page (comma separated). */
    keywords: string;
}

/**
 * One screenshot of a project. The files live in `public/projects/<slug>/`:
 * `<name>.webp` (1600 x 900, project page) and `<name>-sm.webp` (800 x 450, cards).
 */
export interface IProjectShot {
    /** File name without extension, e.g. "01-inicio". */
    name: string;
    /** What the screenshot shows (alt text), per language. */
    alt: Record<ILangType, string>;
}

/**
 * Metadata describing a single project. One per `src/content/projects/<slug>/meta.ts`.
 * Long-form content lives next to it as `es.md` / `en.md`, all with the same
 * sections, so every project page looks the same.
 */
export interface IProjectMeta {
    /** URL slug and visits key. Derived from the folder name when not set. */
    slug: string;
    /** Whether to highlight it among the first/principal projects. */
    featured: boolean;
    /** Manual ordering (lower comes first). */
    order: number;
    /** Screenshots in display order; the first one is the cover. */
    shots: IProjectShot[];
    /** Creation/publish date in ISO format (yyyy-mm-dd), shown on the card. */
    date: string;
    /** Last change of the project page (text or screenshots), yyyy-mm-dd; the sitemap's lastmod. */
    updated: string;
    /** Public live URL, when the project is deployed. */
    url?: string;
    /** Main technologies (SEO keywords and the stack section). */
    tags: string[];
    /** Localized strings keyed by language. */
    locales: Record<ILangType, IProjectLocale>;
}

/**
 * A project entry resolved by the registry: its metadata plus the raw
 * markdown content for each language.
 */
export interface IProjectEntry {
    meta: IProjectMeta;
    content: Record<ILangType, string>;
}
