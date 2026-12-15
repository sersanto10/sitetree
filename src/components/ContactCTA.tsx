"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, Globe, Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { contactCtaStyles } from "./ContactCTA.styles";

export function ContactCTA() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsAppMessage
  );

  const mailtoUrl = buildMailtoUrl(
    siteConfig.contact.email,
    siteConfig.contact.defaultEmailSubject,
    siteConfig.contact.defaultEmailBody
  );

  const { finalCta, contact, brand } = siteConfig;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contato"
      className={contactCtaStyles.section}
      aria-labelledby="contact-cta-heading"
    >
      <Image
        src="/images/srv-ponto-apoio.webp"
        alt="Base logística e bancada técnica da Tree Tecnologia em Presidente Prudente"
        fill
        loading="lazy"
        sizes="100vw"
        className={contactCtaStyles.bgImage}
      />
      <div className={contactCtaStyles.overlay} aria-hidden="true" />

      <div className={contactCtaStyles.container}>
        <Reveal>
          <span className={contactCtaStyles.badge}>{finalCta.badge}</span>
          <h2 id="contact-cta-heading" className={contactCtaStyles.title}>
            {finalCta.titlePrefix}{" "}
            <span className={contactCtaStyles.titleHighlight}>{finalCta.titleHighlight}</span>
          </h2>
          <p className={contactCtaStyles.description}>{finalCta.description}</p>

          <div className={contactCtaStyles.actionsRow}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={contactCtaStyles.primaryCta}
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{finalCta.primaryCta}</span>
            </a>

            <a href={mailtoUrl} className={contactCtaStyles.secondaryEmailCta}>
              <Mail className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
              <span>{finalCta.emailCta}</span>
            </a>
          </div>

          <p className={contactCtaStyles.secondaryNote}>{finalCta.secondaryLabel}</p>

          <div className={contactCtaStyles.channelsBar}>
            <div className="inline-flex items-center gap-2">
              <a href={`mailto:${contact.email}`} className={contactCtaStyles.channelLink}>
                <Mail className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={contactCtaStyles.copyButton}
                aria-label="Copiar endereço de e-mail corporativo"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            <a href={contact.phoneHref} className={contactCtaStyles.channelLink}>
              <Phone className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
              <span>{contact.whatsappDisplay}</span>
            </a>

            <a
              href={brand.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={contactCtaStyles.channelLink}
            >
              <Globe className="h-4 w-4 shrink-0 text-brandCyan" aria-hidden="true" />
              <span>{brand.websiteDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
