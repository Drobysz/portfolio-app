import { BackgroundLines } from "@/components/animations/BackgroundLines";
import { JsonLd } from "@/components";
import { ProjectIntro, ProjectsFeed } from "./_sections/index";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  breadcrumbList,
  BRAND,
  localizedUrl,
  organizationRef,
  pageMetadata,
} from "@/helpers/seo";
import { getProjectsServer } from "@/queries/getProjectsServer";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.projects" });

  return pageMetadata({
    locale,
    path: "/projects",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ProjectPage ({
  params
}: {
  params: Promise<{ locale: string }>;
}){
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.projects" });
    const nav = await getTranslations({ locale, namespace: "Layout.nav" });
    const projects = await getProjectsServer();
    const url = localizedUrl(locale, "/projects");

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": `${url}#page`,
                url,
                name: t("title"),
                description: t("description"),
                inLanguage: locale,
                publisher: organizationRef(locale),
                // Left out when the API is down rather than published empty.
                ...(projects?.length && {
                    mainEntity: {
                        "@type": "ItemList",
                        numberOfItems: projects.length,
                        itemListElement: projects.map((p, i) => ({
                            "@type": "ListItem",
                            position: i + 1,
                            name: p.title,
                            url: localizedUrl(locale, `/projects/${p.slug}`),
                        })),
                    },
                }),
            },
            breadcrumbList(locale, [
                { name: BRAND, path: "/" },
                { name: nav("1"), path: "/projects" },
            ]),
        ],
    };

    return (
        <div className="flex flex-col gap-15 max-[780px]:gap-5">
            <JsonLd data={structuredData} />
            <ProjectIntro />
            <ProjectsFeed />
            <BackgroundLines className="-z-10"/>
        </div>
    );
};
