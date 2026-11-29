import { Links, Timeline, Hero } from "./_sections/index";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/helpers/seo";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.history" });

  return pageMetadata({
    locale,
    path: "/history",
    title: t("title"),
    description: t("description"),
  });
}

export default function Home() {
  return (
    <>
      <Hero />
      <Timeline />
      <Links />
    </>
  );
}
