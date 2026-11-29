import { Suspense } from "react";
import { ProjectPage } from "./ProjectPage/ProjectPage";
import { FullScreenSpin, JsonLd } from "@/components/index";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getProjectBySlug } from "@/queries/getProjectsServer";
import {
    breadcrumbList,
    BRAND,
    localizedUrl,
    organizationRef,
    pageMetadata,
} from "@/helpers/seo";
import { Project } from "@/interfaces";

type Params = Promise<{ locale: string; project: string }>;

const trimDescription = (text: string, max = 160) =>
    text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

/** Unique technologies from the stacks, e.g. "Next.js, React" -> ["Next.js", "React"]. */
const technologies = (project: Project) => {
    const seen = new Map<string, string>();

    for (const stack of project.stacks ?? []) {
        for (const raw of stack.technologies?.split(",") ?? []) {
            const name = raw.trim();
            if (name && !seen.has(name.toLowerCase())) {
                seen.set(name.toLowerCase(), name);
            }
        }
    }

    return [...seen.values()];
};

const projectStructuredData = async (locale: string, project: Project) => {
    const nav = await getTranslations({ locale, namespace: "Layout.nav" });
    const path = `/projects/${project.slug}`;
    const images = [project.project_image_url, project.cover_image_url]
        .filter((url): url is string => Boolean(url));
    const keywords = [project.tag, ...technologies(project)]
        .filter((k): k is string => Boolean(k));

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${localizedUrl(locale, path)}#work`,
                name: project.title,
                url: localizedUrl(locale, path),
                ...(project.short_description && { description: project.short_description }),
                ...(images.length && { image: images }),
                ...(keywords.length && { keywords: keywords.join(", ") }),
                creator: organizationRef(locale),
            },
            breadcrumbList(locale, [
                { name: BRAND, path: "/" },
                { name: nav("1"), path: "/projects" },
                { name: project.title, path },
            ]),
        ],
    };
};

export async function generateMetadata({
    params
}: {
    params: Params
}): Promise<Metadata> {
    const { locale, project: slug } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.project" });
    const alt = await getTranslations({ locale, namespace: "Alt" });
    const { project } = await getProjectBySlug(slug);

    // TODO: use the SEO fields from the admin form once they exist.
    const title = project?.title ?? slug;
    const description = project?.short_description
        ? trimDescription(project.short_description)
        : t("description", { title });

    return pageMetadata({
        locale,
        path: `/projects/${slug}`,
        title: t("title", { title }),
        description,
        images: project?.project_image_url
            ? [{
                url: project.project_image_url,
                alt: alt("projectImage", { title }),
            }]
            : undefined,
    });
}

export default async function Page ({ params }: { params: Params }) {
    const { locale, project: slug } = await params;
    const { project, apiAvailable } = await getProjectBySlug(slug);

    // Real 404 status for unknown slugs. If the API is down, let the client try.
    if (apiAvailable && !project) {
        notFound();
    }

    const structuredData = project
        ? await projectStructuredData(locale, project)
        : null;

    return (
        <>
            {structuredData && <JsonLd data={structuredData} />}
            <Suspense fallback={<FullScreenSpin />}>
                <ProjectPage slug={slug} />
            </Suspense>
        </>
    );
};
