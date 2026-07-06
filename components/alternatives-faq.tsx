import { getTranslations } from "next-intl/server";

type FaqItem = {
  question: string;
  answer: string;
};

export default async function AlternativesFaq() {
  const t = await getTranslations("alternativesFaq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section className="mf-faq-section" id="faq">
      <div className="container">
        <div className="mf-section-header">
          <h2>{t("title")}</h2>
          <p className="mf-section-desc">{t("subtitle")}</p>
        </div>

        <div className="mf-faq-grid">
          {items.map((item, index) => (
            <details key={index} className="mf-faq-card" open={index === 0}>
              <summary className="mf-faq-question">
                <span>{item.question}</span>
                <span className="mf-faq-icon" aria-hidden="true">+</span>
              </summary>
              <div className="mf-faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
