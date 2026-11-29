import { $, component$, useStylesScoped$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { EyeIcon } from "~/icons/icons";
import { formatViews } from "~/utils/text.util";
import type { IShotView } from "~/utils/shots";
import Carousel from "../carousel/carousel";
import styles from "./card-project.css?inline";

interface ICardProjectProps {
    /** Formatted date */
    date?: string;
    /** Project page */
    href: string;
    title: string;
    details: string;
    views: number;
    /** Screenshots, the first one is the cover */
    shots: IShotView[];
    /** Carousel labels, already translated */
    labels: { prev: string; next: string; shot: string };
}

/**
 * Project card: its screenshots in a small carousel and the name, summary,
 * date and views below. The whole text area opens the project; the soft
 * magenta glow follows the mouse, as on the other cards.
 */
export default component$<ICardProjectProps>((props) => {
    useStylesScoped$(styles);

    // Glow position, set as CSS variables so nothing re-renders
    const moveGlow = $((ev: MouseEvent, card: HTMLElement) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--glow-x", `${ev.clientX - box.left}px`);
        card.style.setProperty("--glow-y", `${ev.clientY - box.top}px`);
    });

    return (
        <article class="card" onMouseMove$={moveGlow}>
            <div class="glow" aria-hidden="true"></div>
            <Carousel
                variant="card"
                shots={props.shots}
                label={props.title}
                href={props.href}
                prevLabel={props.labels.prev}
                nextLabel={props.labels.next}
                shotLabel={props.labels.shot}
            ></Carousel>
            <Link href={props.href} prefetch={false} class="body">
                <span class="meta">
                    {props.date}
                    <span class="visits">
                        <EyeIcon size="md"></EyeIcon> {formatViews(props.views)}
                    </span>
                </span>
                <h2>{props.title}</h2>
                <p>{props.details}</p>
            </Link>
        </article>
    );
});
