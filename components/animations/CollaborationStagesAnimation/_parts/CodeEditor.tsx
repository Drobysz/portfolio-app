"use client";

import { motion } from "framer-motion";
import cn from "classnames";
import s from "../CollaborationStagesAnimation.module.scss";
import { EASE, STAGE2, phased, type LayerPhase } from "../motion";

type Token = "kw" | "fn" | "cmp" | "attr" | "str" | "pun" | "txt";
type Line = [Token, string][];

/** app/page.tsx of dp-carrelage.online, simplified. */
const CODE: Line[] = [
    [["kw", "import "], ["pun", "{ "], ["txt", "Hero, Gallery, Services"], ["pun", " } "], ["kw", "from "], ["str", "\"./_sections\""], ["pun", ";"]],
    [],
    [["kw", "export default function "], ["fn", "Home"], ["pun", "() {"]],
    [["kw", "  return "], ["pun", "("]],
    [["pun", "    <"], ["cmp", "main "], ["attr", "className"], ["pun", "="], ["str", "\"px-1.5\""], ["pun", ">"]],
    [["pun", "      <"], ["cmp", "Hero"]],
    [["attr", "        title"], ["pun", "="], ["str", "\"Je maîtrise l‘art du carrelage.\""]],
    [["attr", "        video"], ["pun", "="], ["str", "\"/dp_video.webm\""]],
    [["pun", "      />"]],
    [["pun", "      <"], ["cmp", "Gallery"]],
    [["attr", "        title"], ["pun", "="], ["str", "\"Du carrelage pour tous les goûts\""]],
    [["attr", "        tiles"], ["pun", "={"], ["txt", "tiles"], ["pun", "}"]],
    [["pun", "      />"]],
    [["pun", "      <"], ["cmp", "Services "], ["attr", "list"], ["pun", "={"], ["txt", "services"], ["pun", "} />"]],
    [["pun", "    </"], ["cmp", "main"], ["pun", ">"]],
    [["pun", "  );"]],
    [["pun", "}"]],
];

const TOKEN_CLASS: Record<Token, string> = {
    kw: s.t_kw,
    fn: s.t_fn,
    cmp: s.t_cmp,
    attr: s.t_attr,
    str: s.t_str,
    pun: s.t_pun,
    txt: s.t_txt,
};

const TYPING_END = STAGE2.typing + CODE.length * STAGE2.lineStep + STAGE2.lineDuration;

export const CodeEditor = ({ phase, run }: { phase: LayerPhase; run: boolean })=> {
    const typing = phase === "enter";

    return (
        <motion.div
            className={s.editor}
            {...phased(
                phase, run,
                { opacity: 0, x: "6%" },
                { opacity: 1, x: "0%" },
                { duration: 0.55, ease: EASE },
                { duration: 0.45, ease: EASE },
            )}
        >
            <div className={s.editor_bar}>
                <span className={s.editor_tab}>
                    <span className={s.editor_tab_dot} />
                    app/page.tsx
                </span>
                <span className={s.dots}>
                    <span /><span /><span />
                </span>
            </div>

            <div className={s.code}>
                {CODE.map((line, i)=>
                    <div key={i} className={s.code_line}>
                        <span className={s.code_num}>{i + 1}</span>
                        <motion.span
                            className={s.code_text}
                            {...phased(
                                typing ? "enter" : "static", run,
                                { clipPath: "inset(0 100% 0 0)" },
                                { clipPath: "inset(0 0% 0 0)" },
                                {
                                    delay: STAGE2.typing + i * STAGE2.lineStep,
                                    duration: STAGE2.lineDuration,
                                    ease: "linear",
                                },
                            )}
                        >
                            {line.map(([token, text], j)=>
                                <span key={j} className={TOKEN_CLASS[token]}>{text}</span>
                            )}
                            {i === CODE.length - 1 && (
                                <motion.span
                                    className={cn(s.caret)}
                                    {...phased(
                                        typing ? "enter" : "static", run,
                                        { opacity: 0 },
                                        { opacity: 1 },
                                        { delay: TYPING_END, duration: 0.01 },
                                    )}
                                />
                            )}
                        </motion.span>
                    </div>
                )}
            </div>
        </motion.div>
    )
}
