import type { IProjectMeta } from "~/types/project";

// The folder keeps its old name so the address Google already knows stays the same
const meta: IProjectMeta = {
    slug: "stexassistant",
    featured: true,
    order: 2,
    shots: [
        { name: "01-bienvenida", alt: { es: "Pantalla de bienvenida de Stex", en: "Stex welcome screen" } },
        { name: "02-conversacion", alt: { es: "Conversación con Stex", en: "A conversation with Stex" } },
    ],
    date: "2026-06-03",
    updated: "2026-11-29",
    url: "https://chat.stexcore.net",
    tags: ["Next.js", "React", "TypeScript", "Material UI", "PostgreSQL", "DeepSeek"],
    locales: {
        es: {
            title: "Stex",
            summary: "El chat de inteligencia artificial de Stexcore: responde al momento y explica con claridad.",
            description: "Asistente de IA en chat.stexcore.net, con respuestas en tiempo real, código resaltado, dictado por voz y cuentas sin contraseña.",
            keywords: "stex, asistente de ia, chat, inteligencia artificial, deepseek, next.js, stexcore",
        },
        en: {
            title: "Stex",
            summary: "Stexcore's AI chat: it answers right away and explains things clearly.",
            description: "AI assistant at chat.stexcore.net, with real-time answers, highlighted code, voice dictation and passwordless accounts.",
            keywords: "stex, ai assistant, chat, artificial intelligence, deepseek, next.js, stexcore",
        },
    },
};

export default meta;
