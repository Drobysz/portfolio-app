"use client";

import Image from "next/image";
import cn from "classnames";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { golos_text } from "@/fonts/fonts";
import s from "../CollaborationStagesAnimation.module.scss";
import { EASE_OUT, type SceneMode } from "../motion";

/**
 * wireframe — grey boxes and bars
 * design    — the dp-carrelage.online home page
 * revised   — the same page after the review (menu CTA, new hero photo, bigger title)
 */
export type MockupVariant = "wireframe" | "design" | "revised";

interface SiteMockupProps {
    variant: MockupVariant;
    mode?: SceneMode;
    run?: boolean;
    /** Delay before the blocks start appearing (animate mode). */
    delay?: number;
}

const IMG = "/collaboration_stages";
const NAV = ["Page d'accueil", "Projets", "Contacts", "Fournisseurs"];
const TILES = [
    { src: `${IMG}/tile1.jpg`, h: "19cqw" },
    { src: `${IMG}/tile5.jpg`, h: "14cqw" },
    { src: `${IMG}/tile9.jpg`, h: "17cqw" },
];

const rootVariants = (wireframe: boolean, delay: number): Variants => wireframe
    ? {
        from: {},
        to: { transition: { delayChildren: delay, staggerChildren: 0.07 } },
    }
    : {
        from: { opacity: 0 },
        to: {
            opacity: 1,
            transition: {
                duration: 0.4,
                delay,
                delayChildren: delay + 0.15,
                staggerChildren: 0.09,
            },
        },
    };

const itemVariants = (wireframe: boolean): Variants => wireframe
    ? {
        from: { opacity: 0, scale: 0.97 },
        to: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
    }
    : {
        from: { opacity: 0, y: 10 },
        to: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
    };

const Bar = ({ w, h }: { w: string; h?: string })=> (
    <span className={s.wf_bar} style={{ width: w, height: h }} />
);

export const SiteMockup = ({
    variant,
    mode = "static",
    run = true,
    delay = 0,
}: SiteMockupProps)=> {
    const wf = variant === "wireframe";
    const revised = variant === "revised";
    const item = itemVariants(wf);

    return (
        <motion.div
            className={cn(
                s.site,
                wf ? s.site_wf : s.site_design,
                golos_text.className,
            )}
            variants={rootVariants(wf, delay)}
            initial={mode === "static" ? false : "from"}
            animate={mode === "static" || run ? "to" : "from"}
        >
            {/* Header */}
            <div className={s.header}>
                <motion.div variants={item} className={s.logo}>
                    {wf ? (
                        <>
                            <span className={s.wf_square} />
                            <Bar w="9cqw" />
                        </>
                    ) : (
                        <>
                            D.P CARRELAGES
                            <span className={s.logo_divider} />
                            <span className={s.logo_icon} />
                        </>
                    )}
                </motion.div>

                <motion.div variants={item} className={cn(s.nav, wf && s.nav_wf)}>
                    {wf ? (
                        ["5cqw", "3.5cqw", "4cqw", "5.5cqw"].map((w)=> <Bar key={w} w={w} />)
                    ) : (
                        <>
                            <span className={s.nav_icon} />
                            {NAV.map((label)=> <span key={label}>{label}</span>)}
                            {revised && <span className={s.nav_cta}>Devis gratuit</span>}
                        </>
                    )}
                </motion.div>
            </div>

            {/* Hero */}
            <motion.div variants={item} className={cn(s.hero, wf && s.wf_box)}>
                {!wf && (
                    <>
                        <Image
                            src={revised ? `${IMG}/hero_alt.jpg` : `${IMG}/hero.jpg`}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 90vw, 50vw"
                            className={s.cover}
                        />
                        <div className={s.hero_shade} />
                    </>
                )}

                <motion.div
                    variants={item}
                    className={cn(s.hero_title, revised && s.hero_title_big)}
                >
                    {wf ? (
                        <div className={s.wf_title}>
                            <Bar w="34cqw" h="3.4cqw" />
                            <Bar w="27cqw" h="3.4cqw" />
                            <Bar w="31cqw" h="3.4cqw" />
                        </div>
                    ) : (
                        <>
                            Je maîtrise l‘art du{" "}
                            {revised
                                ? <span className={s.gradient_text}>carrelage.</span>
                                : "carrelage."}
                        </>
                    )}
                </motion.div>

                <motion.div variants={item} className={s.last}>
                    {wf ? (
                        <>
                            <div className={cn(s.last_img, s.wf_box)} />
                            <div className={s.wf_stack}>
                                <Bar w="6cqw" />
                                <Bar w="11cqw" />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={s.last_img}>
                                <Image
                                    src={`${IMG}/last_project.jpg`}
                                    alt=""
                                    fill
                                    sizes="15vw"
                                    className={s.cover}
                                />
                            </div>
                            <div className={s.last_caption}>Dernier projet</div>
                            <div className={s.last_link}>
                                Découvrez le projet
                                <ArrowUpRight className={s.last_arrow} />
                            </div>
                        </>
                    )}
                </motion.div>
            </motion.div>

            {/* Gallery */}
            <motion.div variants={item} className={s.section_title}>
                {wf
                    ? <Bar w="44cqw" h="2.6cqw" />
                    : <span className={s.gradient_text}>Du carrelage pour tous les goûts</span>}
            </motion.div>

            <div className={s.tiles}>
                {TILES.map((tile)=>
                    <motion.div
                        key={tile.src}
                        variants={item}
                        className={cn(s.tile, wf && s.wf_box)}
                        style={{ height: tile.h }}
                    >
                        {!wf && (
                            <Image
                                src={tile.src}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 30vw, 15vw"
                                className={s.cover}
                            />
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    )
}
