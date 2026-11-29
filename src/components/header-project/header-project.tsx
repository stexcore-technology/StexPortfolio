import { component$, useStylesScoped$ } from "@builder.io/qwik";
import { GlobeIcon } from "~/icons/icons";
import type { IShotView } from "~/utils/shots";
import Carousel from "../carousel/carousel";
import styles from "./header-project.css?inline";

interface IHeaderProjectProps {
    title: string;
    description: string;
    /** Screenshots shown one after another, full width */
    shots: IShotView[];
    /** Live site URL for the visit button */
    url?: string;
    /** Translated texts: visit button and carousel controls */
    labels: { visit: string; prev: string; next: string; shot: string };
}

/**
 * Project hero: the screenshots pass one by one under the top bar, with a
 * dark shade above (so the bar stays readable) and another below that
 * blends into the page and carries the title, description and visit button.
 */
export default component$<IHeaderProjectProps>((props) => {
    useStylesScoped$(styles);

    return (
        <section class="project-hero">
            <div class="media">
                <Carousel
                    variant="hero"
                    autoplay
                    shots={props.shots}
                    label={props.title}
                    prevLabel={props.labels.prev}
                    nextLabel={props.labels.next}
                    shotLabel={props.labels.shot}
                ></Carousel>
                <div class="shade-top" aria-hidden="true"></div>
                <div class="shade-bottom" aria-hidden="true"></div>
            </div>
            <div class="intro">
                <h1>{props.title}</h1>
                <p>{props.description}</p>
                {props.url && (
                    <a class="visit-btn" href={props.url} target="_blank" rel="noopener noreferrer">
                        <GlobeIcon size="md"></GlobeIcon>
                        {props.labels.visit}
                    </a>
                )}
            </div>
        </section>
    );
});
