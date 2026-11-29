import type { IProjectMeta } from "~/types/project";

const meta: IProjectMeta = {
    slug: "stexcore",
    featured: true,
    order: 1,
    shots: [{ name: "01-inicio", alt: { es: "Página principal de stexcore.net", en: "stexcore.net home page" } }],
    date: "2026-11-24",
    updated: "2026-11-29",
    url: "https://stexcore.net",
    tags: ["Next.js", "React", "TypeScript", "Material UI", "DeepSeek"],
    locales: {
        es: {
            title: "Stexcore",
            summary: "La web de Stexcore Technology: servicios, cómo trabajamos y un asistente que responde al momento.",
            description: "Página principal de Stexcore Technology, con una página por servicio, formulario de contacto y asistente de IA.",
            keywords: "stexcore, desarrollo de software, páginas web, aplicaciones, automatización, inteligencia artificial, next.js, material ui",
        },
        en: {
            title: "Stexcore",
            summary: "Stexcore Technology's website: services, how we work and an assistant that answers right away.",
            description: "Home of Stexcore Technology, with one page per service, a contact form and an AI assistant.",
            keywords: "stexcore, software development, websites, apps, automation, artificial intelligence, next.js, material ui",
        },
    },
};

export default meta;
