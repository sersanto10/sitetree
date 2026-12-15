"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, MessageSquare, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { navbarStyles } from "./Navbar.styles";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#inicio");
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsAppMessage
  );

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={navbarStyles.header}>
      <div className={navbarStyles.container}>
        <a
          href="#inicio"
          onClick={handleCloseMenu}
          className={navbarStyles.brandLink}
          aria-label={`${siteConfig.brand.name} — voltar ao início`}
        >
          <Image
            id={siteConfig.brand.headerLogoId}
            src={siteConfig.brand.logoFullSrc}
            alt={siteConfig.brand.logoAlt}
            width={160}
            height={100}
            priority
            className={navbarStyles.brandLogo}
          />
          <span className={navbarStyles.brandTextWrap}>
            <span className={navbarStyles.brandSub}>{siteConfig.brand.shortTagline}</span>
          </span>
        </a>

        <nav className={navbarStyles.desktopNav} aria-label="Navegação principal">
          <ul className={navbarStyles.navList}>
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      navbarStyles.navLink,
                      isActive && navbarStyles.navLinkActive
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={navbarStyles.desktopCta}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{siteConfig.headerCtaLabel}</span>
          </a>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className={navbarStyles.mobileToggle}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <>
          <div
            className={navbarStyles.mobileBackdrop}
            onClick={handleCloseMenu}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação mobile"
            className={navbarStyles.mobileDrawer}
          >
            <nav aria-label="Navegação mobile">
              <ul className={navbarStyles.mobileNavList}>
                {siteConfig.navLinks.map((link) => {
                  const isActive = activeHash === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={handleCloseMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          navbarStyles.mobileNavLink,
                          isActive && navbarStyles.mobileNavLinkActive
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-inkMuted" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={navbarStyles.mobileCtaWrap}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCloseMenu}
                className={navbarStyles.mobileCta}
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.headerCtaLabel}</span>
              </a>
              <p className={navbarStyles.mobileMetaText}>
                WhatsApp B2B: {siteConfig.contact.whatsappDisplay} • {siteConfig.contact.email}
              </p>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
