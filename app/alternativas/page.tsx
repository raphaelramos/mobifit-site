import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import Script from "next/script";
import Footer from "@/components/footer";
import Platform from "@/components/platform";
import Comparison from "@/components/comparison";
import AlternativesFaq from "@/components/alternatives-faq";
import { SITE_URL, toAbsoluteUrl } from "@/src/site";

export async function generateMetadata(): Promise<Metadata> {
  const messages = (await getMessages()) as {
    alternativesPage: {
      metadata: {
        title: string;
        description: string;
        keywords: string;
      };
    };
  };

  const meta = messages.alternativesPage.metadata;

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    robots: "index, follow",
    applicationName: "MobiFit",
    publisher: "MobiFit",
    category: "fitness",
    openGraph: {
      type: "website",
      url: toAbsoluteUrl("/alternativas"),
      title: meta.title,
      description: meta.description,
      siteName: "MobiFit",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "MobiFit vs Hevy, Lyfta & Gymrats — Alternatives Comparison",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: "/alternativas",
      languages: {
        en: `${SITE_URL}/alternativas`,
        pt: `${SITE_URL}/alternativas`,
        es: `${SITE_URL}/alternativas`,
        "x-default": `${SITE_URL}/alternativas`,
      },
    },
  };
}

type FaqItem = {
  question: string;
  answer: string;
};

export default async function AlternativesPage() {
  const t = await getTranslations();
  const faqItems = t.raw("alternativesFaq.items") as FaqItem[];

  return (
    <main className="mf-home">
      {/* SoftwareApplication Schema */}
      <Script
        id="mobifit-alternatives-schema-app"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "MobiFit",
            url: toAbsoluteUrl("/alternativas"),
            description: t("alternativesPage.metadata.description"),
            applicationCategory: "FitnessApplication",
            operatingSystem: "Android, iOS",
            isAccessibleForFree: true,
            isSimilarTo: [
              { "@type": "SoftwareApplication", name: "Hevy" },
              { "@type": "SoftwareApplication", name: "Lyfta" },
              { "@type": "SoftwareApplication", name: "Gymrats" },
              { "@type": "SoftwareApplication", name: "Strong" },
              { "@type": "SoftwareApplication", name: "Fitbod" },
            ],
            featureList: [
              "Offline workout tracking",
              "HD exercise video library",
              "AI personal trainer & diet generator",
              "Group fitness challenges & leaderboards",
            ],
          }),
        }}
      />

      {/* FAQPage Schema — comparison-specific questions */}
      <Script
        id="mobifit-alternatives-schema-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      {/* BreadcrumbList Schema */}
      <Script
        id="mobifit-alternatives-schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: toAbsoluteUrl("/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: t("alternativesPage.hero.eyebrow"),
                item: toAbsoluteUrl("/alternativas"),
              },
            ],
          }),
        }}
      />

      <section className="mf-hero mf-hero--alternatives">
        <div className="container">
          <div className="mf-section-header" style={{ marginBottom: 32 }}>
            <span className="mf-comparison-badge">
              {t("alternativesPage.hero.eyebrow")}
            </span>
            <h1 className="mf-hero-title" style={{ marginTop: 12 }}>
              {t("alternativesPage.hero.title")}
            </h1>
            <p className="mf-hero-description" style={{ margin: "16px auto 32px" }}>
              {t("alternativesPage.hero.description")}
            </p>
            <Platform className="mf-store-buttons" />
          </div>
        </div>
      </section>

      <Comparison />

      <section className="mf-features-section">
        <div className="container">
          <div className="mf-feature-intro" style={{ textAlign: "center", maxWidth: 840, margin: "0 auto" }}>
            <h2>{t("alternativesPage.whySwitch.title")}</h2>
            <p style={{ marginTop: 16, fontSize: "1.1rem", lineHeight: 1.65 }}>
              {t("alternativesPage.whySwitch.description")}
            </p>
          </div>
        </div>
      </section>

      <AlternativesFaq />

      <Footer />
    </main>
  );
}
