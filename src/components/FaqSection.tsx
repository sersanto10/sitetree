"use client";

import { useState } from "react";
import { MessageSquare, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { faqSectionStyles } from "./FaqSection.styles";

export function FaqSection() {
  const { faqSection, contact } = siteConfig;
  const [openId, setOpenId] = useState<string>(faqSection.items[0]?.id ?? "");

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsAppMessage
  );

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className={faqSectionStyles.section}
      aria-labelledby="faq-b2b-heading"
    >
      <div className={faqSectionStyles.container}>
        <div className={faqSectionStyles.layout}>
          <Reveal className={faqSectionStyles.headerCol}>
            <p className={faqSectionStyles.eyebrow}>{faqSection.eyebrow}</p>
            <h2 id="faq-b2b-heading" className={faqSectionStyles.title}>
              {faqSection.titlePrefix}{" "}
              <span className={faqSectionStyles.titleHighlight}>
                {faqSection.titleHighlight}
              </span>
            </h2>
            <p className={faqSectionStyles.description}>{faqSection.description}</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={faqSectionStyles.darkCta}
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{faqSection.ctaLabel}</span>
            </a>

            <div className={faqSectionStyles.directMeta}>
              Canal comercial e alinhamento técnico:{` `}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-brandBlue underline decoration-brandBlue/30 underline-offset-4 hover:text-brandTeal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
              >
                {contact.email}
              </a>{" "}
              •{" "}
              <a
                href={contact.phoneHref}
                className="font-semibold text-navy underline decoration-navy/25 underline-offset-4 hover:text-brandBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
              >
                {contact.whatsappDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className={faqSectionStyles.listCol}>
              {faqSection.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-trigger`;

                return (
                  <div key={item.id} className={faqSectionStyles.itemCard}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={faqSectionStyles.triggerButton}
                      >
                        <span className={faqSectionStyles.questionWrap}>
                          <span className={faqSectionStyles.numberBadge}>{item.number}</span>
                          <span className={faqSectionStyles.questionText}>{item.question}</span>
                        </span>
                        <span
                          className={cn(
                            faqSectionStyles.plusBox,
                            isOpen && faqSectionStyles.plusBoxOpen
                          )}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={faqSectionStyles.answerPanel}
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
