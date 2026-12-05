"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { golos_text } from "@/fonts/fonts";
import cn from "classnames";
import s from "../CollaborationStagesAnimation.module.scss";
import { EASE, EASE_OUT, STAGE4, phased, play, type LayerPhase } from "../motion";

const T = STAGE4;
const BUILD_DONE = T.progress + T.progressDuration;

const lineAt = (run: boolean, delay: number)=> play(
    "animate", run,
    { opacity: 0, y: 4 },
    { opacity: 1, y: 0 },
    { delay, duration: 0.25, ease: EASE_OUT },
);

/** Terminal shown during the deploy; it disappears once the site is live. */
export const DeployTerminal = ({ run }: { run: boolean })=> {
    const visible = T.terminalOut + 0.35 - T.terminalIn;

    return (
        <motion.div
            className={s.terminal}
            {...play(
                "animate", run,
                { opacity: 0, y: 20, scale: 0.97 },
                { opacity: [0, 1, 1, 0], y: [20, 0, 0, 12], scale: [0.97, 1, 1, 0.98] },
                {
                    delay: T.terminalIn,
                    duration: visible,
                    times: [0, 0.35 / visible, (visible - 0.35) / visible, 1],
                    ease: EASE,
                },
            )}
        >
            <div className={s.term_head}>
                <span className={s.term_dots}><span /><span /><span /></span>
                <span className={s.term_muted}>deploy — zsh</span>
            </div>

            <motion.div
                className={s.term_line}
                {...play(
                    "animate", run,
                    { clipPath: "inset(0 100% 0 0)" },
                    { clipPath: "inset(0 0% 0 0)" },
                    { delay: T.terminalIn + 0.3, duration: 0.35, ease: "linear" },
                )}
            >
                <span className={s.term_muted}>$ </span>git push origin main
            </motion.div>

            <motion.div className={s.term_line} {...lineAt(run, T.progress - 0.1)}>
                <span className={s.term_muted}>▲ </span>Building
                <span className={s.progress}>
                    <motion.span
                        className={s.progress_fill}
                        {...play(
                            "animate", run,
                            { scaleX: 0 },
                            { scaleX: 1 },
                            { delay: T.progress, duration: T.progressDuration, ease: [0.65, 0, 0.35, 1] },
                        )}
                    />
                </span>
            </motion.div>

            <motion.div className={s.term_line} {...lineAt(run, BUILD_DONE + 0.05)}>
                <span className={s.term_ok}>✓ </span>Compiled successfully
            </motion.div>

            <motion.div className={s.term_line} {...lineAt(run, BUILD_DONE + 0.35)}>
                <span className={s.term_ok}>✓ Deployed to production</span>
            </motion.div>

            <motion.div className={s.term_line} {...lineAt(run, BUILD_DONE + 0.6)}>
                <span className={s.term_muted}>→ </span>
                <span className={s.term_link}>https://dp-carrelage.online</span>
            </motion.div>
        </motion.div>
    )
}

const SCORES = [100, 98, 100, 100];

/** Final status card: deployed + Lighthouse-like scores. */
export const DeployToast = ({ phase, run }: { phase: LayerPhase; run: boolean })=> (
    <motion.div
        className={cn(s.toast, golos_text.className)}
        {...phased(
            phase, run,
            { opacity: 0, y: 16, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1 },
            { delay: T.toast, duration: 0.5, ease: EASE_OUT },
        )}
    >
        <span className={s.toast_check}>
            <Check strokeWidth={3} />
        </span>
        <span>
            <span className={s.toast_title}>En ligne</span>
            <span className={s.toast_sub}>dp-carrelage.online</span>
        </span>
        <span className={s.scores}>
            {SCORES.map((score, i)=>
                <span key={i} className={s.score}>{score}</span>
            )}
        </span>
    </motion.div>
);
