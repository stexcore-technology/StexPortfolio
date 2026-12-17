import { component$, useStylesScoped$ } from "@builder.io/qwik";
import styles from "./floating-logos.css?inline";

/**
 * Logos of the projects on show, in the order they float
 */
const LOGOS = ["stexcore", "stex", "stexcrm", "meowitv"] as const;

/**
 * Sparkles between the logos
 */
const SPARKLES = ["s1", "s2", "s3", "s4", "s5"] as const;

/**
 * Small white logos of our projects and a few sparkles floating around the
 * home title on the pink band. Purely decorative: no clicks, hidden from
 * screen readers, still for people who ask for reduced motion.
 * @param props.class - Extra class, such as the late fade-in of the home
 */
export default component$<{ class?: string }>((props) => {
    useStylesScoped$(styles);

    return (
        <div class={["floating", props.class]} aria-hidden="true">
            {LOGOS.map((logo) => (
                <span key={logo} class={["item", logo]}></span>
            ))}
            {SPARKLES.map((spot) => (
                <span key={spot} class={["item", "sparkle", spot]}></span>
            ))}
        </div>
    );
});
