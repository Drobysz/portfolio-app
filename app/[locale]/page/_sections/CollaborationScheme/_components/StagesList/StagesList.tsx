"use client";

import { CollaborationStage } from "@/components/animations/CollaborationStagesAnimation"
import { Dispatch, SetStateAction, useState } from "react"
import s from "./style.module.scss";
import cn from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { bagel_fat_one, handjet, jersey10 } from "@/fonts/fonts";
import {
    variants,
    transition
} from "./framer-values";
import { StageCardProps } from "./StagesList.interface";
import { STAGES } from "../../libs";
import { useTranslations } from "next-intl";

export const StageCard = ({
    stage,
    idx,
    title,
    ...props
}: StageCardProps)=> {
    const isChosen = stage === idx + 1;
    const [hover, setHover] = useState(false);
    
    return (
        <li
            {...props}
            className={cn(
                s.stage_card,
                isChosen && s.stage_card__chosen
            )}
            onMouseEnter={()=> setHover(true)}
            onMouseLeave={()=> setHover(false)}
        >
            <div className="flex items-center">
                <AnimatePresence
                    initial={false}
                >
                    {(isChosen || hover) &&
                        <motion.span
                            key="stage-number"
                            className={cn(
                                s.stage_card__enum_tag,
                                handjet.className
                            )}
                            initial="initial"
                            animate="animate"
                            exit="initial"
                            variants={variants}
                            transition={transition}
                        >
                            {idx + 1}
                        </motion.span>
                    }
                </AnimatePresence>
                <h3 className={cn(
                    s.stage_card__title,
                    jersey10.className
                )}>
                    {title}
                </h3>
            </div>

            <div
                className={cn(
                    s.stage_card__arrow, {
                        ["rotate-45"]: hover && !isChosen,
                        ["rotate-0"]: isChosen,
                        ["rotate-90"]: !(isChosen || hover)
                    },
                )}
            >
                <ArrowUpRight 
                    className="w-10 h-10"
                />
            </div>
        </li>
    )
}

export const StagesList = ({
    className,
    stage,
    setStage
}: {
    className?: string;
    stage: CollaborationStage;
    setStage: Dispatch<SetStateAction<CollaborationStage>>
})=> {
    const t = useTranslations("Home.collaboration.stages");
    const handleClick = (id: number) => {
        setStage(id as CollaborationStage)
    };

    return (
        <ul className={cn(className, s.stages_list)}>
            {STAGES.map((key, idx)=>
                <StageCard
                    key={key}
                    title={t(`${key}.title`)}
                    idx={idx}
                    stage={stage}
                    onClick={()=> handleClick(idx + 1)}
                />
            )}
        </ul>
    )
}
