import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { SITE_URL } from "@/src/site";
import SiteHeader from "@/components/site-header";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const messages = await getMessages();

  return {
    metadataBase: new URL(SITE_URL),
    title: messages.metadata.title as string,
    description: messages.metadata.description as string,
    keywords: messages.metadata.keywords as string,
    robots: "index, follow",
    applicationName: "MobiFit",
    authors: [{ name: "Raphael Ramos", url: "https://raphaelramos.dev" }],
    creator: "Raphael Ramos",
    publisher: "MobiFit",
    category: "fitness",
    openGraph: {
      type: "website",
      url: "https://mobifit.app",
      title: messages.metadata.title as string,
      description: messages.metadata.description as string,
      siteName: "MobiFit",
    },
    alternates: {
      canonical: "/",
      languages: {
        en: `${SITE_URL}/`,
        pt: `${SITE_URL}/`,
        es: `${SITE_URL}/`,
        "x-default": `${SITE_URL}/`,
      },
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo.png" type="image/png" sizes="56x56" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="apple-itunes-app" content="app-id=6737747199" />
      </head>
      <body>
        <NextIntlClientProvider>
          <SiteHeader />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
