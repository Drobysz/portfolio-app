"use client"

import Image from "next/image";
import { useContext, useEffect } from "react";
import { AppContext } from "@/app/[locale]/context/app.context";
import cn from "classnames";
import { useTranslations } from "next-intl";
import s from "./style.module.scss";

export const MenuBtn = ({className}: {className: string})=> {
    const { isMenuOpened, setMenuOpened } = useContext(AppContext);
    const t = useTranslations("Alt");

    // Close the menu once the screen is wide enough for the navbar.
    // matchMedia fires only when the breakpoint is crossed, not on every
    // pixel of a resize.
    useEffect(()=> {
        const query = window.matchMedia("(min-width: 771px)");
        const onChange = ()=> {
            if (query.matches) setMenuOpened(false);
        };

        onChange();
        query.addEventListener("change", onChange);

        return ()=> query.removeEventListener("change", onChange);
    },[setMenuOpened]);

    return (
        <button 
            className={cn(
                s.menu_btn, 
                className
            )
        }>
            {!isMenuOpened && (
                <Image 
                    src="/menu.svg"
                    width={35}
                    height={35}
                    alt={t("menuOpen")}

                    onClick={()=> setMenuOpened(true)}
                />
            )}
            {isMenuOpened && (
                <Image 
                    src="/cross.svg"
                    width={35}
                    height={35}
                    alt={t("menuClose")}

                    onClick={()=> setMenuOpened(false)}
                />
            )}
        </button>
    );
};