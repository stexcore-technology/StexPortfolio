import { component$, useStylesScoped$ } from "@builder.io/qwik";
import { type DocumentHead, Link, routeLoader$ } from "@builder.io/qwik-city";
import Header from "~/components/header/header";
import LangButton from "~/components/lang-button/lang-button";
import EcosystemMenu from "~/components/ecosystem-menu/ecosystem-menu";
import MainContent from "~/components/main-content/main-content";
import Navbar from "~/components/navbar/navbar";
import Project from "~/components/project/project";
import { getProjectContent, getProjectMeta } from "~/content/projects/registry";
import LangProvider from "~/providers/lang.provider";
import { renderMarkdown } from "~/utils/markdown";
import visitsService from "~/services/visits.service";
import langService from "~/services/lang.service";
import { ORG_NAME } from "~/config/contact";
import { PORTFOLIO_URL } from "~/config/site";
import type { ILangProject, ILangType } from "~/types/lang";
import { projectShots } from "~/utils/shots";

export const useProject = routeLoader$(async (event) => {
    const slug = event.params.project;
    const lang = event.params.lang as ILangType;
    const labels = langService.getLang(lang, "project");

    const meta = getProjectMeta(slug);
    if (!meta) {
        // A project taken out of the portfolio: a real 404, so Google drops the address
        event.status(404);
        return { found: false as const, lang, texts: labels.notFound };
    }

    const html = renderMarkdown(getProjectContent(slug, lang) ?? "");
    const visit = await visitsService.incrementVisit(slug);
    const locale = meta.locales[lang];

    return {
        found: true as const,
        html,
        views: visit.count_visit,
        title: locale.title,
        description: locale.description,
        url: meta.url,
        shots: projectShots(meta, lang),
        labels,
    };
});

/**
 * Page of a project that is no longer in the portfolio, with a way back to the list
 */
const ProjectNotFound = component$<{ lang: ILangType; texts: ILangProject["notFound"] }>(({ lang, texts }) => {
    useStylesScoped$(`
        :global(a.back) { display: inline-block; margin-top: 8px; padding: 12px 24px; border-radius: var(--radius); background-image: var(--brand-gradient); color: #FFFFFF; font-weight: 600; text-decoration: none; }
        :global(a.back):focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
    `);
    return (
        <LangProvider segments={[]}>
            <Navbar>
                <EcosystemMenu></EcosystemMenu>
                <LangButton></LangButton>
            </Navbar>
            <MainContent>
                <Header title={texts.title} description={texts.body}></Header>
                <Link href={`/${lang}/projects/`} class="back">
                    {texts.link}
                </Link>
            </MainContent>
        </LangProvider>
    );
});

export default component$(() => {
    const project = useProject();
    const data = project.value;

    if (!data.found) return <ProjectNotFound lang={data.lang} texts={data.texts}></ProjectNotFound>;

    return (
        <Project
            title={data.title}
            description={data.description}
            html={data.html}
            views={data.views}
            url={data.url}
            shots={data.shots}
            labels={data.labels}
        ></Project>
    );
});

/**
 * Head Page — built from the project metadata. The first screenshot is the
 * share image. Unknown projects are never indexed.
 */
export const head: DocumentHead = ({ params }) => {
    const meta = getProjectMeta(params.project);
    const lang = params.lang as ILangType;
    const siteName = lang === "es" ? "Portafolio Stexcore" : "Stexcore Portfolio";

    if (!meta) {
        return {
            title: `${langService.getLang(lang, "project").notFound.title} - ${siteName}`,
            meta: [{ name: "robots", content: "noindex" }],
        };
    }

    const locale = meta.locales[lang];
    const cover = projectShots(meta, lang)[0];

    return {
        title: `${locale.title} - ${siteName}`,
        meta: [
            { name: "description", content: locale.summary },
            { name: "author", content: ORG_NAME },
            { name: "keywords", content: locale.keywords },
            ...(cover
                ? [
                      { property: "og:image", content: `${PORTFOLIO_URL}${cover.large}` },
                      { property: "og:image:width", content: "1600" },
                      { property: "og:image:height", content: "900" },
                      { property: "og:image:alt", content: cover.alt },
                  ]
                : []),
        ],
    };
};
