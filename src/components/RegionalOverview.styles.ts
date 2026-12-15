export const regionalOverviewStyles = {
  section:
    "relative scroll-mt-24 bg-gradient-to-b from-white to-ice py-16 sm:py-20 lg:py-24",
  container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  grid: "grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14",
  eyebrow:
    "font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-brandTeal",
  title:
    "mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]",
  titleHighlight: "text-brandBlue",
  description:
    "mt-4 max-w-[60ch] text-base leading-relaxed text-inkMuted sm:text-lg",
  citiesWrap: "mt-6",
  citiesLabel:
    "font-mono text-[11px] font-bold uppercase tracking-wider text-navy/75",
  citiesList: "mt-3 flex flex-wrap gap-2",
  cityPill:
    "inline-flex items-center rounded-lg border border-lineSoft bg-white px-3 py-1.5 font-mono text-xs font-medium text-navy shadow-[0_2px_8px_rgba(7,28,50,0.04)]",
  cityPillHub:
    "border-brandBlue/30 bg-[#E6F4F9] font-bold text-brandBlue",
  actionLink:
    "mt-7 inline-flex min-h-[44px] items-center gap-2 border-b-2 border-brandBlue/30 pb-1 font-mono text-xs font-extrabold uppercase tracking-wider text-brandBlue transition-colors hover:border-brandTeal hover:text-brandTeal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue",
  card:
    "relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-[0_22px_55px_rgba(7,28,50,0.14)] sm:p-10",
  cardGlow:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_14%,rgba(10,160,155,0.34),transparent_48%)]",
  cardRing:
    "pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full border border-white/10",
  watermark:
    "pointer-events-none select-none font-display text-7xl font-bold leading-none tracking-tighter text-white/[0.09] sm:text-8xl",
  cardEyebrow:
    "mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-brandTealBright",
  cardTitle:
    "mt-2 font-display text-2xl font-bold leading-snug text-white sm:text-[1.75rem]",
  cardDescription:
    "mt-3 text-sm leading-relaxed text-[#C8D9E5] sm:text-base",
} as const;
