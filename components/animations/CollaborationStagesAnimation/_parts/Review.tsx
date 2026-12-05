"use client";

import { ReactNode, useId } from "react";
import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";
import cn from "classnames";
import { inter } from "@/fonts/fonts";
import s from "../CollaborationStagesAnimation.module.scss";
import { EASE, EASE_BACK, STAGE3, phased, play, type LayerPhase, type SceneMode } from "../motion";

/* ---------------- Comment tags (cursor + label, like in Figma) ---------------- */

const TAGS = [
    { label: "Modifier le menu", bg: "#8A38F5", fg: "#fff", left: "57%", top: "4.5%" },
    { label: "Changer l’image", bg: "#FFCB29", fg: "#111", left: "68%", top: "20%" },
    { label: "Agrandir le titre", bg: "#08A95E", fg: "#fff", left: "44%", top: "26%" },
];

const CursorArrow = ({ color }: { color: string })=> (
    <svg viewBox="0 0 24 24" className={s.tag_cursor} aria-hidden>
        <path
            d="M3 2.5 20.5 9.6c.7.3.7 1.3 0 1.6l-7 2.6-2.7 7.1c-.3.7-1.3.7-1.6 0L2.4 3.2c-.2-.5.2-.9.6-.7Z"
            fill={color}
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
        />
    </svg>
);

export const ReviewTags = ({ phase, run }: { phase: LayerPhase; run: boolean })=> (
    <div className={cn(s.overlay, inter.className)}>
        {TAGS.map((tag, i)=>
            <motion.div
                key={tag.label}
                className={s.tag}
                style={{ left: tag.left, top: tag.top }}
                {...phased(
                    phase, run,
                    { opacity: 0, scale: 0.6, x: -14, y: -14 },
                    { opacity: 1, scale: 1, x: 0, y: 0 },
                    { delay: STAGE3.tags + i * STAGE3.tagStep, duration: 0.5, ease: EASE_BACK },
                    { duration: 0.3, ease: EASE },
                )}
            >
                <CursorArrow color={tag.bg} />
                <span
                    className={s.tag_label}
                    style={{ background: tag.bg, color: tag.fg }}
                >
                    {tag.label}
                </span>
            </motion.div>
        )}
    </div>
);

/* ---------------- Brush sweep ---------------- */

const SAMPLES = 25;
const waveY = (x: number)=> 47 + 13 * Math.sin((x / 100) * Math.PI * 2.4);
const XS = Array.from({ length: SAMPLES }, (_, i)=> (i / (SAMPLES - 1)) * 100);
const YS = XS.map(waveY);
const STROKE_PATH = "M -6 " + waveY(-6).toFixed(2) + " " +
    XS.map((x, i)=> `L ${x.toFixed(2)} ${YS[i].toFixed(2)}`).join(" ") +
    " L 106 " + waveY(106).toFixed(2);

const SWEEP = {
    delay: STAGE3.sweep,
    duration: STAGE3.sweepDuration,
    ease: "linear" as const,
};
const SWEEP_END = STAGE3.sweep + STAGE3.sweepDuration;

/** Reveals its children (the revised site) from left to right, in sync with the brush. */
export const SweepReveal = ({
    mode,
    run,
    children,
}: {
    mode: SceneMode;
    run: boolean;
    children: ReactNode;
})=> (
    <motion.div
        className={s.overlay}
        {...play(
            mode, run,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)" },
            SWEEP,
        )}
    >
        {children}
    </motion.div>
);

/** Paint stroke + brush that crosses the site while the edits are applied. */
export const PaintBrush = ({ run }: { run: boolean })=> {
    const gradientId = useId();
    const fadeIn = 0.3;
    const total = fadeIn + STAGE3.sweepDuration + 0.45;

    return (
        <div className={s.brush_layer}>
            <motion.div
                className={s.overlay}
                {...play(
                    "animate", run,
                    { clipPath: "inset(0 100% 0 0)", opacity: 1 },
                    { clipPath: "inset(0 0% 0 0)", opacity: 0 },
                    {
                        clipPath: SWEEP,
                        opacity: { delay: SWEEP_END + 0.25, duration: 0.6 },
                    },
                )}
            >
                <svg
                    className={s.stroke_svg}
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden
                >
                    <defs>
                        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0%" stopColor="#FF6B00" />
                            <stop offset="50%" stopColor="#FF3D71" />
                            <stop offset="100%" stopColor="#9C27B0" />
                        </linearGradient>
                    </defs>
                    <path
                        d={STROKE_PATH}
                        fill="none"
                        stroke={`url(#${gradientId})`}
                        strokeWidth="17"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.45"
                    />
                </svg>
            </motion.div>

            <motion.div
                className={s.brush}
                {...play(
                    "animate", run,
                    { opacity: 0, left: "0%", top: `${YS[0]}%`, rotate: -12 },
                    {
                        opacity: [0, 1, 1, 0],
                        left: XS.map((x)=> `${x}%`),
                        top: YS.map((y)=> `${y}%`),
                        rotate: XS.map((_, i)=> (i % 2 ? -4 : -14)),
                    },
                    {
                        left: SWEEP,
                        top: SWEEP,
                        rotate: SWEEP,
                        opacity: {
                            delay: STAGE3.sweep - fadeIn,
                            duration: total,
                            times: [0, fadeIn / total, (fadeIn + STAGE3.sweepDuration) / total, 1],
                        },
                    },
                )}
            >
                <Paintbrush className={s.brush_icon} strokeWidth={1.6} />
            </motion.div>
        </div>
    )
}
