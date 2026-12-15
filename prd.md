# PRD — Product Requirements Document: Website Tree Tecnologia (Field Service B2B)

## 1. Visão Geral do Produto
- **Projeto:** Landing Page Institucional B2B — Tree Tecnologia
- **Metodologia:** SDD (Specification-Driven Development)
- **Posicionamento Central:** Parceiro técnico regional de Field Service, Infraestrutura de TI, Redes, Telecomunicações e Logística Técnica atuando em **Presidente Prudente - SP e todo o Oeste Paulista**.
- **Público-Alvo:** Empresas parceiras, integradoras de TI, operadoras de telecom, grandes redes com filiais no interior e gestores que precisam de atendimento técnico presencial confiável sob demanda na região.

## 2. Requisito Arquitetural Crítico (Fator de Ordem)
- **Responsividade 100% (Mobile-First):** O layout deve ser construído prioritariamente para dispositivos móveis (`360px+`), escalando de forma fluida para tablets (`768px+`) e desktops (`1024px+` / `1280px+`).
- **Critérios Obrigatórios:**
  - Zero rolagem horizontal (`overflow-x: hidden`).
  - Menu de navegação mobile com drawer/hambúrguer acessível.
  - Botões de conversão (WhatsApp/Contato) com área de toque mínima de `44px` de altura e largura total no mobile.
  - Imagens com `aspect-video` (`16:9`) e `object-cover` para evitar cortes ou distorções em qualquer tela.

## 3. Identidade Visual & Design System
- **Tema:** Dark Mode Tech Profissional.
- **Paleta de Cores:**
  - *Background Principal:* `#090D16` (Obsidian Slate)
  - *Superfícies / Cards:* `#111827` (`bg-slate-900/60`, `backdrop-blur-md`, borda `border-slate-800`)
  - *Cor Primária (Brand & CTAs):* `#10B981` (Emerald 500)
  - *Cor Secundária (Tech & Conectividade):* `#06B6D4` (Cyan 500)
  - *Tipografia:* `#F8FAFC` (Títulos) e `#94A3B8` (Textos de apoio).
- **Fontes:** `Inter` (corpo e títulos) e `JetBrains Mono` (badges técnicos e indicadores).

## 4. Mapeamento de Ativos Visuais (Assets)
Os arquivos locais (Logo + 5 imagens geradas no Nano Banana em 16:9) devem ser alocados conforme a tabela abaixo:

| ID no Código | Arquivo Sugerido (`/public/images/`) | Local de Aplicação |
| :--- | :--- | :--- |
| `logo-tree-tecnologia` | `logo-tree.png` (ou `.svg`) | Header (Navbar fixa) |
| `logo-tree-footer` | `logo-tree.png` (ou `.svg`) | Footer |
| `img-srv-ativos-rede` | `srv-ativos-rede.webp` | Seção 1: Ativos de Rede |
| `img-srv-redes-estruturadas` | `srv-redes-estruturadas.webp` | Seção 2: Redes Estruturadas |
| `img-srv-suporte-ti` | `srv-suporte-ti.webp` | Seção 3: Atendimento TI In Loco |
| `img-srv-telecom` | `srv-telecom.webp` | Seção 4: Telecomunicações |
| `img-srv-ponto-apoio` | `srv-ponto-apoio.webp` | Seção 5: Ponto de Apoio e Logística Reversa |

## 5. Requisitos Funcionais (RF)

### RF01 — Header Responsivo
- Logo à esquerda, links de navegação suave (`#inicio`, `#ativos-rede`, `#redes-estruturadas`, `#ti-in-loco`, `#telecom`, `#ponto-apoio`, `#contato`) e botão CTA *"Acionar Equipe Técnica"*.
- No mobile: ícone hambúrguer abrindo menu suspenso limpo com todos os links e botão CTA.

### RF02 — Hero Section (Foco Regional B2B)
- Deixar explícito na primeira dobra: atendimento em **todo o Oeste Paulista (região de Presidente Prudente - SP)** em parceria com empresas que têm demanda técnica na região.
- CTAs diretos para contato comercial/acionamento via WhatsApp e rolagem para os serviços.

### RF03 — Seções de Serviços (Core Business)
Layout Z-Pattern alternado no desktop e empilhado (imagem no topo, texto abaixo) no mobile:
1. **Ativos de Rede (`img-srv-ativos-rede`):** Instalação, configuração e substituição de Roteadores, Switches e Access Points.
2. **Redes Estruturadas (`img-srv-redes-estruturadas`):** Instalação e reparo de cabeamento estruturado, certificação de pontos e organização de racks.
3. **Atendimento Técnico de TI In Loco (`img-srv-suporte-ti`):** Field Service presencial, suporte a estações, servidores, periféricos e Smart Hands para equipes remotas.
4. **Telecomunicações (`img-srv-telecom`):** Instalação, configuração e manutenção de centrais telefônicas (PABX analógico, digital e IP/VoIP), ramais e troncos.
5. **Ponto de Apoio e Logística Reversa (`img-srv-ponto-apoio`):** Disponibilidade de ponto de apoio à equipe técnica na região, com recebimento, conferência, distribuição de peças/materiais e logística reversa.

### RF04 — Seção de Diferenciais B2B
- Grid responsivo (1 coluna mobile, 2 tablet, 4 desktop) destacando: Cobertura no Oeste Paulista, Foco em Parcerias/SLA, Smart Hands em Campo e Base Logística Local.

### RF05 — CTA Final & Footer
- Banner de conversão focado em fechar parcerias técnicas e atendimento sob demanda via WhatsApp.
- Rodapé com logo, área de cobertura (Presidente Prudente e Oeste Paulista) e links de navegação.

## 6. Requisitos Não-Funcionais (RNF)
- **RNF01 (Performance):** Imagens otimizadas em `.webp` com `loading="lazy"` (exceto logo).
- **RNF02 (SEO Local):** Meta tags otimizadas para buscas como *"Field Service Presidente Prudente"*, *"Atendimento técnico TI Oeste Paulista"*, *"Ponto de apoio técnico logística reversa Presidente Prudente"* e *"Instalação switches roteadores Oeste Paulista"*.
- **RNF03 (Acessibilidade):** Tags semânticas (`header`, `nav`, `main`, `section`, `footer`), atributos `alt` descritivos e contraste adequado.