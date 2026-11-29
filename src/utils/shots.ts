import type { ILangType } from "~/types/lang";
import type { IProjectMeta } from "~/types/project";

/**
 * A screenshot ready to show: both file sizes and its alt text
 */
export interface IShotView {
    /** 1600 x 900, for the project page */
    large: string;
    /** 800 x 450, for the cards */
    small: string;
    /** What it shows */
    alt: string;
}

/**
 * Screenshots of a project in one language, with the paths of both sizes
 * @param project - Project metadata
 * @param lang - Language of the alt texts
 */
export function projectShots(project: IProjectMeta, lang: ILangType): IShotView[] {
    return project.shots.map((shot) => {
        const base = `/projects/${project.slug}/${shot.name}`;
        return { large: `${base}.webp`, small: `${base}-sm.webp`, alt: shot.alt[lang] };
    });
}
