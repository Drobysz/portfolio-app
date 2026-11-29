import { 
  Header, 
  Footer, 
  SidebarMenu,
  LangBar,
  NotificationBar,
  MouseGuide,
  SmoothScrollContextProvider,
} from "./layout/index";
import styles from "./layout/GridLayout.module.scss"
import { AppContextProvider } from "./context/app.context";
import "./globals.css";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { BRAND, FOUNDER, OG_LOCALES, SITE_URL } from "@/helpers/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.home" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${t("title")} | ${BRAND}`,
      template: `%s | ${BRAND}`,
    },
    description: t("description"),
    applicationName: BRAND,
    authors: [{ name: FOUNDER }],
    creator: FOUNDER,
    publisher: BRAND,
    openGraph: {
      type: "website",
      siteName: BRAND,
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
    },
    twitter: {
      card: "summary_large_image",
    },
    verification: {
      google: "YPsgssNgzOwk63pQZpw3N40fT1VS6kRiQMjpJ8fL8JE"
    }
  };
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className='bg-[#0a0a0a]'>
        <NextIntlClientProvider>
          <SmoothScrollContextProvider>
            <AppContextProvider>
              <SidebarMenu />
              <NotificationBar />
              <MouseGuide />
              <div className={styles.wrapper}>
                  <LangBar />
                  <Header className={styles.header}/>
                  <main className={styles.main}> 
                    {children}
                  </main>
                  <Footer className={styles.footer}/>
              </div>
            </AppContextProvider>
          </SmoothScrollContextProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};
