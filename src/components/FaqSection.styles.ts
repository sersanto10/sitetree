export const faqSectionStyles = {
  section:
    "relative scroll-mt-24 bg-cool py-16 sm:py-20 lg:py-24",
  container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  layout:
    "grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16",
  headerCol: "lg:pt-2",
  eyebrow:
    "font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-brandTeal",
  title:
    "mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]",
  titleHighlight: "text-brandBlue",
  description: "mt-4 text-base leading-relaxed text-inkMuted sm:text-lg",
  darkCta:
    "mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_26px_rgba(7,28,50,0.18)] transition-all hover:bg-navyMid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue active:scale-[0.98] sm:w-auto",
  directMeta:
    "mt-6 rounded-2xl border border-lineSoft bg-white p-4 text-sm leading-relaxed text-inkMuted shadow-[0_6px_20px_rgba(7,28,50,0.04)]",
  listCol: "divide-y divide-[#CFDCE5] border-y border-[#CFDCE5]",
  itemCard: "transition-colors",
  triggerButton:
    "flex min-h-[76px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brandBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue",
  questionWrap: "flex items-baseline gap-4",
  numberBadge:
    "w-6 shrink-0 font-mono text-xs font-extrabold tracking-wider text-brandTeal",
  questionText: "font-display text-base font-bold text-navy sm:text-lg",
  plusBox:
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B4C9D7] text-brandBlue transition-all duration-200",
  plusBoxOpen:
    "rotate-45 border-brandTeal bg-brandTeal text-white",
  answerPanel:
    "pb-6 pl-10 pr-4 text-sm leading-relaxed text-[#475D73] sm:text-base",
} as const;
