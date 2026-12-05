"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import cn from "classnames";
import s from "./CollaborationStagesAnimation.module.scss";
import type {
    CollaborationStage,
    CollaborationStagesAnimationProps,
} from "./CollaborationStagesAnimation.props";
import { STAGE1, type SceneMode } from "./motion";
import { SiteMockup } from "./_parts/SiteMockup";
import { MockupFrame } from "./_parts/MockupFrame";
import { CodeEditor } from "./_parts/CodeEditor";
import { PaintBrush, ReviewTags, SweepReveal } from "./_parts/Review";
import { DeployTerminal, DeployToast } from "./_parts/Deploy";

const toStage = (frame: number): CollaborationStage =>
    Math.min(4, Math.max(1, Math.round(frame) || 1)) as CollaborationStage;

interface SceneProps {
    mode: SceneMode;
    run: boolean;
}

/**
 * Each scene starts exactly where the previous one ends,
 * so a sequential transition is a seamless remount of the next scene in "animate" mode.
 */

/** 1 — Mockup: the wireframe appears, then the design fills it in. */
const MockupScene = ({ mode, run }: SceneProps)=> (
    <MockupFrame>
        {mode === "animate" && (
            <SiteMockup variant="wireframe" mode="animate" run={run} delay={STAGE1.wireframe} />
        )}
        <SiteMockup
            variant="design"
            mode={mode}
            run={run}
            delay={STAGE1.design}
        />
    </MockupFrame>
);

/** 2 — Coding: an IDE window slides over the mockup and the code gets typed. */
const CodeScene = ({ mode, run }: SceneProps)=> (
    <>
        <MockupFrame>
            <SiteMockup variant="design" />
        </MockupFrame>
        <CodeEditor phase={mode === "animate" ? "enter" : "static"} run={run} />
    </>
);

/** 3 — Review: comments pop up, a brush crosses the page and applies the edits. */
const ReviewScene = ({ mode, run }: SceneProps)=> (
    <>
        <MockupFrame>
            {mode === "animate" && <SiteMockup variant="design" />}
            <SweepReveal mode={mode} run={run}>
                <SiteMockup variant="revised" />
            </SweepReveal>
            <ReviewTags phase={mode === "animate" ? "enter" : "static"} run={run} />
            {mode === "animate" && <PaintBrush run={run} />}
        </MockupFrame>
        {mode === "animate" && <CodeEditor phase="exit" run={run} />}
    </>
);

/** 4 — Production: deploy in the terminal, then the page becomes a live site. */
const ProductionScene = ({ mode, run }: SceneProps)=> (
    <>
        <MockupFrame chrome={mode === "animate" ? "enter" : "static"} run={run}>
            <SiteMockup variant="revised" />
            {mode === "animate" && <ReviewTags phase="exit" run={run} />}
        </MockupFrame>
        {mode === "animate" && <DeployTerminal run={run} />}
        <DeployToast phase={mode === "animate" ? "enter" : "static"} run={run} />
    </>
);

const SCENES = {
    1: MockupScene,
    2: CodeScene,
    3: ReviewScene,
    4: ProductionScene,
} satisfies Record<CollaborationStage, (props: SceneProps)=> React.ReactNode>;

export const CollaborationStagesAnimation = ({
    frame,
    playOnMount = true,
    className,
}: CollaborationStagesAnimationProps)=> {
    const ref = useRef<HTMLDivElement | null>(null);
    const inView = useInView(ref, { once: true, amount: 0.35 });
    const reduceMotion = useReducedMotion();
    const stage = toStage(frame);

    // Remember where we came from to decide between a transition and a plain cut.
    const [track, setTrack] = useState<{
        stage: CollaborationStage;
        prev: CollaborationStage | null;
        key: number;
    }>({ stage, prev: null, key: 0 });

    if (track.stage !== stage) {
        setTrack({ stage, prev: track.stage, key: track.key + 1 });
    }

    const sequential = track.prev === null
        ? playOnMount
        : track.stage === track.prev + 1;
    const mode: SceneMode = sequential && !reduceMotion ? "animate" : "static";
    const Scene = SCENES[track.stage];

    return (
        <div
            ref={ref}
            className={cn(s.root, className)}
            data-stage={track.stage}
            aria-hidden
        >
            <Scene key={track.key} mode={mode} run={inView} />
        </div>
    )
}
