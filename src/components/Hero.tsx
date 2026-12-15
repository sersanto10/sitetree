import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check, MapPin, MessageSquare, Radio } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { heroStyles } from "./Hero.styles";

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsAppMessage
  );

  const { hero } = siteConfig;

  return (
    <section id="inicio" className={heroStyles.section}>
      <Image
        src="/images/srv-suporte-ti.webp"
        alt="Técnico de Field Service da Tree Tecnologia realizando atendimento presencial em rack corporativo"
        fill
        priority
        sizes="100vw"
        className={heroStyles.bgImage}
      />
      <div className={heroStyles.overlayDirectional} aria-hidden="true" />
      <div className={heroStyles.overlayVignette} aria-hidden="true" />

      <div className={heroStyles.container}>
        <div className={heroStyles.layoutGrid}>
          <div className={heroStyles.contentCol}>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowDot} aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1 className={heroStyles.headline}>
              {hero.headlinePrefix}{" "}
              <span className={heroStyles.headlineAccent}>{hero.headlineAccent}</span>
            </h1>

            <p className={heroStyles.subheadline}>{hero.subheadline}</p>

            <div className={heroStyles.ctaGroup}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={heroStyles.primaryCta}
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{hero.primaryCta}</span>
              </a>

              <a href="#ativos-rede" className={heroStyles.secondaryCta}>
                <span>{hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
              </a>
            </div>

            <ul className={heroStyles.trustList}>
              {hero.trustPoints.map((point) => (
                <li key={point} className={heroStyles.trustItem}>
                  <Check className={heroStyles.trustIcon} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside aria-label="Resumo operacional regional">
            <div className={heroStyles.telemetryCard}>
              <span className={heroStyles.telemetryStatus}>
                <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{hero.telemetryPanel.status}</span>
              </span>

              <h2 className={heroStyles.telemetryTitle}>{hero.telemetryPanel.title}</h2>

              <div className={heroStyles.hubBanner}>
                <MapPin className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
                <span className={heroStyles.hubLabel}>{hero.telemetryPanel.hubLabel}</span>
              </div>

              <div className={heroStyles.nodesGrid}>
                {hero.telemetryPanel.nodes.map((node) => (
                  <div key={node.label} className={heroStyles.nodeRow}>
                    <span className={heroStyles.nodeLabel}>{node.label}</span>
                    <span className={heroStyles.nodeValue}>{node.value}</span>
                  </div>
                ))}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={heroStyles.cardFooterLink}
              >
                <span>{hero.telemetryPanel.actionLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
