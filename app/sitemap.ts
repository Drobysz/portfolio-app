import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/helpers/seo";
import { getProjectsServer } from "@/queries/getProjectsServer";

// Rebuild the sitemap regularly so projects added in the admin show up.
export const revalidate = 3600;

const STATIC_PAGES: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
    { path: "/",         priority: 1.0, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "weekly"  },
    { path: "/history",  priority: 0.4, changeFrequency: "yearly"  },
    { path: "/resume",   priority: 0.3, changeFrequency: "yearly"  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const entries: MetadataRoute.Sitemap = [];

    for (const page of STATIC_PAGES) {
        for (const locale of routing.locales) {
            entries.push({
                url: localizedUrl(locale, page.path),
                changeFrequency: page.changeFrequency,
                priority: page.priority,
                alternates: { languages: languageAlternates(page.path) },
            });
        }
    }

    const projects = (await getProjectsServer()) ?? [];

    for (const project of projects) {
        const path = `/projects/${project.slug}`;

        for (const locale of routing.locales) {
            entries.push({
                url: localizedUrl(locale, path),
                lastModified: project.updated_at ?? undefined,
                changeFrequency: "monthly",
                priority: 0.6,
                images: project.project_image_url
                    ? [project.project_image_url]
                    : undefined,
                alternates: { languages: languageAlternates(path) },
            });
        }
    }

    return entries;
}
