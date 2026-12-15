# Plano de Implementação & Tarefas (SDD Fase 2–3 + Auditoria UX/UI & CRO)

## 1. Mapeamento Exato de Ativos (`/public/images/`)

| ID no PRD | Arquivo Real em `/public/images/` | Seção / Aplicação | Proporção & Otimização |
| :--- | :--- | :--- | :--- |
| `logo-tree-tecnologia` | `/images/logo-tree-mark.webp` | `Navbar` (Header fixo) | Símbolo oficial recortado, `30 KB`, `priority` |
| `logo-tree-footer` | `/images/logo-tree.webp` | `Footer` (Rodapé) | Logo oficial completo, `38 KB`, `loading="lazy"` |
| `img-srv-ativos-rede` | `/images/srv-ativos-rede.webp` | Seção 1 (`#ativos-rede`) — Ativos de Rede | `aspect-video` (`16:9`), `85 KB`, `object-cover`, `loading="lazy"` |
| `img-srv-redes-estruturadas` | `/images/srv-redes-estruturadas.webp` | Seção 2 (`#redes-estruturadas`) — Redes Estruturadas | `aspect-video` (`16:9`), `76 KB`, `object-cover`, `loading="lazy"` |
| `img-srv-suporte-ti` | `/images/srv-suporte-ti.webp` | Seção 3 (`#ti-in-loco`) — Atendimento TI In Loco | `aspect-video` (`16:9`), `88 KB`, `object-cover`, `loading="lazy"` |
| `img-srv-telecom` | `/images/srv-telecom.webp` | Seção 4 (`#telecom`) — Telecomunicações | `aspect-video` (`16:9`), `89 KB`, `object-cover`, `loading="lazy"` |
| `img-srv-ponto-apoio` | `/images/srv-ponto-apoio.webp` | Seção 5 (`#ponto-apoio`) — Ponto de Apoio e Logística Reversa | `aspect-video` (`16:9`), `109 KB`, `object-cover`, `loading="lazy"` |

## 2. Lista de Tarefas Ordenada por Dependência

- [x] **T1 — Inspeção & Ativos:** Processar logo oficial da Tree Tecnologia (`logo-tree.webp`, `logo-tree-mark.webp` e `src/app/icon.png`) e converter as 5 imagens `16:9` para `.webp` (< 110 KB cada).
- [x] **T2 — Configuração Base Next.js:** `package.json`, `tsconfig.json`, `next.config.ts` (AVIF/WebP habilitados), `postcss.config.mjs` e `tailwind.config.ts` (mapeado aos tokens CSS).
- [x] **T3 — Tokens, SEO & Dados Oficiais:** `src/app/globals.css`, `src/app/layout.tsx` (Skip Link + JSON-LD `ProfessionalService`), `src/lib/utils.ts` e `src/config/site.ts` (`(18) 99815-6737`, `contato@tree.tech.br`, `www.tree.tech.br`).
- [x] **T4 — Navegação & Primeira Dobra:** `Navbar` (scroll-spy ativo, backdrop, bloqueio de scroll, focus trap e retorno de foco no mobile) e `Hero` (foco regional Oeste Paulista + faixa explícita de municípios-polo).
- [x] **T5 — Core Business, Diferenciais & FAQ B2B:** `ServiceSection` (badges técnicos de domínio), `Differentials` (contraste WCAG AA + `scroll-mt-24`) e `FaqSection` (tratamento de objeções corporativas B2B).
- [x] **T6 — Conversão Multi-Canal, Rodapé & Composição:** `ContactCTA` (WhatsApp + solicitação por e-mail estruturado + cópia rápida), `Footer` (logo oficial completo e alvos `>= 44px`) e `src/app/page.tsx`.
- [x] **T7 — Validação Final:** `npx tsc --noEmit`, `npm run lint` e `npm run build` com código `0`.
