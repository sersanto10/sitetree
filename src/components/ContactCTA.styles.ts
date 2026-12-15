export const contactCtaStyles = {
  section:
    "relative flex min-h-[540px] scroll-mt-24 items-center overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24",
  bgImage: "object-cover object-center",
  overlay:
    "pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,20,36,0.94)_0%,rgba(7,28,50,0.84)_50%,rgba(5,20,36,0.90)_100%)]",
  container: "relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8",
  badge:
    "inline-flex items-center gap-2 rounded-full border border-brandTealBright/30 bg-brandTeal/20 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#5EEAD4]",
  title:
    "mt-5 font-display text-3xl font-bold leading-[1.06] tracking-tighter text-white sm:text-5xl lg:text-[3.5rem]",
  titleHighlight: "text-brandTealBright",
  description:
    "mx-auto mt-5 max-w-[62ch] text-base leading-relaxed text-[#D6E4EE] sm:text-lg",
  actionsRow:
    "mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4",
  primaryCta:
    "inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-brandTeal to-brandBlue px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_34px_rgba(10,160,155,0.28)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright active:scale-[0.98] sm:w-auto sm:text-sm",
  secondaryEmailCta:
    "inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan active:scale-[0.98] sm:w-auto sm:text-sm",
  secondaryNote: "mt-5 font-mono text-xs text-[#A9C1D2]",
  channelsBar:
    "mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/15 bg-[#051C30]/80 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md sm:gap-4 sm:px-5",
  channelLink:
    "inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#E2EDF5] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright",
  copyButton:
    "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#5EEAD4] transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTealBright active:scale-[0.98]",
} as const;
