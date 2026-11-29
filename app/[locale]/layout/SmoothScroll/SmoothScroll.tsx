'use client';

import { createContext, useCallback, useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import {
    ScrollToOptions,
    SmoothScrollContextValue,
} from "./types";
import { SrollService } from "@/helpers";
import { usePathname } from 'next/navigation';


export const SmoothScrollContext = 
createContext<SmoothScrollContextValue>({
    scrollTo: () => {},
    scrollToTop: () => {},
});

export function SmoothScrollContextProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const scrollRef = useRef<LocomotiveScroll | null>(null);
    const pathname = usePathname();

    const scrollTo = useCallback((
        target: HTMLElement,
        { block = 'start', immediate = false }: ScrollToOptions = {},
    ) => {
        if (scrollRef.current) {
            const targetHeight = target.getBoundingClientRect().height;
            const offset = SrollService.getOffset(
                block, 
                targetHeight, 
                window.innerHeight
            );

            scrollRef.current.scrollTo(target, { immediate, offset });
            return;
        }

        target.scrollIntoView({
            behavior: immediate ? 'instant' : 'smooth',
            block,
        });
    }, []);

    const scrollToTop = useCallback(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo("top", { immediate: true });
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, []);

    // Smooth scroll on desktop only. matchMedia fires only when the
    // breakpoint is crossed, so the provider (and every context consumer)
    // no longer re-renders on each pixel of a resize.
    useEffect(() => {
        const query = window.matchMedia("(min-width: 851px)");

        const destroy = () => {
            scrollRef.current?.destroy();
            scrollRef.current = null;
        };

        const sync = () => {
            if (!query.matches) {
                destroy();
                return;
            }

            if (scrollRef.current) return;

            scrollRef.current = new LocomotiveScroll({
                lenisOptions: {
                    duration: 1.6,
                    lerp: 0.07,
                    wheelMultiplier: 0.9,
                    touchMultiplier: 1,
                    smoothWheel: true,
                    syncTouch: true,
                }
            });
        };

        sync();
        query.addEventListener("change", sync);

        return () => {
            query.removeEventListener("change", sync);
            destroy();
        };
    }, []);

    useEffect(()=> {
        scrollToTop(); // Scroll to top when switching to desktop view
    }, [pathname, scrollToTop])

    return (
        <SmoothScrollContext.Provider 
            value={{ scrollTo, scrollToTop }}
        >
            {children}
        </SmoothScrollContext.Provider>
    )
}
