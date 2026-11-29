"use client";

import dynamic from "next/dynamic";
import s from "./style.module.scss";
import { MainBtn } from "@/components";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import cn from "classnames";
import { press2p } from "@/fonts/fonts";
import { useTranslations } from "next-intl";
import { useNearViewport } from "@/hooks";

// Decorative WebGL + 5 MB video: loaded only when the section is close,
// so it doesn't compete with the hero for bandwidth and main thread.
const PixelizedVideoBackground = dynamic(
    () => import(
        "@/components/animations/PixelizedVideoBackground/PixelizedVideoBackground"
    ).then((m) => m.PixelizedVideoBackground),
    { ssr: false },
);

export const Contact = ()=> {
    const router = useRouter();
    const t = useTranslations("Services.contact");
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isNear = useNearViewport(containerRef, "3000px");
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });
    const translateY = useTransform(
        scrollYProgress,
        [0, 1],
        ["-100%", "0%"],
    );

    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [1.8, 1.1],
    );

    return (
        <section
            className={s.section_container}
            ref={containerRef}
        >
            <motion.div 
                className={s.elevator}
                style={{
                    translateY: translateY,
                }}
            >
                <motion.div 
                    className={s.background_video_wrapper}
                    style={{
                        scale: scale,
                    }}
                >
                    {isNear && (
                        <PixelizedVideoBackground
                            videoSrc="/britney.mp4"
                            reverse
                        />
                    )}
                    <div 
                        className={s.shader_background_container} 
                    />
                </motion.div>
                <div className={s.content_container}>
                    <h2 className={cn(
                        s.title,
                        press2p.className
                    )}>
                        {t("title")}
                    </h2>
                    <Link
                        href="https://linktr.ee/alexdrobysz"
                        target="_blank"
                    >
                        {/* Both sizes are rendered and swapped in CSS,
                            so the server HTML matches the screen. */}
                        <MainBtn
                            withArrow
                            icon="link"
                            size="lg"
                            color="white"
                            className="max-[540px]:hidden"
                        >
                            {t("cta")}
                        </MainBtn>
                        <MainBtn
                            withArrow
                            icon="link"
                            size="md"
                            color="white"
                            className="min-[541px]:hidden"
                        >
                            {t("cta")}
                        </MainBtn>
                    </Link>
                </div>
            </motion.div>
        </section>
    )
}
