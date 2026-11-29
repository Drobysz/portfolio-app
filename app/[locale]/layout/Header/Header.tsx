"use client"

import cn from "classnames";
import { useContext } from "react";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { AppContext } from "../../context/app.context";
import { useWindowWidth } from "@/hooks";
import { useTranslations } from "next-intl";

import { 
    DownloadBtn, 
    Navbar, 
    Logo 
} from "@/components";

import { 
    HeaderWrapper, 
    MenuBtn 
} from "./_components";

type HeaderType = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const Header = ({className}: HeaderType)=> {
    const t = useTranslations("Layout");
    const { isVisible } = useContext(AppContext);
    const width = useWindowWidth() as number;
    const canShowPagination = 
        (!isVisible && width >= 900) || 
        (isVisible && width >= 1120);

    return (
        <HeaderWrapper 
            className={className}
            canShowPagination={canShowPagination}
        >
            <Logo 
                titleClassName={cn({
                    ["max-[490px]:hidden"]: isVisible,
                })}
                isVisible={!isVisible}
            />
            {/* Always in the HTML and hidden in CSS, so it doesn't pop in
                after hydration. The key remounts it when the JS breakpoint
                flips, so the tab cursor re-measures its position. */}
            <Navbar
                key={String(canShowPagination)}
                className={cn({
                    ["max-[899px]:hidden"]: !isVisible,
                    ["max-[1119px]:hidden"]: isVisible,
                })}
            />
            <div className="flex gap-2 items-center">
                <DownloadBtn 
                    href="/resume/CV_Drobyshevski.pdf"
                    downloadFileName="Drobyshevski_CV"
                >
                    {t("downloadCv")}
                </DownloadBtn>
                <MenuBtn className={cn({
                    ["min-[900px]:hidden"]: !isVisible,
                    ["min-[1120px]:hidden"]: isVisible,
                })}/>
            </div>
        </HeaderWrapper>
    );
};
