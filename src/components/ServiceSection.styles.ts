export const serviceSectionStyles = {
  wrapperSection: "relative bg-white py-16 sm:py-20 lg:py-24",
  headerContainer: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  sectionHeader: "max-w-3xl",
  sectionEyebrow:
    "font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-brandTeal",
  sectionTitle:
    "mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]",
  sectionTitleHighlight: "text-brandBlue",
  sectionDescription: "mt-4 max-w-[65ch] text-base leading-relaxed text-inkMuted sm:text-lg",
  servicesList: "mt-12 space-y-16 sm:mt-16 sm:space-y-20 lg:space-y-24",
  article: "scroll-mt-24",
  grid: "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16",
  mediaColDefault: "lg:order-1",
  mediaColReversed: "lg:order-2",
  textColDefault: "lg:order-2",
  textColReversed: "lg:order-1",
  mediaCard:
    "group relative aspect-video w-full overflow-hidden rounded-2xl border border-lineSoft bg-ice shadow-[0_18px_42px_rgba(7,28,50,0.10)] transition-all duration-300 hover:border-[#A7D4EF] hover:shadow-[0_24px_52px_rgba(7,28,50,0.14)]",
  mediaImage:
    "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
  mediaOverlay:
    "pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-navy/15",
  mediaBadge:
    "pointer-events-none absolute left-3 top-3 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-navy/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md sm:left-4 sm:top-4",
  categoryRow: "flex flex-wrap items-center gap-2.5",
  codePill:
    "rounded-lg border border-brandTeal/25 bg-[#E6F7F6] px-2.5 py-0.5 font-mono text-xs font-bold text-brandTeal",
  categoryText: "font-mono text-xs font-bold uppercase tracking-widest text-brandBlue",
  title:
    "mt-3 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl",
  subtitle: "mt-3 text-base font-semibold leading-relaxed text-inkBody sm:text-lg",
  description: "mt-3 text-sm leading-relaxed text-inkMuted sm:text-base",
  deliverablesList: "mt-5 space-y-2.5",
  deliverableItem: "flex items-start gap-2.5 text-sm text-inkBody sm:text-base",
  deliverableIcon: "mt-0.5 h-4 w-4 shrink-0 text-brandTeal",
  ctaWrap: "mt-7",
  ctaButton:
    "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-brandBlue/25 bg-ice px-5 py-3 text-sm font-bold text-brandBlue transition-all hover:border-brandBlue hover:bg-brandBlue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue active:scale-[0.98] sm:w-auto",
} as const;
