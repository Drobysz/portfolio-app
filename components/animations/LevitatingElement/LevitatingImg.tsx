'use client'

// Props
import { LevitatingImgProps } from "./LevitatingImg.props";
import { FC } from "react";


// Components / Hooks
import { motion, useMotionValue, animate } from 'framer-motion';
import { useEffect, useRef } from "react";
import NextImage from 'next/image'
import dynamic from "next/dynamic";
import { useNearViewport } from "@/hooks";

// The lottie player pulls a WASM runtime from a CDN: load it only when the
// mascot is close to the viewport.
const DotLottieReact = dynamic(
    () => import('@lottiefiles/dotlottie-react').then((m) => m.DotLottieReact),
    { ssr: false },
);

import cn from "classnames";

export const LevitatingImg: FC<LevitatingImgProps> = ({ src, width, height, alt="", className }) => {
    const MotionImage = motion.create(NextImage);
    const pos = useMotionValue(-5);
    const ref = useRef<HTMLDivElement | null>(null);
    const isNear = useNearViewport(ref);

    useEffect(()=>{
        animate(pos, [-5, 5], {
            ease: 'easeInOut',
            duration: 1.5,
            repeat: Infinity,
            repeatType: 'mirror'
        })
    }, [])

    return (
        <div className="relative" ref={ref}>
            {isNear && <DotLottieReact
                src="https://lottie.host/4f18f3f4-1837-4a17-a733-7d148e4e2773/oDPDY27Olr.lottie"
                loop
                autoplay
                className={cn(
                    "absolute -left-12 -top-45 w-100 h-200 scale-120",
                    "max-[620px]:scale-100 max-[620px]:w-70 max-[620px]:h-150",
                    "max-[620px]:-left-10 max-[620px]:w-50 max-[620px]:h-100",
                    "max-[620px]:-top-37",
                )}
            />}
            <MotionImage 
                src={String(src)} 
                width={Number(width)}
                height={Number(height)} 
                alt={alt}
                className={cn("z-10", className)}
                style={{y: pos}}
            />
            {isNear && <DotLottieReact
                src="https://lottie.host/c8d3840c-1d19-4415-b860-882ceecb88b9/p8Him21mKA.lottie"
                loop
                autoplay
                className="absolute inset-0 z-20"
            />}
        </div>
    );
};