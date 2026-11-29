import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

/**
 * Public URL of the site, without a trailing slash.
 * Set NEXT_PUBLIC_APP_URL in the production environment (e.g. https://drobysz.fr).
 */
export const SITE_URL = (
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3000"
).replace(/\/$/, "");

export const BRAND = "Drobysz Web";
export const FOUNDER = "Alexander Drobysz";

export const CONTACT = {
    telephone: "+33663620395",
    email: "alexdrobyszfr@gmail.com",
    locality: "Besançon",
    department: "Doubs",
    region: "Bourgogne-Franche-Comté",
    country: "FR",
};

export const FOUNDER_PROFILES = [
    "https://www.linkedin.com/in/alexander-drobyshevski-9656b2330",
    "https://github.com/Drobysz",
];

export const OG_LOCALES: Record<string, string> = {
    fr: "fr_FR",
    en: "en_GB",
    de: "de_DE",
};

type Locale = (typeof routing.locales)[number];

/** "/projects" + "fr" -> "https://site/fr/projects" */
export const localizedUrl = (locale: string, path = "/") => {
    const clean = path === "/" ? "" : path;
    return `${SITE_URL}/${locale}${clean}`;
};

/** Canonical URL for a page + hreflang map (used by the sitemap). */
export const languageAlternates = (path = "/") => {
    const languages: Record<string, string> = {};

    for (const locale of routing.locales as readonly Locale[]) {
        languages[locale] = localizedUrl(locale, path);
    }
    // Same as next-intl's `Link` header: the unprefixed URL redirects by browser language.
    languages["x-default"] = `${SITE_URL}${path === "/" ? "" : path}`;

    return languages;
};

/**
 * Full metadata for a page. Next.js replaces (does not merge) nested objects
 * such as `openGraph` coming from the layout, so every page rebuilds them here.
 */
export const pageMetadata = ({
    locale,
    path,
    title,
    description,
    absoluteTitle = false,
    images,
}: {
    locale: string;
    path: string;
    title: string;
    description: string;
    absoluteTitle?: boolean;
    images?: Array<{ url: string; alt?: string }>;
}): Metadata => {
    const fullTitle = absoluteTitle ? title : `${title} | ${BRAND}`;
    const url = localizedUrl(locale, path);

    // Fallback to the generated app/[locale]/opengraph-image, which child pages
    // lose as soon as they define their own `openGraph` object.
    images ??= [{ url: `${SITE_URL}/${locale}/opengraph-image`, alt: BRAND }];

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "website",
            siteName: BRAND,
            locale: OG_LOCALES[locale],
            alternateLocale: routing.locales
                .filter((l) => l !== locale)
                .map((l) => OG_LOCALES[l]),
            title: fullTitle,
            description,
            url,
            ...(images ? { images } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            ...(images ? { images: images.map((i) => i.url) } : {}),
        },
    };
};

/** @id of the ProfessionalService node declared on the home page. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Short Organization node for other pages to point at the home page one. */
export const organizationRef = (locale: string) => ({
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: BRAND,
    url: localizedUrl(locale, "/"),
});

/** BreadcrumbList from [name, path] pairs, home first. */
export const breadcrumbList = (
    locale: string,
    items: Array<{ name: string; path: string }>,
) => ({
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: localizedUrl(locale, item.path),
    })),
});

const SCRIPT_UNSAFE: Record<string, string> = {
    "<": "\\u003c",
    ">": "\\u003e",
    "&": "\\u0026",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029",
};

/**
 * JSON.stringify that is safe to inline inside a <script> tag: no "<" left
 * to close the tag or open a comment, plus ">", "&" and the JS line
 * separators for defense in depth. JSON.parse reads the escapes back as is.
 * Render it through the <JsonLd> component rather than directly.
 */
export const jsonLd = (data: unknown) =>
    JSON.stringify(data).replace(
        /[<>&\u2028\u2029]/g,
        (char) => SCRIPT_UNSAFE[char],
    );
