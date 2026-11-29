import { PageView } from './page/PageView'
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import services from "@/data_json/services.json";
import {
    BRAND,
    CONTACT,
    FOUNDER,
    FOUNDER_PROFILES,
    SITE_URL,
    jsonLd,
    localizedUrl,
    pageMetadata,
} from "@/helpers/seo";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.home" });

    // The layout's title template does not apply to a page in the same segment.
    return pageMetadata({
        locale,
        path: "/",
        title: `${t("title")} | ${BRAND}`,
        absoluteTitle: true,
        description: t("description"),
    });
}

// Same multiplier as PriceTag: price without commission = base * 2.5
const startingPrice = (price: number) => price * 2.5;

export default async function HomePage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const seo = await getTranslations({ locale, namespace: "Seo" });
    const svc = await getTranslations({ locale, namespace: "Services" });

    const organizationId = `${SITE_URL}/#organization`;

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ProfessionalService",
                "@id": organizationId,
                name: BRAND,
                url: localizedUrl(locale, "/"),
                logo: `${SITE_URL}/logo.png`,
                image: `${SITE_URL}/logo.png`,
                description: seo("orgDescription"),
                slogan: seo("ogSubtitle"),
                telephone: CONTACT.telephone,
                email: CONTACT.email,
                priceRange: "€€",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: CONTACT.locality,
                    addressRegion: CONTACT.region,
                    addressCountry: CONTACT.country,
                },
                areaServed: [
                    { "@type": "City", name: "Besançon" },
                    { "@type": "AdministrativeArea", name: "Doubs" },
                    { "@type": "AdministrativeArea", name: "Bourgogne-Franche-Comté" },
                    { "@type": "AdministrativeArea", name: "Île-de-France" },
                    { "@type": "City", name: "Lyon" },
                    { "@type": "City", name: "Strasbourg" },
                    { "@type": "City", name: "Lausanne" },
                    { "@type": "City", name: "Genève" },
                    { "@type": "Country", name: "France" },
                    { "@type": "Country", name: "Switzerland" },
                ],
                knowsAbout: [
                    "3D websites",
                    "WebGL",
                    "Three.js",
                    "Parallax scrolling",
                    "Interactive web animation",
                    "E-commerce",
                    "Booking systems",
                    "Marketplaces",
                    "Next.js",
                ],
                founder: {
                    "@type": "Person",
                    name: FOUNDER,
                    sameAs: FOUNDER_PROFILES,
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: seo("catalogName"),
                    itemListElement: services.map((s) => ({
                        "@type": "Offer",
                        priceCurrency: "EUR",
                        price: startingPrice(s.price),
                        priceSpecification: {
                            "@type": "PriceSpecification",
                            minPrice: startingPrice(s.price),
                            priceCurrency: "EUR",
                        },
                        itemOffered: {
                            "@type": "Service",
                            name: svc(`categories.${s.id}`),
                            description: svc(`cards.${s.id}.description`),
                            provider: { "@id": organizationId },
                        },
                    })),
                },
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: BRAND,
                url: SITE_URL,
                inLanguage: locale,
                publisher: { "@id": organizationId },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
            />
            <PageView />
        </>
    )
}
