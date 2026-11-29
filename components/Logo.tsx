import { doppelganger } from "@/fonts/fonts";
import Image from "next/image";
import cn from "classnames";
import { useTranslations } from "next-intl";

export const Logo = ({
    className, 
    titleClassName,
    isVisible
}: {
    className?: string, 
    titleClassName?: string,
    isVisible: boolean
})=> {
    const t = useTranslations("Alt");

    return (
        <div className={cn(
            "h-full flex gap-3 items-center", 
            className
        )}>
            <Image
                className="h-auto max-[445px]:w-7.5"
                src="/logo.png"
                height={40}
                width={35}
                alt={t("logo")}
            />
            {isVisible &&
                <p className={cn(
                    'text-3xl text-white pt-2 shrink-0 max-[445px]:hidden', 
                    doppelganger.className, 
                    titleClassName
                )}>
                    Drobysz Web
                </p>
            }
        </div>
    );
};
