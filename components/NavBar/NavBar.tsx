'use client'

import { CursorPosition } from "./NavBarProps.interface";
import { DetailedHTMLProps, HTMLAttributes, useState } from "react";
import cn from "classnames";
import { TabList, Cursor } from "./_components";
import { useTranslations } from "next-intl";

type NavbarType = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

export const Navbar = ({className}: NavbarType)=>{
    const t = useTranslations("Alt");

    // Position when tab is being hovered
    const [position, setPosition] = useState<CursorPosition>({
        left: 0,
        width: 0,
    });

    // Position when tab was clicked
    const [positionClicked, setPositionClicked] = useState<CursorPosition>({
        left: 0,
        width: 0,
    });

    return (
        <nav 
            aria-label={t("mainNav")}
            className={cn(
                "h-full relative flex",
                "gap-4 items-center",
                className
            )}
            onMouseLeave={()=> setPosition(positionClicked)}
        >
            <TabList 
                setPosition={setPosition}
                setPositionClicked={setPositionClicked}
            />
            <Cursor position={position}/>
        </nav>
    );
};
