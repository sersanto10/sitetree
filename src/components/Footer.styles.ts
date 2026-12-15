export const footerStyles = {
  footer: "bg-navyDeep pb-24 pt-16 text-[#BBCFDD] sm:pb-10",
  container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  grid: "grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] lg:gap-12",
  brandPlate:
    "inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.2)]",
  brandLogo: "h-12 w-auto object-contain",
  brandSummary: "mt-4 max-w-xs text-sm leading-relaxed text-[#9BB4C7]",
  colHeading:
    "font-mono text-xs font-bold uppercase tracking-[0.14em] text-brandTealBright",
  list: "mt-4 space-y-1",
  link:
    "inline-flex min-h-[44px] items-center gap-2 rounded-lg text-sm text-[#BBCFDD] transition-colors hover:text-brandCyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan",
  coverageText: "mt-4 text-sm leading-relaxed text-[#9BB4C7]",
  coveragePill:
    "mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#D6E4EE]",
  bottomBar:
    "mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#8FA8B9] sm:flex-row sm:items-center sm:justify-between sm:pr-36",
} as const;
