import Image from "next/image";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { serviceSectionStyles } from "./ServiceSection.styles";

export function ServiceSection() {
  const { servicesSectionHeader, services } = siteConfig;

  return (
    <section className={serviceSectionStyles.wrapperSection} aria-labelledby="core-business-heading">
      <div className={serviceSectionStyles.headerContainer}>
        <Reveal className={serviceSectionStyles.sectionHeader}>
          <p className={serviceSectionStyles.sectionEyebrow}>{servicesSectionHeader.eyebrow}</p>
          <h2 id="core-business-heading" className={serviceSectionStyles.sectionTitle}>
            {servicesSectionHeader.titlePrefix}{" "}
            <span className={serviceSectionStyles.sectionTitleHighlight}>
              {servicesSectionHeader.titleHighlight}
            </span>
          </h2>
          <p className={serviceSectionStyles.sectionDescription}>
            {servicesSectionHeader.description}
          </p>
        </Reveal>

        <div className={serviceSectionStyles.servicesList}>
          {services.map((service) => {
            const whatsappUrl = buildWhatsAppUrl(
              siteConfig.contact.whatsappNumber,
              service.whatsappMessage
            );

            return (
              <article
                key={service.id}
                id={service.id}
                className={serviceSectionStyles.article}
              >
                <Reveal>
                  <div className={serviceSectionStyles.grid}>
                    <div
                      className={
                        service.reverseOnDesktop
                          ? serviceSectionStyles.mediaColReversed
                          : serviceSectionStyles.mediaColDefault
                      }
                    >
                      <div className={serviceSectionStyles.mediaCard}>
                        <Image
                          id={service.imageId}
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className={serviceSectionStyles.mediaImage}
                        />
                        <div className={serviceSectionStyles.mediaOverlay} aria-hidden="true" />
                        <span className={serviceSectionStyles.mediaBadge}>
                          <span>{service.code}</span>
                          <span className="text-white/40">/</span>
                          <span className="text-brandTealBright">{service.badgeTag}</span>
                        </span>
                      </div>
                    </div>

                    <div
                      className={cn(
                        service.reverseOnDesktop
                          ? serviceSectionStyles.textColReversed
                          : serviceSectionStyles.textColDefault
                      )}
                    >
                      <div className={serviceSectionStyles.categoryRow}>
                        <span className={serviceSectionStyles.codePill}>{service.code}</span>
                        <span className={serviceSectionStyles.categoryText}>{service.category}</span>
                      </div>

                      <h3 className={serviceSectionStyles.title}>{service.title}</h3>
                      <p className={serviceSectionStyles.subtitle}>{service.subtitle}</p>
                      <p className={serviceSectionStyles.description}>{service.description}</p>

                      <ul className={serviceSectionStyles.deliverablesList}>
                        {service.deliverables.map((item) => (
                          <li key={item} className={serviceSectionStyles.deliverableItem}>
                            <CheckCircle2
                              className={serviceSectionStyles.deliverableIcon}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={serviceSectionStyles.ctaWrap}>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={serviceSectionStyles.ctaButton}
                        >
                          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Solicitar {service.title}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
