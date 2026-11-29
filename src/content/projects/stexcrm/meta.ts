import type { IProjectMeta } from "~/types/project";

const meta: IProjectMeta = {
    slug: "stexcrm",
    featured: true,
    order: 3,
    shots: [
        { name: "01-web", alt: { es: "Página principal de StexCRM", en: "StexCRM home page" } },
        { name: "02-inicio", alt: { es: "Inicio del CRM con los números del día", en: "CRM home with today's numbers" } },
        { name: "03-embudo", alt: { es: "Embudo de ventas con los negocios por etapa", en: "Sales pipeline with deals by stage" } },
        { name: "04-contactos", alt: { es: "Lista de contactos y empresas", en: "Contacts and companies" } },
        { name: "05-tareas", alt: { es: "Tareas de seguimiento", en: "Follow-up tasks" } },
        { name: "06-ajustes", alt: { es: "Ajustes del negocio y de la cuenta", en: "Business and account settings" } },
        { name: "07-entrar", alt: { es: "Entrada con un código por correo", en: "Sign-in with an emailed code" } },
        { name: "08-registro", alt: { es: "Alta de la cuenta", en: "Account setup" } },
    ],
    date: "2026-11-28",
    updated: "2026-11-29",
    url: "https://stexcrm.com",
    tags: ["Next.js", "React", "TypeScript", "Material UI", "PostgreSQL", "Drizzle ORM"],
    locales: {
        es: {
            title: "StexCRM",
            summary: "CRM gratis y sencillo para pymes y emprendedores: clientes, embudo de ventas y tareas en un solo lugar.",
            description: "Guarda a tus clientes, sigue cada venta en un embudo y ten a la vista lo que toca hoy. Gratis en beta.",
            keywords: "crm gratis, crm para pymes, embudo de ventas, contactos, tareas, next.js, postgresql, stexcore",
        },
        en: {
            title: "StexCRM",
            summary: "A free, simple CRM for small businesses: customers, sales pipeline and tasks in one place.",
            description: "Keep your customers, follow every sale in a pipeline and see what is due today. Free in beta.",
            keywords: "free crm, small business crm, sales pipeline, contacts, tasks, next.js, postgresql, stexcore",
        },
    },
};

export default meta;
