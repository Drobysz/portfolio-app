"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import cn from "classnames";
import { golos_text } from "@/fonts/fonts";
import s from "../CollaborationStagesAnimation.module.scss";
import { EASE, EASE_OUT, STAGE4, phased, type LayerPhase } from "../motion";

interface MockupFrameProps {
    /** Browser bar on top of the site (stage 4). */
    chrome?: LayerPhase | "none";
    run?: boolean;
    children: ReactNode;
}

const BrowserChrome = ({ phase, run }: { phase: LayerPhase; run: boolean })=> (
    <motion.div
        className={cn(s.chrome, golos_text.className)}
        {...phased(
            phase, run,
            { height: "0cqw" },
            { height: "4.4cqw" },
            { delay: STAGE4.chrome, duration: 0.55, ease: EASE },
        )}
    >
        <div className={s.chrome_dots}>
            <span /><span /><span />
        </div>

        <div className={s.url}>
            <Lock className={s.url_lock} />
            dp-carrelage.online
        </div>

        <motion.div
            className={s.live}
            {...phased(
                phase, run,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1 },
                { delay: STAGE4.live, duration: 0.4, ease: EASE_OUT },
            )}
        >
            <span className={s.live_dot} />
            Live
        </motion.div>
    </motion.div>
);

/** Card that holds the site mockup; its bottom edge is cut by the panel like in the reference. */
export const MockupFrame = ({
    chrome = "none",
    run = true,
    children,
}: MockupFrameProps)=> (
    <div className={s.frame}>
        {chrome !== "none" && <BrowserChrome phase={chrome} run={run} />}
        <div className={s.viewport}>
            {children}
        </div>
    </div>
);
