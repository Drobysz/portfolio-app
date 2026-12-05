import { Transition, Variants } from "framer-motion";

export const variants: Variants = {
    "animate": {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)"
    },

    "initial": {
        opacity: 0,
        scale: 0.98,
        filter: "blur(5px)"
    }
};

export const transition: Transition = {
    ease: [0.37, 0, 0.63, 1],
    duration: 0.2
};