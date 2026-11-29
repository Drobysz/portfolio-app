'use client';

import { ReactNode } from 'react';
import ScrollParagraphProps from './ScrollParagraph.props';
import { motion, MotionValue, useTransform } from 'framer-motion';

export const ScrollParagraph = ({children, className, scrollYProgress }: ScrollParagraphProps) => {
    const words = children
        .trim()
        .replace(/\s+/g, " ")
        .split(" ");
    const len = words.length;

    return (
        <p className={className}>
            {
                words.map( (w : string, idx: number) => {
                    const start = idx / len;
                    const end = start + (1 / len)

                    return (
                        <Word 
                            range={[start, end]} 
                            scrollYProgress={scrollYProgress} 
                            key={idx}
                        >
                            {w}
                        </Word>
                    );
                } )
            }
        </p>
    );
};


const Word = ({
    children, 
    range, 
    scrollYProgress
}: {
    children: ReactNode, 
    range: [start: number, end: number], 
    scrollYProgress: MotionValue<number> 
}) => {
    // Words not revealed yet start at #636363: 3.3:1 on the #0a0a0a
    // background, the WCAG AA minimum for large text (3:1).
    const color = useTransform(scrollYProgress, range, ["#636363", "#d4d4d4"]);

    return (
        <motion.span
            className='inline-block'
            style={{ color }}
        >
            {children}
        </motion.span>
    );
};
