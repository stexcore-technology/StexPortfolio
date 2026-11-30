import type { ILang } from "~/types/lang";

const lang: ILang = {
    "home": {
        header: "stexcore",
        phrase: "Nuestro objetivo al desarrollar es no tener dependencias excesivas."
    },
    "contact": {
        contacts: {
            whatsapp: {
                label: "Whatsapp",
                tooltip: "Contáctanos por Whatsapp"
            },
            email: {
                label: "Correo",
                tooltip: "Contáctanos por correo electrónico"
            },
            github: {
                label: "GitHub",
                tooltip: "GitHub de Stexcore"
            }
        }
    },
    "projects": {
        header: {
            title: "Proyectos",
            description: "Productos que hicimos en Stexcore: webs, aplicaciones y herramientas con inteligencia artificial.",
        }
    },
    "navbar:home": {
        navbar: {
            back: {
                tooltip: "Regresar"
            },
            contact: {
                label: "Contacto",
                tooltip: "Contáctanos"
            },
            projects: {
                label: "Proyectos",
                tooltip: "Todos los proyectos"
            }
        }
    },
    "project": {
        navbar: {
            back: "Volver a los proyectos",
            views: "Visitas a esta página",
            visit: "Visitar el sitio",
            github: "GitHub de Stexcore",
            whatsapp: "Escríbenos por WhatsApp"
        },
        visit: "Visitar sitio",
        carousel: {
            prev: "Captura anterior",
            next: "Captura siguiente",
            shot: "Captura"
        },
        notFound: {
            title: "Este proyecto ya no está",
            body: "Lo retiramos del portafolio o la dirección cambió.",
            link: "Ver todos los proyectos"
        }
    },
    "head:home": {
        title: "Portafolio Stexcore",
        description: "Portafolio de Stexcore Technology impulsado por Qwik, que muestra nuestros productos y proyectos, destacando experiencia y creatividad en desarrollo.",
        author: "Stexcore Technology",
        keywords: "portafolio, desarrollos, proyectos, typescript, next.js, qwik, backend, api, saas, crm"
    },
    "head:contact": {
        title: "Contacto - Portafolio Stexcore",
        description: "Descubre las diversas formas de contactarnos: correo electrónico, WhatsApp y GitHub, diseñadas para facilitar la comunicación profesional de manera eficiente.",
        author: "Stexcore Technology",
        keywords: "portafolio, proyectos, contacto, whatsapp, correo, github"
    },
    "head:projects": {
        title: "Proyectos - Portafolio Stexcore",
        description: "Proyectos de Stexcore Technology: la web de Stexcore, el asistente Stex, StexCRM y MeowiTV, con capturas y cómo están hechos.",
        author: "Stexcore Technology",
        keywords: "portafolio, desarrollos, proyectos, typescript, next.js, qwik, backend, api, saas, crm"
    }
}

export default lang;
