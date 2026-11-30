import type { ILang } from "~/types/lang";

const lang: ILang = {
    "home": {
        header: "stexcore",
        phrase: "Our goal when developing is not to have excessive dependencies."
    },
    "contact": {
        contacts: {
            whatsapp: {
                label: "Whatsapp",
                tooltip: "Contact us on Whatsapp"
            },
            email: {
                label: "Email",
                tooltip: "Contact us by email"
            },
            github: {
                label: "GitHub",
                tooltip: "Stexcore on GitHub"
            }
        }
    },
    "projects": {
        header: {
            title: "Projects",
            description: "Products we built at Stexcore: websites, apps and tools with artificial intelligence.",
        }
    },
    "navbar:home": {
        navbar: {
            back: {
                tooltip: "Go back"
            },
            contact: {
                label: "Contact",
                tooltip: "Contact us"
            },
            projects: {
                label: "Projects",
                tooltip: "All projects"
            }
        }
    },
    "project": {
        navbar: {
            back: "Back to projects",
            views: "Views of this page",
            visit: "Visit the site",
            github: "Stexcore on GitHub",
            whatsapp: "Message us on WhatsApp"
        },
        visit: "Visit site",
        carousel: {
            prev: "Previous screenshot",
            next: "Next screenshot",
            shot: "Screenshot"
        },
        notFound: {
            title: "This project is no longer here",
            body: "We took it out of the portfolio or its address changed.",
            link: "See all projects"
        }
    },
    "head:home": {
        title: "Portfolio Stexcore",
        description: "Stexcore Technology portfolio, Qwik-powered, showcasing our products and projects, highlighting expertise and creativity in development.",
        author: "Stexcore Technology",
        keywords: "portfolio, developments, projects, typescript, next.js, qwik, backend, api, saas, crm"
    },
    "head:contact": {
        title: "Contact - Portfolio Stexcore",
        description: "Discover the various ways to reach us: email, WhatsApp, and GitHub, designed to make professional communication easy and efficient.",
        author: "Stexcore Technology",
        keywords: "portfolio, projects, contact, whatsapp, email, github"
    },
    "head:projects": {
        title: "Projects - Portfolio Stexcore",
        description: "Stexcore Technology projects: the Stexcore website, the Stex assistant, StexCRM and MeowiTV, with screenshots and how they are built.",
        author: "Stexcore Technology",
        keywords: "portfolio, developments, projects, typescript, next.js, qwik, backend, api, saas, crm"
    }
}

export default lang;
