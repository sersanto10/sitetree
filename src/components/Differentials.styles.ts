export const differentialsStyles = {
  section:
    "bg-process-dark relative scroll-mt-24 overflow-hidden py-16 text-white sm:py-20 lg:py-24",
  gridOverlay: "bg-tech-grid-dark pointer-events-none absolute inset-0",
  container: "relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  header: "mx-auto max-w-3xl text-center",
  eyebrow:
    "font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-[#5EEAD4]",
  title:
    "mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]",
  titleHighlight: "text-brandCyan",
  description: "mt-4 text-base leading-relaxed text-[#B8CDD9] sm:text-lg",
  stepsWrap: "relative mt-14 lg:mt-16",
  connectorLine:
    "pointer-events-none absolute left-10 right-10 top-8 hidden h-px bg-gradient-to-r from-transparent via-brandTealBright/55 to-transparent lg:block",
  grid: "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8",
  stepItem: "relative flex flex-col items-center text-center",
  circleBadge:
    "relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brandTeal to-brandBlue font-display text-lg font-bold text-white shadow-[0_12px_28px_rgba(10,160,155,0.3)] ring-8 ring-[#08223A]",
  iconRow:
    "mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brandTealBright",
  stepTitle: "mt-2 font-display text-lg font-bold text-[#5EEAD4]",
  stepDescription: "mt-2 max-w-[30ch] text-sm leading-relaxed text-[#C8D9E5]",
  highlightTag:
    "mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-medium text-[#E2EDF5]",
} as const;
