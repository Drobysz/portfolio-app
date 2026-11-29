import { BackgroundLines } from "@/components/animations/BackgroundLines";
import { ProjectIntro, ProjectsFeed } from "./_sections/index";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/helpers/seo";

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

export default function ProjectPage (){
    return (
        <div className="flex flex-col gap-15 max-[780px]:gap-5">
            <ProjectIntro />
            <ProjectsFeed />
            <BackgroundLines className="-z-10"/>
        </div>
    );
};
