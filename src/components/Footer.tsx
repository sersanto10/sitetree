import Image from "next/image";
import { Globe, Mail, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { footerStyles } from "./Footer.styles";

export function Footer() {
  const { brand, contact, footer, footerNavLinks } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsAppMessage
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.container}>
        <div className={footerStyles.grid}>
          <div>
            <a
              href="#inicio"
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright"
              aria-label={`${brand.name} — voltar ao topo`}
            >
              <span className={footerStyles.brandPlate}>
                <Image
                  id={brand.footerLogoId}
                  src={brand.logoFullSrc}
                  alt={brand.logoAlt}
                  width={156}
                  height={98}
                  loading="lazy"
                  className={footerStyles.brandLogo}
                />
              </span>
            </a>
            <p className={footerStyles.brandSummary}>{footer.brandSummary}</p>
          </div>

          <div>
            <p className={footerStyles.colHeading}>{footer.contactTitle}</p>
            <ul className={footerStyles.list}>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerStyles.link}
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-brandTealBright" aria-hidden="true" />
                  <span>{contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={footerStyles.link}>
                  <Mail className="h-4 w-4 shrink-0 text-brandCyan" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={brand.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerStyles.link}
                >
                  <Globe className="h-4 w-4 shrink-0 text-brandCyan" aria-hidden="true" />
                  <span>{brand.websiteDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className={footerStyles.colHeading}>{footer.linksTitle}</p>
            <nav aria-label="Links do rodapé">
              <ul className={footerStyles.list}>
                {footerNavLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={footerStyles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className={footerStyles.colHeading}>{footer.coverageTitle}</p>
            <p className={footerStyles.coverageText}>{footer.coverageText}</p>
            <span className={footerStyles.coveragePill}>
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brandTealBright" aria-hidden="true" />
              <span>Presidente Prudente - SP</span>
            </span>
          </div>
        </div>

        <div className={footerStyles.bottomBar}>
          <p>
            &copy; {currentYear} {footer.copyright}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#8FA8B9]">
            {brand.websiteDisplay} • Presidente Prudente - SP • Oeste Paulista
          </p>
        </div>
      </div>
    </footer>
  );
}
