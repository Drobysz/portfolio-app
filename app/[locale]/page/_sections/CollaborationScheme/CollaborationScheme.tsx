"use client";

import { useState } from "react";
import s from "./style.module.scss";
import { 
    CollaborationStage, 
    CollaborationStagesAnimation 
} from "@/components/animations/CollaborationStagesAnimation";
import {
    StagesList,
    Description,
} from "./_components";
import cn from "classnames";
import { handjet } from "@/fonts/fonts";
import { useWindowWidth } from "@/hooks";
import { useTranslations } from "next-intl";

export const CollaborationScheme = ()=> {
    const t = useTranslations("Home.collaboration");
    const [stage, setStage] = useState<CollaborationStage>(1);
    const isStagesListVisible = useWindowWidth(800);

    return (
        <section>
            <h2 className={cn(
                s.title,
                handjet.className
            )}>
                {t("title")}
            </h2>

            <div
                className={s.card_section}
            >
                <div className={s.inner_content}>
                    {isStagesListVisible &&
                        <StagesList
                            stage={stage}
                            setStage={setStage}
                        />
                    }
                    <CollaborationStagesAnimation
                        frame={stage}
                        className={cn({
                            ["h-full"]: isStagesListVisible,
                            ["max-h-100"]: !isStagesListVisible
                        })}
                    />
                </div>
                <Description 
                    stage={stage}
                    setStage={setStage}
                />
            </div>
        </section>
    )
}
