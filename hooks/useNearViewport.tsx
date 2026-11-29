"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * Turns true once the element comes within `rootMargin` of the viewport,
 * and stays true. Used to start loading heavy decorative parts (WebGL,
 * video, lottie) only when the user scrolls close to them.
 */
export const useNearViewport = (
    ref: RefObject<Element | null>,
    rootMargin = "600px",
) => {
    const [isNear, setNear] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || isNear) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setNear(true);
                    observer.disconnect();
                }
            },
            { rootMargin },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [ref, rootMargin, isNear]);

    return isNear;
};
