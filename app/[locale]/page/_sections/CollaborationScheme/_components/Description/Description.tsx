"use client";

import { CollaborationStage } from "@/components/animations/CollaborationStagesAnimation";
import { STAGES } from "../../libs";
import { useTranslations } from "next-intl";
import { Dispatch, SetStateAction } from "react";
import s from "./style.module.scss";
import cn from "classnames";
import { handjet, jersey10 } from "@/fonts/fonts";
import { AnimatePresence, motion } from "framer-motion";
import { transition, variants } from "./framer-values";

export const Description = ({
    stage,
    setStage
}: {
    stage: CollaborationStage;
    setStage: Dispatch<SetStateAction<CollaborationStage>>
})=> {
    const t = useTranslations("Home.collaboration.stages");
    const handleClick = (id: number)=> {
        setStage(id as CollaborationStage);
    }

    return (
        <article className={s.desc_wrap}>
            <AnimatePresence
                initial={false}
                mode="wait"
            >
                <motion.p 
                    className={cn(
                        s.desc,
                        handjet.className
                    )}
                    key={stage}
                    variants={variants}
                    initial="initial"
                    animate="animate"
                    exit="initial"
                    transition={transition}
                >
                    {t(`${STAGES[stage - 1]}.description`)}
                </motion.p>
            </AnimatePresence>

            <nav className={s.stage_btn_container}>
                {STAGES.map((key, idx)=> 
                    <button
                        key={key}
                        className={cn(
                            jersey10.className,
                            s.stage_btn,
                            (stage === idx + 1) && s.stage_btn__chosen
                        )}
                        onClick={()=> handleClick(idx + 1)}
                    >
                        {t(`${key}.title`)}
                    </button>
                )}
            </nav>
        </article>
    )
}
