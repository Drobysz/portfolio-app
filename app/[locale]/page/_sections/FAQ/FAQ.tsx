"use client";

import { useState } from "react";
import s from "./style.module.scss";
import faqs from "@/data_json/faq.json";
import { 
    bagel_fat_one,
    handjet,
    inter,
    press2p
} from "@/fonts/fonts";
import cn from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaqCardInterface } from "./FAQ.interface";
import { useTranslations } from "next-intl";

const FaqCard = ({
    faqEl,
    faqId,
    questionId,
    handleClick,
}: FaqCardInterface)=> {
    const t = useTranslations("Home.faq.items");
    const [hover, setHover] = useState(false);
    const isChosen = faqId + 1 === questionId;

    return (
        <li
            className={cn(
                s.faq_element,
                !isChosen && "cursor-pointer hover:opacity-90"
            )}
            onClick={()=> handleClick(faqId + 1)}
            onMouseEnter={()=> setHover(true)}
            onMouseLeave={()=> setHover(false)}
        >
            <div className={s.faq_element__upper_part}>
                <span className={cn(
                    handjet.className,
                    s.faq_element__enum_tag,
                )}>
                    {faqId + 1}
                </span>
                <div className={s.faq_element__title_arrow_space}>
                    <motion.h3 className={cn(
                        bagel_fat_one.className,
                        s.faq_element__title,
                        { ["scale-103"]: hover && !isChosen }
                    )}>
                        {t(`${faqEl.id}.question`)}
                    </motion.h3>

                    <div className={s.faq_element__arrow_wrap}>
                        <ArrowUpRight 
                            className={cn(
                                s.faq_element__arrow, 
                                { ["rotate-45"]: hover || isChosen }
                            )}
                        />
                    </div>
                </div>
            </div>

            <AnimatePresence 
                initial={false}
            >
                {isChosen &&
                    <motion.div
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            ease: [0.76, 0, 0.24, 1],
                            duration: 0.4
                        }}
                    >
                        <p className={cn(
                                press2p.className,
                                s.faq_element__desc
                        )}>
                            {t(`${faqEl.id}.response`)}
                        </p>
                    </motion.div>
                }
            </AnimatePresence>
        </li>
    )
}

export const FAQ = ()=> {
    const t = useTranslations("Home.faq");
    const [questionId, setQuestionId] = useState(1);
    const handleClick = (id: number)=> setQuestionId(id);

    return (
        <section
            className={s.section}
        >
            <h2 className={cn(
                handjet.className,
                s.title
            )}>
                {t("title")}
            </h2>

            <ul className={s.faq_list}>
                {faqs.map((faq, idx)=> 
                    <FaqCard 
                        key={faq.id}
                        faqEl={faq}
                        faqId={idx}
                        questionId={questionId}
                        handleClick={handleClick}
                    />
                )}
            </ul>
        </section>
    )
}
