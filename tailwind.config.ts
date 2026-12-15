import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "var(--bg-navy)",
        navyDeep: "var(--bg-navy-deep)",
        navyMid: "var(--bg-navy-mid)",
        ice: "var(--bg-ice)",
        cool: "var(--bg-cool)",
        brandBlue: "var(--brand-blue)",
        brandBlueBright: "var(--brand-blue-bright)",
        brandTeal: "var(--brand-teal)",
        brandTealBright: "var(--brand-teal-bright)",
        brandCyan: "var(--brand-cyan)",
        inkPrimary: "var(--ink-primary)",
        inkBody: "var(--ink-body)",
        inkMuted: "var(--ink-muted)",
        lineSoft: "var(--line-soft)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
