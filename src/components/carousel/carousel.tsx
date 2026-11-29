import { $, component$, type Signal, useSignal, useStylesScoped$, useVisibleTask$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { ChevronLeftIcon, ChevronRightIcon } from "~/icons/icons";
import type { IShotView } from "~/utils/shots";
import styles from "./carousel.css?inline";

/**
 * Time each screenshot stays on screen when the carousel plays by itself
 */
const AUTOPLAY_MS = 5000;

interface IAutoplayProps {
    /** Scrolling strip of the carousel */
    track: Signal<HTMLDivElement | undefined>;
    /** Screenshot on screen */
    index: Signal<number>;
    /** True while the pointer or the keyboard focus is on the carousel */
    paused: Signal<boolean>;
    /** Number of screenshots */
    count: number;
}

/**
 * Autoplay of the hero carousel. A separate component, so the cards (which
 * never play by themselves) don't load its code; it starts once the page is
 * idle, so it never competes with the first load.
 */
const Autoplay = component$<IAutoplayProps>(({ track, index, paused, count }) => {
    // eslint-disable-next-line qwik/no-use-visible-task -- a timer needs the browser
    useVisibleTask$(
        ({ cleanup }) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const timer = setInterval(() => {
                const el = track.value;
                if (!el || paused.value || document.hidden) return;
                const next = (index.value + 1) % count;
                el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
                index.value = next;
            }, AUTOPLAY_MS);
            cleanup(() => clearInterval(timer));
        },
        { strategy: "document-idle" },
    );
    return <span hidden></span>;
});

interface ICarouselProps {
    /** Screenshots in display order */
    shots: IShotView[];
    /** "hero": full width on the project page; "card": inside a project card */
    variant: "hero" | "card";
    /** Name of the project, for screen readers */
    label: string;
    /** Page each slide opens (cards) */
    href?: string;
    /** Move to the next screenshot by itself (never with reduced motion) */
    autoplay?: boolean;
    /** Label of the previous button */
    prevLabel: string;
    /** Label of the next button */
    nextLabel: string;
    /** Word before each screenshot number on the dots, e.g. "Captura" */
    shotLabel: string;
}

/**
 * Screenshot carousel without libraries: a horizontal scroll that snaps to
 * each image (so swiping works on phones), arrows, dots and optional autoplay
 * that pauses while the pointer or the keyboard focus is on it.
 */
export default component$<ICarouselProps>((props) => {
    useStylesScoped$(styles);
    const track = useSignal<HTMLDivElement>();
    const index = useSignal(0);
    const paused = useSignal(false);
    const count = props.shots.length;

    /**
     * Scroll to a screenshot (wraps around at both ends)
     * @param target - Screenshot number, from 0
     */
    const goTo = $((target: number) => {
        const el = track.value;
        if (!el) return;
        const next = (target + count) % count;
        const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollTo({ left: next * el.clientWidth, behavior: instant ? "auto" : "smooth" });
        index.value = next;
    });

    // Keep the dots in step when the visitor swipes
    const onScroll = $(() => {
        const el = track.value;
        if (el && el.clientWidth) index.value = Math.round(el.scrollLeft / el.clientWidth);
    });

    return (
        <div
            class={["carousel", props.variant]}
            role="region"
            aria-roledescription="carousel"
            aria-label={props.label}
            onMouseEnter$={() => (paused.value = true)}
            onMouseLeave$={() => (paused.value = false)}
            onFocusIn$={() => (paused.value = true)}
            onFocusOut$={() => (paused.value = false)}
            onTouchStart$={() => (paused.value = true)}
        >
            <div class="track" ref={track} onScroll$={onScroll}>
                {props.shots.map((shot, i) => {
                    const first = i === 0;
                    const image =
                        props.variant === "hero" ? (
                            <img
                                src={shot.large}
                                srcset={`${shot.small} 800w, ${shot.large} 1600w`}
                                sizes="100vw"
                                alt={shot.alt}
                                width={1600}
                                height={900}
                                loading={first ? "eager" : "lazy"}
                                fetchPriority={first ? "high" : undefined}
                                decoding="async"
                                draggable={false}
                            />
                        ) : (
                            <img src={shot.small} alt={shot.alt} width={800} height={450} loading="lazy" decoding="async" draggable={false} />
                        );
                    return (
                        <div class="slide" key={shot.large} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}>
                            {props.href ? (
                                <Link href={props.href} prefetch={false} tabIndex={-1} aria-hidden="true">
                                    {image}
                                </Link>
                            ) : (
                                image
                            )}
                        </div>
                    );
                })}
            </div>
            {props.autoplay && count > 1 && <Autoplay track={track} index={index} paused={paused} count={count}></Autoplay>}
            {count > 1 && (
                <>
                    <button type="button" class="arrow prev" aria-label={props.prevLabel} title={props.prevLabel} onClick$={() => goTo(index.value - 1)}>
                        <ChevronLeftIcon></ChevronLeftIcon>
                    </button>
                    <button type="button" class="arrow next" aria-label={props.nextLabel} title={props.nextLabel} onClick$={() => goTo(index.value + 1)}>
                        <ChevronRightIcon></ChevronRightIcon>
                    </button>
                    <div class="dots">
                        {props.shots.map((shot, i) => (
                            <button
                                type="button"
                                key={shot.large}
                                class={["dot", { active: i === index.value }]}
                                aria-label={`${props.shotLabel} ${i + 1}`}
                                aria-current={i === index.value}
                                onClick$={() => goTo(i)}
                            ></button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
});
