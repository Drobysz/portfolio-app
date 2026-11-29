"use client"

import { useWindowWidth } from "@/hooks";
import Image from "next/image";
import { useContext, useEffect } from "react";
import { AppContext } from "@/app/[locale]/context/app.context";
import cn from "classnames";
import { useTranslations } from "next-intl";

export const MenuBtn = ({className}: {className: string})=> {
    const isDesktop = useWindowWidth(770) as boolean;
    const { isMenuOpened, setMenuOpened } = useContext(AppContext);
    const t = useTranslations("Alt");

    useEffect(()=> {
        if (isDesktop)
            setMenuOpened(false);
    },[isDesktop]);

    return (
        <div className={cn("hover:opacity-80 hover:scale-105 transition-all duration-200 ", className)}>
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
        </div>
    );
};