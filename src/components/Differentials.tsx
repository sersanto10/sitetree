import { MapPin, PackageCheck, ShieldCheck, Wrench } from "lucide-react";
import { siteConfig, type IDifferentialItem } from "@/config/site";
import { Reveal } from "./Reveal";
import { differentialsStyles } from "./Differentials.styles";

function renderDifferentialIcon(iconName: IDifferentialItem["iconName"]) {
  switch (iconName) {
    case "map-pin":
      return <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "wrench":
      return <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "package-check":
      return <PackageCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function Differentials() {
  const { differentialsSection } = siteConfig;

  return (
    <section
      id="diferenciais"
      className={differentialsStyles.section}
      aria-labelledby="differentials-heading"
    >
      <div className={differentialsStyles.gridOverlay} aria-hidden="true" />

      <div className={differentialsStyles.container}>
        <Reveal className={differentialsStyles.header}>
          <p className={differentialsStyles.eyebrow}>{differentialsSection.eyebrow}</p>
          <h2 id="differentials-heading" className={differentialsStyles.title}>
            {differentialsSection.titlePrefix}{" "}
            <span className={differentialsStyles.titleHighlight}>
              {differentialsSection.titleHighlight}
            </span>
          </h2>
          <p className={differentialsStyles.description}>{differentialsSection.description}</p>
        </Reveal>

        <div className={differentialsStyles.stepsWrap}>
          <div className={differentialsStyles.connectorLine} aria-hidden="true" />

          <div className={differentialsStyles.grid}>
            {differentialsSection.items.map((item, index) => (
              <Reveal key={item.code} delayMs={index * 70}>
                <article className={differentialsStyles.stepItem}>
                  <span className={differentialsStyles.circleBadge}>{item.stepNumber}</span>

                  <span className={differentialsStyles.iconRow}>
                    {renderDifferentialIcon(item.iconName)}
                    <span>{item.code}</span>
                  </span>

                  <h3 className={differentialsStyles.stepTitle}>{item.title}</h3>
                  <p className={differentialsStyles.stepDescription}>{item.description}</p>

                  <span className={differentialsStyles.highlightTag}>{item.highlight}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
