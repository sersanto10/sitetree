export const heroStyles = {
  section:
    "relative flex min-h-[680px] items-end overflow-hidden bg-navy pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24",
  bgImage: "object-cover object-[72%_center] scale-[1.02]",
  overlayDirectional:
    "pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,20,36,0.97)_0%,rgba(7,28,50,0.88)_48%,rgba(7,28,50,0.52)_100%)]",
  overlayVignette:
    "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,20,36,0.45)_0%,transparent_35%,rgba(5,20,36,0.75)_100%)]",
  container: "relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
  layoutGrid:
    "grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14",
  contentCol: "max-w-2xl",
  eyebrow:
    "animate-hero-reveal inline-flex max-w-full items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#A7F3D0] sm:text-xs",
  eyebrowDot:
    "h-2.5 w-2.5 shrink-0 rounded-full bg-brandTealBright shadow-[0_0_0_6px_rgba(45,212,191,0.18)]",
  headline:
    "animate-hero-reveal-delay-1 mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tighter text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]",
  headlineAccent: "text-brandTealBright",
  subheadline:
    "animate-hero-reveal-delay-2 mt-5 max-w-[60ch] text-base leading-relaxed text-[#E2EDF5] sm:text-lg",
  ctaGroup:
    "animate-hero-reveal-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4",
  primaryCta:
    "inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-brandTeal to-brandBlue px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_34px_rgba(10,160,155,0.28)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright active:scale-[0.98] sm:w-auto sm:text-sm",
  secondaryCta:
    "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan active:scale-[0.98] sm:w-auto sm:text-sm",
  trustList:
    "mt-9 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 sm:grid-cols-2",
  trustItem: "inline-flex items-center gap-2 text-xs font-medium text-[#D5E3EE] sm:text-sm",
  trustIcon: "h-4 w-4 shrink-0 text-brandTealBright",
  telemetryCard:
    "relative overflow-hidden rounded-2xl border border-white/15 bg-[#051C30]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-md sm:p-7",
  telemetryStatus:
    "inline-flex items-center gap-1.5 rounded-full border border-brandTealBright/30 bg-brandTeal/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#5EEAD4]",
  telemetryTitle:
    "mt-4 font-display text-lg font-bold leading-snug text-white sm:text-xl",
  hubBanner:
    "mt-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5",
  hubLabel: "font-mono text-[11px] font-semibold tracking-wide text-[#99F6E4]",
  nodesGrid: "mt-4 space-y-2.5",
  nodeRow:
    "flex flex-col border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0",
  nodeLabel: "font-mono text-[10px] uppercase tracking-wider text-[#9BB4C7]",
  nodeValue: "mt-0.5 text-sm font-semibold text-white",
  cardFooterLink:
    "mt-5 inline-flex min-h-[44px] w-full items-center justify-between border-t border-white/15 pt-4 font-mono text-xs font-bold uppercase tracking-wider text-brandTealBright transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright",
} as const;
