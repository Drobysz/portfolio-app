import type { TargetAndTransition, Transition } from "framer-motion";

/** "animate" plays the transition into the stage, "static" renders its final frame. */
export type SceneMode = "animate" | "static";

/** enter: animate in · static: already there · exit: animate out (left over from the previous stage). */
export type LayerPhase = "enter" | "static" | "exit";

export const EASE = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_BACK = [0.34, 1.56, 0.64, 1] as const;

/**
 * Motion props for a layer that goes from `from` to `to`.
 * In "static" mode it starts at `to`; in "animate" mode it waits at `from` until `run` is true.
 */
export function play(
    mode: SceneMode,
    run: boolean,
    from: TargetAndTransition,
    to: TargetAndTransition,
    transition?: Transition,
) {
    if (mode === "static") return { initial: false as const, animate: to };
    return { initial: from, animate: run ? to : from, transition };
}

/** Motion props for a layer that enters, stays or leaves. */
export function phased(
    phase: LayerPhase,
    run: boolean,
    hidden: TargetAndTransition,
    shown: TargetAndTransition,
    enter?: Transition,
    exit?: Transition,
) {
    if (phase === "static") return play("static", run, hidden, shown);
    if (phase === "enter") return play("animate", run, hidden, shown, enter);
    return play("animate", run, shown, hidden, exit);
}

/* ---------- Timelines (seconds from the start of the transition) ---------- */

export const STAGE1 = {
    wireframe: 0.15,
    design: 1.35,
};

export const STAGE2 = {
    typing: 0.6,
    lineStep: 0.11,
    lineDuration: 0.2,
};

export const STAGE3 = {
    tags: 0.55,
    tagStep: 0.25,
    sweep: 1.7,
    sweepDuration: 1.6,
};

export const STAGE4 = {
    terminalIn: 0.3,
    progress: 0.95,
    progressDuration: 1.15,
    terminalOut: 3.4,
    chrome: 3.45,
    live: 3.95,
    toast: 4.1,
};
