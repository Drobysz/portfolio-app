import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getTranslations } from "next-intl/server";
import { BRAND } from "@/helpers/seo";

export const alt = `${BRAND} — agence web 3D à Besançon`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Seo" });

    const logo = await readFile(join(process.cwd(), "public/logo.png"));
    const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 64,
                    padding: "0 96px",
                    background: "linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 60%, #2a2a2a 100%)",
                    color: "white",
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoSrc} width={240} height={299} alt="" />
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
                        {BRAND}
                    </div>
                    <div style={{ fontSize: 44, color: "#d4d4d4" }}>
                        {t("tagline")}
                    </div>
                    <div style={{ fontSize: 32, color: "#a3a3a3", maxWidth: 700 }}>
                        {t("ogSubtitle")}
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
