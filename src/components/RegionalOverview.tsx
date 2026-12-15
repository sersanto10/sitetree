import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { regionalOverviewStyles } from "./RegionalOverview.styles";

export function RegionalOverview() {
  const { regionalOverview, coverageCities, contact } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsAppMessage
  );

  return (
    <section
      id="cobertura"
      className={regionalOverviewStyles.section}
      aria-labelledby="regional-overview-heading"
    >
      <div className={regionalOverviewStyles.container}>
        <div className={regionalOverviewStyles.grid}>
          <Reveal>
            <p className={regionalOverviewStyles.eyebrow}>{regionalOverview.eyebrow}</p>
            <h2 id="regional-overview-heading" className={regionalOverviewStyles.title}>
              {regionalOverview.titlePrefix}{" "}
              <span className={regionalOverviewStyles.titleHighlight}>
                {regionalOverview.titleHighlight}
              </span>
            </h2>
            <p className={regionalOverviewStyles.description}>
              {regionalOverview.description}
            </p>

            <div className={regionalOverviewStyles.citiesWrap}>
              <p className={regionalOverviewStyles.citiesLabel}>
                Principais municípios atendidos a partir de Presidente Prudente:
              </p>
              <ul className={regionalOverviewStyles.citiesList}>
                {coverageCities.map((city, index) => (
                  <li
                    key={city}
                    className={cn(
                      regionalOverviewStyles.cityPill,
                      index === 0 && regionalOverviewStyles.cityPillHub
                    )}
                  >
                    {city}
                  </li>
                ))}
                <li className={regionalOverviewStyles.cityPill}>+ Demais cidades da região</li>
              </ul>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={regionalOverviewStyles.actionLink}
            >
              <span>{regionalOverview.actionLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delayMs={100}>
            <div className={regionalOverviewStyles.card}>
              <div className={regionalOverviewStyles.cardGlow} aria-hidden="true" />
              <div className={regionalOverviewStyles.cardRing} aria-hidden="true" />

              <div className="relative z-10">
                <span className={regionalOverviewStyles.watermark} aria-hidden="true">
                  {regionalOverview.card.watermark}
                </span>
                <p className={regionalOverviewStyles.cardEyebrow}>
                  {regionalOverview.card.eyebrow}
                </p>
                <h3 className={regionalOverviewStyles.cardTitle}>
                  {regionalOverview.card.title}
                </h3>
                <p className={regionalOverviewStyles.cardDescription}>
                  {regionalOverview.card.description}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
