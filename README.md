# Stexcore Portfolio

Portfolio of Stexcore Technology at `portfolio.stexcore.net`, in Spanish and English. Qwik with plain CSS, no UI library: brand colors as variables in `src/global.css` (the same as stexcore.net, from `StexcoreBrand/kit/colors.css`), Sora bundled in `public/fonts`, square corners. Light mode like stexcore.net, StexCRM and Stex: the home is a full-screen pink band (`data-surface="lava"`) with our project logos floating in white around the animated STEXCORE title; every other page is white. Visits per project are counted in SQLite (`.data/database.sqlite`) for internal stats only; the site does not show them.

## Pages

- `/:lang` home, `/:lang/projects` list, `/:lang/projects/:slug` project, `/:lang/contact` contact.
- Project page: the screenshots pass one by one at the top (every 5 s, pausing on hover or focus, never with reduced motion), the title and description below, then the project text.
- Project cards: the same screenshots in a small carousel (arrows, dots, swipe), without autoplay.
- `/sitemap.xml`: every page in both languages with `hreflang`, plus each project's screenshots for Google Images.

## Install

Requires Node.js 20+ (the Docker image uses 24).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Environment variables

| Variable | Use |
|---|---|
| `PORT` | Port of the Express server (default 3000) |

## Commands

```bash
npm run dev        # development server
npm run build      # client, server, type check and lint
npm run build.types
npm run lint
npm run serve      # serve the build (PORT, default 3000)
```

## Adding a project

Everything about a project lives in `src/content/projects/<slug>/`; no routes or components to touch.

1. `meta.ts`: slug, order, date, `updated` (last change of the page, used by the sitemap; set it whenever the text or screenshots change), live URL, tags, title, summary, description and keywords per language, and `shots`: the screenshots in display order (the first is the cover and the share image), each with its alt text per language.
2. `es.md` and `en.md`: the text, always with the same four sections so every project looks the same: `## Qué es`, `## Qué resuelve`, `## Qué hace`, `## Con qué está hecho` (English: What it is, What it solves, What it does, Built with). No emojis, no voseo, no countries.
3. Screenshots in `public/projects/<slug>/`: `<name>.webp` at 1600 x 900 for the project page and `<name>-sm.webp` at 800 x 450 for the cards (16:9, cropped from the top).

The project's GitHub link always goes to the account (`GITHUB_URL` in `src/config/contact.ts`): the projects shown are private.

## Structure

```
src/
  components/        UI pieces (carousel, card-project, header-project, project, navbar...)
  content/projects/  one folder per project (meta.ts, es.md, en.md) and registry.ts
  config/            site address and contact details
  lang/              interface texts (es, en)
  routes/            pages, sitemap.xml
  utils/             markdown, SEO, screenshot paths
public/projects/     screenshots per project
```
