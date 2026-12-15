import { siteConfig } from "@/config/site";

export function ConfidenceBand() {
  const { confidenceBand } = siteConfig;

  return (
    <div
      aria-label="Posicionamento operacional regional"
      className="relative z-10 bg-gradient-to-r from-[#074470] via-brandBlue to-[#0A8A8B] py-5 text-white shadow-[0_12px_32px_rgba(7,28,50,0.16)]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center sm:px-6 lg:flex-row lg:gap-6 lg:px-8 lg:text-left">
        <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#B7EAFF]">
          {confidenceBand.tagLeft}
        </span>
        <p className="text-sm font-semibold leading-snug text-white sm:text-base">
          {confidenceBand.message}
        </p>
        <span className="hidden shrink-0 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#B7EAFF] lg:inline">
          {confidenceBand.tagRight}
        </span>
      </div>
    </div>
  );
}
