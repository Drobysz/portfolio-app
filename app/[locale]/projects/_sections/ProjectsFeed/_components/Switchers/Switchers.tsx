"use client";

import { useContext, useEffect } from "react";
import s from "./style.module.scss";
import { 
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import cn from "classnames";
import { motion, Transition } from "framer-motion";
import { ProjectsContext } from "@/app/[locale]/projects/context/projects.context";

export const Switchers = ({
    isHovered
}: {
    isHovered: boolean
})=> {
    const {
        currentIndex,
        setIndex,
        projects
    } = useContext(ProjectsContext);

    const projectNb = projects?.length ?? 0;

    const isLeftActive = (currentIndex - 1) >= 0;
    const isRightActive = (currentIndex + 1) < projectNb;

    const handleLeftClick = ()=> {
        setIndex(prev => Math.max(0, prev - 1));
    };

    const handleRightClick = ()=> {
        setIndex(prev => Math.min(projectNb - 1, prev + 1));
    };

    useEffect(()=> {
        if (projectNb === 0) return;

        const handleKeyDown = (e: KeyboardEvent)=> {
            switch (e.key) {
				case "ArrowLeft":
                    setIndex(prev => Math.max(0, prev - 1));
					break;

                case "ArrowRight":
                    setIndex(prev => Math.min(projectNb - 1, prev + 1));
					break;

				default:
					break;
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return ()=> document.removeEventListener('keydown', handleKeyDown);
    }, [projectNb, setIndex]);

    useEffect(() => {
        return () => {
            document.documentElement.classList.remove("is-switcher-hovered");
        };
    }, []);

    // Early return only after all hooks, so the hook order is the same on every render.
    if (projectNb < 1) return null;

    const handleSwitcherPointerEnter = () => {
        document.documentElement.classList.add("is-switcher-hovered");
    };

    const handleSwitcherPointerLeave = () => {
        document.documentElement.classList.remove("is-switcher-hovered");
    };

    const variantsLeft = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 }
    };

    const variantsRight = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 }
    };

    const transition: Transition = {
        type: "tween",
        duration: 0.1,
        ease: "easeIn",
    };

    return (
        <>
            {isLeftActive &&
                <motion.div 
                    className={cn(
                        s.space,
                        s.shadow_left,
                        "left-0 cursor-pointer"
                    )}
                    animate={{
                        opacity: isHovered ? 1 : 0.9
                    }}
                    onPointerEnter={handleSwitcherPointerEnter}
                    onPointerLeave={handleSwitcherPointerLeave}
                >
                    <motion.button
                        className={cn(s.switcher, "cursor-pointer")}
                        onClick={handleLeftClick}
                        animate={isHovered ? "visible" : "hidden"}
                        variants={variantsLeft}
                        transition={transition}
                    > 
                        <ChevronLeft />
                    </motion.button>
                </motion.div>
            }
            {isRightActive &&
                <motion.div 
                    className={cn(
                        s.space,
                        s.shadow_right,
                        "right-0 justify-end cursor-pointer"
                    )}
                    animate={{
                        opacity: isHovered ? 1 : 0.9
                    }}
                    onPointerEnter={handleSwitcherPointerEnter}
                    onPointerLeave={handleSwitcherPointerLeave}
                >
                    <motion.button
                        className={cn(s.switcher, "cursor-pointer")}
                        onClick={handleRightClick}
                        animate={isHovered ? "visible" : "hidden"}
                        variants={variantsRight}
                        transition={transition}
                    >
                        <ChevronRight />
                    </motion.button>
                </motion.div>
            }
        </>
    )
}
