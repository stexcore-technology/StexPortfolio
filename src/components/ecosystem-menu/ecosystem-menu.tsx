import { $, component$, useOnDocument, useSignal, useStylesScoped$ } from "@builder.io/qwik";
import useLang from "~/hooks/useLang";
import { ExternalIcon, GridIcon } from "~/icons/icons";
import styles from "./ecosystem-menu.css?inline";

interface IService {
    /** Display name per language */
    name: { es: string; en: string };
    /** Short description per language */
    tag: { es: string; en: string };
    /** Public URL */
    url: string;
}

/** The other Stexcore sites (same list as StexAssistant's menu, without this portfolio). */
const services: IService[] = [
    { name: { es: "Página principal", en: "Main website" }, tag: { es: "Servicios y contacto", en: "Services and contact" }, url: "https://stexcore.net" },
    { name: { es: "StexCRM", en: "StexCRM" }, tag: { es: "CRM gratis", en: "Free CRM" }, url: "https://stexcrm.com" },
    { name: { es: "Stex", en: "Stex" }, tag: { es: "Asistente de IA", en: "AI assistant" }, url: "https://chat.stexcore.net" },
];

/**
 * Menu heading, the same in both languages
 */
const TITLE = "Stexcore Technology";

/**
 * Ecosystem switcher: a subtle app-bar button that reveals the other
 * Stexcore services, connecting the portfolio back to the ecosystem.
 */
export default component$(() => {
    useStylesScoped$(styles);

    const lang = useLang([]);
    const open = useSignal(false);
    const rootRef = useSignal<HTMLElement>();

    // Close when clicking outside the menu.
    useOnDocument("click", $((ev) => {
        const root = rootRef.value;
        if (open.value && root && ev.target instanceof Node && !root.contains(ev.target)) {
            open.value = false;
        }
    }));

    const lt = lang.value.lang_type === "es" ? "es" : "en";

    return (
        <li class="ecosystem" ref={rootRef}>
            <button
                class="trigger"
                type="button"
                title={TITLE}
                aria-label={TITLE}
                aria-expanded={open.value}
                onClick$={() => (open.value = !open.value)}
            >
                <GridIcon></GridIcon>
            </button>

            <div class={["popup", { active: open.value }]} data-surface="light">
                <span class="popup-head">{TITLE}</span>
                {services.map((s) => (
                    <a key={s.url} class="item" href={s.url} target="_blank" rel="noopener noreferrer">
                        <span class="text">
                            <span class="name">{s.name[lt]}</span>
                            <span class="tag">{s.tag[lt]}</span>
                        </span>
                        <ExternalIcon size="md" class="external"></ExternalIcon>
                    </a>
                ))}
            </div>
        </li>
    );
});
