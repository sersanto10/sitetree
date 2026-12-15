export const navbarStyles = {
  header:
    "fixed inset-x-0 top-0 z-50 border-b border-lineSoft bg-white/95 shadow-[0_6px_24px_rgba(7,28,50,0.06)] backdrop-blur-md",
  container:
    "mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[88px] sm:px-6 lg:px-8",
  brandLink:
    "group flex shrink-0 items-center gap-3 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue",
  brandLogo: "h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-12",
  brandTextWrap: "hidden flex-col xl:flex",
  brandSub:
    "font-mono text-[10px] font-semibold uppercase tracking-widest text-brandBlue",
  desktopNav: "hidden items-center gap-3 lg:flex xl:gap-5",
  navList: "flex items-center gap-1 xl:gap-2",
  navLink:
    "inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-semibold text-navy transition-colors hover:text-brandTeal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue xl:text-sm",
  navLinkActive:
    "bg-[#EBF7FA] text-brandBlue",
  desktopCta:
    "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-brandBlue to-brandTeal px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_rgba(8,95,146,0.24)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue active:scale-[0.98] xl:text-sm",
  mobileToggle:
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-lineSoft bg-ice text-navy transition-colors hover:border-brandTeal/50 hover:text-brandBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue lg:hidden",
  mobileBackdrop:
    "fixed inset-x-0 bottom-0 top-20 z-40 bg-navyDeep/70 backdrop-blur-sm sm:top-[88px] lg:hidden",
  mobileDrawer:
    "relative z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-lineSoft bg-white px-4 pb-6 pt-4 shadow-2xl shadow-navy/20 sm:max-h-[calc(100dvh-5.5rem)] lg:hidden",
  mobileNavList: "flex flex-col gap-1.5",
  mobileNavLink:
    "flex min-h-[44px] w-full items-center justify-between rounded-xl border border-transparent px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-lineSoft hover:bg-ice hover:text-brandBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue",
  mobileNavLinkActive:
    "border-brandBlue/25 bg-[#EBF7FA] text-brandBlue",
  mobileCtaWrap: "mt-4 flex flex-col gap-2.5 border-t border-lineSoft pt-4",
  mobileCta:
    "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brandBlue to-brandTeal px-4 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(8,95,146,0.24)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue active:scale-[0.98]",
  mobileMetaText:
    "text-center font-mono text-[11px] text-inkMuted",
} as const;
