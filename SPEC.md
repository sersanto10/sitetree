# Spec: Website Institucional B2B — Tree Tecnologia (Field Service & Infraestrutura)

> Documento vivo elaborado segundo a metodologia **SDD (Specification-Driven Development)**, integrando integralmente o [PRD.md](./PRD.md) e as diretrizes das skills `frontend-design` e arquitetura modular Next.js.

---

## 1. Objetivo (Objective)

Construir a landing page institucional B2B da **Tree Tecnologia**, posicionando a empresa como parceira técnica regional de **Field Service, Infraestrutura de TI, Redes Estruturadas, Telecomunicações e Ponto de Apoio / Logística Reversa** atuando em **Presidente Prudente - SP e todo o Oeste Paulista**.

### Fluxos Principais
- **Descoberta Mobile-First (`360px–430px+`):** Leitura fluida da proposta regional na primeira dobra, navegação por menu drawer/hambúrguer com fechamento automático ao clicar em âncoras e CTAs de WhatsApp em largura total (`w-full sm:w-auto`, altura `>= 44px`).
- **Exploração Técnica Z-Pattern:** 5 seções Core Business (`#ativos-rede`, `#redes-estruturadas`, `#ti-in-loco`, `#telecom`, `#ponto-apoio`) empilhadas no mobile (imagem 16:9 acima, texto abaixo) e alternadas no desktop (`lg:grid-cols-2`).
- **Conversão B2B:** Acionamento direto via WhatsApp com mensagem contextual por serviço ou parceria regional.

---

## 2. Direção de Design & Avaliação DFII (`frontend-design`)

### Direção Estética
- **Nome:** *NOC Industrial Utilitarian* ("Field Telemetry & Precision")
- **Âncora de Diferenciação:** Painel esquemático de telemetria regional na primeira dobra (nós de cobertura no Oeste Paulista com Presidente Prudente como hub central) e marcadores técnicos em `JetBrains Mono` (`SRV-01` a `SRV-05`) ao longo das seções.

### Índice DFII
| Dimensão | Nota (1–5) | Justificativa |
| :--- | :---: | :--- |
| **Aesthetic Impact** | 4 | Estética NOC autoral com `Space Grotesk`, grade técnica sutil e cantos instrumentais. |
| **Context Fit** | 5 | Coerente com integradoras de TI, operadoras de telecom e redes corporativas B2B. |
| **Implementation Feasibility** | 4 | Next.js App Router + Tailwind CSS + `next/image` com ativos locais em `/public/images/`. |
| **Performance Safety** | 4 | CSS-first motion (`prefers-reduced-motion`), `loading="lazy"` nas imagens de serviço, zero dependências pesadas. |
| **Consistency Risk** | 3 | Controle rigoroso do Z-Pattern e proporção `16:9` em todos os breakpoints. |

$$\text{DFII} = (4 + 5 + 4 + 4) - 3 = \mathbf{14}$$
**Classificação:** `12–15` (*Excelente — executar integralmente*).

### Sistema Visual (Design Tokens)
- **Fontes (`next/font/google`):** `Space Grotesk` (display/títulos), `Plus Jakarta Sans` (corpo), `JetBrains Mono` (badges/indicadores técnicos).
- **Cores (CSS Variables em `src/app/globals.css`):**
  - `--bg-obsidian: #090D16`
  - `--surface-card: #111827` (`bg-slate-900/60`, `backdrop-blur-md`, `border-slate-800`)
  - `--accent-emerald: #10B981`
  - `--accent-cyan: #06B6D4`
  - `--text-primary: #F8FAFC`
  - `--text-secondary: #94A3B8`

---

## 3. Tech Stack

- **Framework:** Next.js `^15.3.0` (App Router)
- **UI:** React `^19.1.0`, TypeScript `^5.7.0`, Tailwind CSS `^3.4.17`, Lucide React `^0.511.0`
- **Utilitários:** `clsx`, `tailwind-merge`
- **Validação / Qualidade:** `tsc --noEmit`, ESLint (`eslint-config-next`), `next build` (`npm run build`)

---

## 4. Commands

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

---

## 5. Project Structure

```text
E:\agy\
├── PRD.md
├── SPEC.md
├── PLAN.md
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── public/
│   └── images/
│       ├── logo-tree.svg
│       └── srv-*.{png|webp}            # 5 imagens reais 16:9 mapeadas após geração/inspeção
└── src/
    ├── app/
    │   ├── globals.css                 # Tokens CSS + utilitários NOC + overflow-x-hidden
    │   ├── layout.tsx                  # SEO local, fontes Google, metadata, html lang="pt-BR"
    │   └── page.tsx                    # Composição da landing page institucional
    ├── config/
    │   └── site.ts                     # Fonte centralizada: textos, links, WhatsApp e /public/images/
    ├── lib/
    │   └── utils.ts                    # Helpers cn() e formatWhatsAppUrl()
    └── components/
        ├── Navbar.tsx & Navbar.styles.ts
        ├── Hero.tsx & Hero.styles.ts
        ├── ServiceSection.tsx & ServiceSection.styles.ts
        ├── Differentials.tsx & Differentials.styles.ts
        ├── ContactCTA.tsx & ContactCTA.styles.ts
        └── Footer.tsx & Footer.styles.ts
```

---

## 6. Code Style

- Componentes React funcionais com tipagem estrita (`interface I...`) e estilos co-localizados em `*.styles.ts` (sem `style={{...}}` inline no JSX).
- Semântica HTML obrigatória: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Imagens locais via `next/image` (ou `<img>` otimizado) com `aspect-video` + `object-cover` e `loading="lazy"` para os 5 serviços.

---

## 7. Testing & Validation Strategy

- Verificação estática: `npx tsc --noEmit` + `npm run lint`.
- Verificação de build de produção: `npm run build` (garantindo compilação App Router, zero imports quebrados e validação de tipos Next.js).
- Auditoria manual de requisitos RF01–RF05 e RNF01–RNF03 contra `PRD.md` e `public/images/`.

---

## 8. Boundaries

- **Always do:** Preservar `overflow-x-hidden`, menu drawer funcional no mobile com fechamento ao clicar em links, botões WhatsApp `w-full sm:w-auto min-h-[44px]`, `aspect-video object-cover` e vinculação direta aos arquivos reais em `/public/images/`.
- **Ask first:** Alterar estrutura de seções do PRD ou adicionar dependências pesadas.
- **Never do:** Usar URLs externas de imagem, placeholders vazios, `Inter`/`Roboto` como fonte principal ou código incompleto (`// resto do código`).

---

## 9. Success Criteria

1. Todos os 6 arquivos em `/public/images/` existentes e mapeados 1:1 em `src/config/site.ts`.
2. Todas as 5 seções de serviço em Z-Pattern desktop (`lg:grid-cols-2`) e empilhadas no mobile (`360px+`).
3. Todos os CTAs de WhatsApp funcionais via `site.ts`, altura mínima `44px`, largura total no mobile.
4. `npx tsc --noEmit`, `npm run lint` e `npm run build` executados com sucesso (código `0`).
