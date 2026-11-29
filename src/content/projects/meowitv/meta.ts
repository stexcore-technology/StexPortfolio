import type { IProjectMeta } from "~/types/project";

const meta: IProjectMeta = {
    slug: "meowitv",
    featured: true,
    order: 4,
    shots: [
        { name: "01-inicio", alt: { es: "Inicio de MeowiTV con canales en vivo", en: "MeowiTV home with live channels" } },
        { name: "02-reproductor", alt: { es: "Reproductor con la lista de canales", en: "Player with the channel strip" } },
        { name: "03-bienvenida", alt: { es: "Bienvenida de MeowiTV", en: "MeowiTV welcome screen" } },
        { name: "04-entrar", alt: { es: "Inicio de sesión de MeowiTV", en: "MeowiTV sign-in" } },
    ],
    date: "2026-11-15",
    updated: "2026-11-29",
    url: "https://meowi.tv",
    tags: ["React", "Vite", "TypeScript", "Material UI", "Express", "PostgreSQL"],
    locales: {
        es: {
            title: "MeowiTV",
            summary: "Televisión en vivo, gratis y sin complicaciones, en la computadora, el teléfono y la tele.",
            description: "Aplicación web para ver canales en vivo, con control remoto en la tele, cuentas y filas ordenadas según lo que más ves.",
            keywords: "meowitv, tv en vivo, televisión gratis, android tv, smart tv, react, stexcore",
        },
        en: {
            title: "MeowiTV",
            summary: "Free live TV with no hassle, on your computer, phone and TV.",
            description: "Web app to watch live channels, with remote control on the TV, accounts and rows ordered by what you watch most.",
            keywords: "meowitv, live tv, free tv, android tv, smart tv, react, stexcore",
        },
    },
};

export default meta;
