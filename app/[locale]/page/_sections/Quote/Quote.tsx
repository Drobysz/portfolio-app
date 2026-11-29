"use client";

import { ScrollParagraph } from "@/components/animations/ScrollParagraph/ScrollParagraph"
import { bagel_fat_one } from "@/fonts/fonts";
import { useScroll } from "framer-motion";
import { useRef } from "react";
import cn from "classnames";
import s from "./style.module.scss";
import { useTranslations } from "next-intl";

export const Quote = ()=> {
    const t = useTranslations("Services");
    const ref = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    return (
        <section
            ref={ref}
            className={s.tunnel}
        >
            <div className={s.elevator}>
                <ScrollParagraph
                    className={cn(
                        bagel_fat_one.className,
                        s.quote_text,
                    )}
                    scrollYProgress={scrollYProgress}
                >
                    Je crée des sites modernes avec des animations complexes
                    (3D, parallax, interactive, etc.). grâce auxquelles,
                    le produit ou le service n'est pas simplement décrit
                    par du texte et des images, mais est visualisé et palpable.
                </ScrollParagraph>
            </div>
        </section>
    )
}
