import type { ILang, ILangType } from "~/types/lang";
import lang_en from "../lang/en";
import lang_es from "../lang/es";

export default new class LangService {

    constructor() { }

    /**
     * Get lang information
     * @param lang Lang
     * @returns Lang info
     */
    private getLangInfo(lang: ILangType): ILang {
        switch(lang) {
            case "en":
                return lang_en;

            case "es":
                return lang_es;

            default:
                throw new Error("Unknow lang '" + lang + "'");
        }
    }

    /**
     * 
     * @param lang_type Lang Type
     * @param segment Segment lang
     * @returns Segment Lang
     */
    public getLang<T extends keyof ILang>(lang_type: ILangType, segment: T): ILang[T] {
        // Get lang information
        const lang = this.getLangInfo(lang_type);
        
        // Get lang
        return lang[segment];
    }

    /**
     * First language of the visitor that the site has; Spanish (the main
     * version, x-default in the sitemap) when there is none, e.g. for Google
     * @param acceptLanguage - Accept-Language header
     */
    public getPreferredLanguage(acceptLanguage: string): ILangType {
        if (!acceptLanguage) return "es";
      
        // Dividir el encabezado en idiomas y prioridades
        const languages = acceptLanguage.split(",").map((lang) => {
          const [language, q] = lang.split(";q=");
          return { language: language.trim().split("-")[0]?.toLocaleLowerCase(), priority: parseFloat(q) || 1 };
        });
      
        // Ordenar por prioridad descendente
        languages.sort((a, b) => b.priority - a.priority);
      
        // Only languages the site has: anything else would redirect to a page that does not exist
        const supported = languages.find((lang) => lang.language === "es" || lang.language === "en");
        return (supported?.language as ILangType | undefined) ?? "es";
    }
    
}