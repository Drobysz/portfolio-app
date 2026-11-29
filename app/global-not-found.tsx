import { 
    ASCIIBackground 
} from "@/components/animations/ASCIIBackground/ASCIIBackground";
import { routing } from "@/i18n/routing";
import cn from "classnames";
import "./[locale]/globals.css";
import Link from "next/link";
import type { Metadata } from "next";

const locale = routing.defaultLocale;

export const metadata: Metadata = {
    title: "404 – Page introuvable | Drobysz Web",
    robots: { index: false },
};

export default async function GlobalNotFound() {
    return (
        <html lang={locale}>
            <body className='bg-[#0a0a0a] h-screen'>
                <div
                    className={cn(
                        "h-screen flex w-full", 
                        "justify-center items-center"
                    )}
                >
                    <ASCIIBackground />
                    <div 
                        className={cn(
                            "h-screen absolute inset-0",
                            "bg-linear-to-b from-black/50",
                            "to-black/60"
                        )}
                    />
                    <div 
                        className={cn(
                            "h-screen absolute inset-0",
                            "bg-linear-to-t from-[#0a0a0a] from-5%",
                            "to-[#0a0a0a]/5 to-60% z-10"
                        )}
                    />
                    <div className="flex flex-col items-center gap-3 z-20">
                        <h1 className={cn(
                            "text-9xl font-bold",
                            "bg-clip-text text-transparent",
                            "bg-linear-to-b from-neutral-300",
                            "to-neutral-800",
                            "max-[920px]:text-7xl",
                            "max-[640px]:text-5xl",
                            "max-[360px]:text-4xl"
                        )}>
                            404 not found
                        </h1>

                        <Link
                            className="hover:underline text-white/60 text-xl"
                            href="/"
                        >
                            Go back
                        </Link>
                    </div>
                </div>
            </body>
        </html>
    )
}
