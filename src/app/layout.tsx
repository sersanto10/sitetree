import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.websiteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.brand.websiteUrl,
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.brand.name,
    images: [
      {
        url: "/images/srv-ativos-rede.webp",
        width: 1280,
        height: 720,
        alt: siteConfig.brand.logoAlt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brand.name,
  url: siteConfig.brand.websiteUrl,
  logo: `${siteConfig.brand.websiteUrl}${siteConfig.brand.logoFullSrc}`,
  image: `${siteConfig.brand.websiteUrl}/images/srv-ativos-rede.webp`,
  description: siteConfig.seo.description,
  telephone: "+55-18-99815-6737",
  email: siteConfig.contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Presidente Prudente",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: siteConfig.coverageCities.map((city) => ({
    "@type": "City",
    name: city.replace(" (Hub)", ""),
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-white font-sans text-inkBody antialiased selection:bg-brandTeal/20 selection:text-navy">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-xl focus:bg-brandBlue focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-brandTeal"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
