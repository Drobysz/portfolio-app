import { Suspense } from "react";
import { ProjectPage } from "./ProjectPage/ProjectPage";
import { FullScreenSpin } from "@/components/index";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getProjectBySlug } from "@/queries/getProjectsServer";
import { pageMetadata } from "@/helpers/seo";

type Params = Promise<{ locale: string; project: string }>;

const trimDescription = (text: string, max = 160) =>
    text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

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
    const { project: slug } = await params;
    const { project, apiAvailable } = await getProjectBySlug(slug);

    // Real 404 status for unknown slugs. If the API is down, let the client try.
    if (apiAvailable && !project) {
        notFound();
    }

    return (
        <Suspense fallback={<FullScreenSpin />}>
            <ProjectPage slug={slug} />
        </Suspense>
    );
};
