export interface ILangNavbar_Home {
    navbar: {
        back: {
            tooltip: string
        }
        projects: {
            label: string,
            tooltip: string
        },
        contact: {
            label: string,
            tooltip: string
        }
    }
}

export interface ILangHome {
    header: string,
    phrase: string
}

export interface ILangContact {
    contacts: {
        whatsapp: {
            label: string,
            tooltip: string
        },
        email: {
            label: string,
            tooltip: string
        },
        github: {
            label: string,
            tooltip: string
        }
    }
}

export interface ILangProjects {
    header: {
        title: string,
        description: string,
    }
}

/**
 * Texts of a project page and of the screenshot carousels
 */
export interface ILangProject {
    navbar: {
        /** Back to the projects list */
        back: string,
        /** Views counter */
        views: string,
        /** Live site */
        visit: string,
        /** Stexcore's GitHub account (the projects shown are private) */
        github: string,
        /** WhatsApp chat */
        whatsapp: string
    },
    /** Main button under the project title */
    visit: string,
    carousel: {
        /** Previous screenshot */
        prev: string,
        /** Next screenshot */
        next: string,
        /** "Screenshot", followed by its number */
        shot: string
    },
    /** Page of a project that is no longer in the portfolio */
    notFound: {
        title: string,
        body: string,
        link: string
    }
}

export interface IHeadPage {
    title: string,
    description: string,
    author: string,
    keywords: string
}

export interface ILang {
    "home": ILangHome,
    "projects": ILangProjects,
    "contact": ILangContact
    "navbar:home": ILangNavbar_Home,
    "project": ILangProject,
    "head:home": IHeadPage,
    "head:projects": IHeadPage,
    "head:contact": IHeadPage
}

export type ILangType = "es" | "en";
