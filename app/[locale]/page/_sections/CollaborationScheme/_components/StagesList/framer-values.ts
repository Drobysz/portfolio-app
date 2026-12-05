import { Transition, Variants } from "framer-motion";

export const variants: Variants = {
    "animate": {
        width: "auto",
        opacity: 1,
        marginRight: 14
    },

    "initial": {
        width: 0,
        opacity: 0,
        marginRight: 0
    }
};

export const transition: Transition = {
    ease: [0.37, 0, 0.63, 1],
    duration: 0.2
};