import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import Platform from "@/components/platform";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import Script from "next/script";

type FaqItem = { question: string; answer: string };

function Phone({ locale, screen, label, className = "", isLcp = false }: { locale: string; screen: string; label: string; className?: string; isLcp?: boolean }) {
  return <div className={`land-phone ${className}`}><div className="land-phone-screen"><Image src={`/images/screens/${locale}/${screen}.png`} alt={label} width={1206} height={2622} sizes="(max-width: 700px) 52vw, 310px" preload={isLcp} fetchPriority={isLcp ? "high" : undefined} /></div></div>;
}

export default async function Home() {
  const t = await getTranslations();
  const locale = await getLocale();
  const lang = ["pt", "en", "es"].includes(locale) ? locale : "en";
  const faqItems = t.raw("faq.items") as FaqItem[];
  const steps = ["together", "plan", "train", "track"] as const;
  const screens = ["groups-ranking", "workout-plans", "home", "tracking"];

  return <main className="land">
    <Script id="mobifit-schema-app" type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"MobileApplication",name:"MobiFit",url:"https://mobifit.app",description:t("metadata.description"),applicationCategory:"FitnessApplication",operatingSystem:"Android, iOS",isAccessibleForFree:true,inLanguage:["pt","en","es"],sameAs:["https://play.google.com/store/apps/details?id=app.mobifit","https://apps.apple.com/us/app/mobifit-start/id6737747199"]})}} />
    <Script id="mobifit-schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqItems.map(item=>({"@type":"Question",name:item.question,acceptedAnswer:{"@type":"Answer",text:item.answer}}))})}} />
    <section className="land-hero"><div className="container land-hero-inner">
      <div className="land-hero-copy"><h1>{t("landing.heroTitle")}<em>{t("landing.heroAccent")}</em></h1><p>{t("landing.heroDescription")}</p><Platform className="land-stores" /></div>
      <div className="land-hero-art"><div className="land-orbit land-orbit-one" /><div className="land-orbit land-orbit-two" /><Phone locale={lang} screen="home" label={t("landing.train.title")} className="land-hero-phone land-hero-phone-back" /><Phone locale={lang} screen="groups-ranking" label={t("landing.together.title")} className="land-hero-phone land-hero-phone-front" isLcp /><span className="land-float land-float-top">✦ {t("landing.floatOne")}</span><span className="land-float land-float-bottom">↗ {t("landing.floatTwo")}</span></div>
    </div></section>
    <section className="land-intro" id="features"><div className="container"><span className="land-kicker">01 / {t("landing.introKicker")}</span><div className="land-intro-grid"><h2>{t("landing.introTitle")}</h2><p>{t("landing.introDescription")}</p></div><div className="land-quick-grid"><div><strong>01</strong><span>{t("landing.quickOne")}</span></div><div><strong>02</strong><span>{t("landing.quickTwo")}</span></div><div><strong>03</strong><span>{t("landing.quickThree")}</span></div></div></div></section>
    <section className="land-journey"><div className="container">{steps.map((step,index)=><article className={`land-step land-step-${step}`} key={step}><div className="land-step-copy"><span className="land-kicker">0{index+2} / {t(`landing.${step}.kicker`)}</span><h2>{t(`landing.${step}.title`)}</h2><p>{t(`landing.${step}.description`)}</p><span className="land-step-tag">{t(`landing.${step}.tag`)}</span></div><div className="land-step-visual"><div className="land-visual-glow"/><Phone locale={lang} screen={screens[index]} label={t(`landing.${step}.title`)} /></div></article>)}</div></section>
    <section className="land-ai"><div className="container land-ai-grid"><div className="land-ai-copy"><span className="land-kicker">06 / {t("landing.ai.kicker")}</span><h2>{t("landing.ai.title")}</h2><p>{t("landing.ai.description")}</p><div className="land-ai-pills"><span>{t("landing.ai.pillOne")}</span><span>{t("landing.ai.pillTwo")}</span></div></div><div className="land-ai-visual"><div className="land-ai-halo"/><Phone locale={lang} screen="ai" label={t("landing.ai.title")} /></div></div></section>
    <section className="land-cta"><div className="container"><span className="land-kicker">MOBIFIT / {t("landing.ctaKicker")}</span><h2>{t("landing.ctaTitle")}</h2><p>{t("landing.ctaDescription")}</p><Platform className="land-stores" /></div></section>
    <Faq /><Footer />
  </main>;
}
