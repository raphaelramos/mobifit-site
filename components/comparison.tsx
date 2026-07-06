import { getTranslations } from "next-intl/server";

export default async function Comparison() {
  const t = await getTranslations("comparison");

  const matrix = [
    {
      key: "workoutLogging",
      mobifit: true,
      hevy: true,
      lyfta: true,
      gymrats: false,
    },
    {
      key: "exerciseLibrary",
      mobifit: true,
      hevy: true,
      lyfta: false,
      gymrats: false,
    },
    {
      key: "aiCoach",
      mobifit: true,
      hevy: false,
      lyfta: false,
      gymrats: false,
    },
    {
      key: "groupChallenges",
      mobifit: true,
      hevy: false,
      lyfta: false,
      gymrats: true,
    },
    {
      key: "noLoginRequired",
      mobifit: true,
      hevy: false,
      lyfta: false,
      gymrats: false,
    },
  ];

  return (
    <section className="mf-comparison-section" id="comparison">
      <div className="container">
        <div className="mf-section-header">
          <h2>{t("title")}</h2>
          <p className="mf-section-desc">{t("subtitle")}</p>
        </div>

        <div className="mf-comparison-cards">
          <article className="mf-comparison-card">
            <div className="mf-comparison-badge">vs Hevy</div>
            <h3>{t("hevyTitle")}</h3>
            <p>{t("hevyDesc")}</p>
          </article>

          <article className="mf-comparison-card">
            <div className="mf-comparison-badge">vs Lyfta</div>
            <h3>{t("lyftaTitle")}</h3>
            <p>{t("lyftaDesc")}</p>
          </article>

          <article className="mf-comparison-card">
            <div className="mf-comparison-badge">vs Gymrats</div>
            <h3>{t("gymratsTitle")}</h3>
            <p>{t("gymratsDesc")}</p>
          </article>
        </div>

        <div className="mf-comparison-table-wrapper">
          <table className="mf-comparison-table">
            <thead>
              <tr>
                <th>{t("featuresTable.feature")}</th>
                <th className="mf-highlight-col">{t("featuresTable.mobifit")}</th>
                <th>{t("featuresTable.hevy")}</th>
                <th>{t("featuresTable.lyfta")}</th>
                <th>{t("featuresTable.gymrats")}</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row) => (
                <tr key={row.key}>
                  <td>{t(`featuresTable.${row.key}` as unknown as Parameters<typeof t>[0])}</td>
                  <td className="mf-highlight-col">
                    {row.mobifit ? <span className="mf-check">✓</span> : <span className="mf-cross">✕</span>}
                  </td>
                  <td>{row.hevy ? <span className="mf-check">✓</span> : <span className="mf-cross">✕</span>}</td>
                  <td>{row.lyfta ? <span className="mf-check">✓</span> : <span className="mf-cross">✕</span>}</td>
                  <td>{row.gymrats ? <span className="mf-check">✓</span> : <span className="mf-cross">✕</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
