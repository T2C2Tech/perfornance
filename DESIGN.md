# DESIGN SYSTEM — Performance Academia (Juiz de Fora – MG)

> **Referência Visual:** Extraído e adaptado do arquivo local `docs/design-system.html` (Google Stitch MCP não ativo neste ambiente), alinhado integralmente ao `BRIEFING.md` para equilibrar **acolhimento/proximidade** (público 30/40+) com **energia/performance**.

---

## 1. Paleta de Cores (Tokens & Contraste WCAG AA)

### Cores da Marca (Extraídas do Logotipo Oficial)
| Token | Hex | Uso Principal | Contraste / Acessibilidade |
| :--- | :--- | :--- | :--- |
| `--brand-cyan` | `#00839B` | Identidade, títulos de destaque, botões secundários, bordas ativas | Com texto `#FFFFFF`: **4.6:1 (AA)** |
| `--brand-cyan-hover` | `#006B7F` | Hover de elementos ciano | Com texto `#FFFFFF`: **6.0:1 (AA+)** |
| `--brand-cyan-bright` | `#00B4D8` | Acentos e destaques luminosos sobre fundo escuro (`#0F1419`) | Com fundo `#0F1419`: **8.4:1 (AAA)** |
| `--brand-cyan-soft` | `#E6F7FA` | Fundo de badges/kickers e destaques suaves (Light) | Com texto `#006B7F`: **5.5:1 (AA)** |
| `--brand-orange` | `#FF6B00` | **CTA Principal (WhatsApp / Aula Experimental)**, energia e movimento | Com texto `#0F1419`: **6.1:1 (AA+)** *(usar texto escuro `#0F1419` sobre laranja)* |
| `--brand-orange-hover` | `#E55A00` | Hover do CTA Principal | Com texto `#0F1419`: **5.2:1 (AA)** |
| `--brand-orange-text` | `#C2410C` | Texto de destaque laranja sobre fundo claro | Com fundo `#FFFFFF`: **5.2:1 (AA)** |

### Tema Claro (Padrão — Acolhedor e Limpo)
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-primary` | `#F8FAFC` | Fundo geral da página |
| `--bg-surface` | `#FFFFFF` | Cards, header sticky, modais e blocos elevados |
| `--bg-subtle` | `#F1F5F9` | Seções alternadas e áreas secundárias |
| `--text-primary` | `#0F1419` | Títulos e textos principais (contraste > 17:1) |
| `--text-secondary` | `#475569` | Parágrafos e descrições (contraste 7.5:1) |
| `--text-muted` | `#64748B` | Legendas, metadados e labels (contraste 4.7:1 — AA) |
| `--border-default` | `#E2E8F0` | Divisores, bordas de cards e inputs |
| `--shadow-card` | `0 4px 16px -2px rgba(15, 20, 25, 0.06)` | Elevação sutil de cards |

### Tema Escuro (Opcional / Toggle ou Seção de CTA Final de Alto Impacto)
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-primary-dark` | `#0F1419` | Fundo dark (ex: seção CTA Final ou modo escuro) |
| `--bg-surface-dark` | `#182028` | Cards em fundo dark |
| `--text-primary-dark` | `#F8FAFC` | Texto principal em fundo dark |
| `--text-secondary-dark` | `#CBD5E1` | Texto secundário em fundo dark |
| `--border-dark` | `#27323F` | Bordas em fundo dark |

### Cores Semânticas
- **Success:** `#16A34A` | **Warning:** `#D97706` | **Error:** `#DC2626`

---

## 2. Tipografia

- **Display (Títulos e Números de Destaque):** `'Chakra Petch', sans-serif` — transmite modernidade, precisão e performance esportiva sem ser agressiva.
- **Body (Corpo, Botões e UI):** `'Plus Jakarta Sans', sans-serif` — excelente legibilidade, traços amigáveis e acolhedores.

| Nível | Fonte | Tamanho | Peso | Line-Height | Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | Chakra Petch | `clamp(2.25rem, 5vw, 3.5rem)` (36px–56px) | `700` | `1.08` | `-0.02em` |
| **H2 (Seções)** | Chakra Petch | `clamp(1.75rem, 3vw, 2.25rem)` (28px–36px) | `700` | `1.15` | `-0.015em` |
| **H3 (Cards)** | Chakra Petch | `1.35rem` (21.6px) | `600` | `1.25` | `-0.01em` |
| **Lead (Subtítulo)** | Plus Jakarta Sans | `1.125rem` (18px) | `400` | `1.6` | `0` |
| **Body** | Plus Jakarta Sans | `1rem` (16px) | `400` / `500` | `1.6` | `0` |
| **Kicker / Badge** | Plus Jakarta Sans | `0.75rem` (12px) | `600` | `1.2` | `0.22em` (uppercase) |
| **Legenda / Small** | Plus Jakarta Sans | `0.875rem` (14px) | `500` | `1.5` | `0` |

---

## 3. Espaçamento e Grid
- **Container Máximo:** `1200px` (`max-w-[1200px] mx-auto px-6`).
- **Header Sticky:** Altura fixa de `72px`, fundo translúcido com `backdrop-filter: blur(12px)` e borda inferior `--border-default`.
- **Respiro entre Seções:** `py-16` (`64px`) no mobile e `py-24` (`96px`) no desktop. Hero com `pt-18 pb-14` (`72px` / `56px`).
- **Grid de Cards:**
  - Modalidades (4 itens): `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` com `gap-6` (`24px`).
  - Problema vs. Solução (2 colunas): `grid-cols-1 lg:grid-cols-2` com `gap-8` (`32px`).
  - Passos da Aula Experimental (3 colunas): `grid-cols-1 md:grid-cols-3` com `gap-6` (`24px`).
- **Largura de Leitura:** Limitar parágrafos de introdução a `max-w-[64ch]` para conforto visual.

---

## 4. Componentes Base
- **Raios de Borda (`border-radius`):**
  - Botões e inputs: `6px` (`--radius-sm`)
  - Cards padrão: `12px` (`--radius-md`)
  - Containers de destaque / fotos Hero: `16px` (`--radius-lg`)
  - Badges / Kickers: `9999px` (`--radius-pill`)
- **Botão Primário (CTA Principal — WhatsApp):**
  - Fundo `--brand-orange` (`#FF6B00`), texto `#0F1419`, fonte `Plus Jakarta Sans` `700`, `px-6 py-3` (ou `px-7 py-4` no Hero).
  - Hover: `--brand-orange-hover` (`#E55A00`), `translateY(-1px)` e sombra `0 10px 24px -6px rgba(255, 107, 0, 0.45)`.
- **Botão Secundário:**
  - Fundo `--brand-cyan` (`#00839B`), texto `#FFFFFF`, hover `--brand-cyan-hover` (`#006B7F`) com sombra suave ciano.
- **Botão Outline:**
  - Fundo transparente, borda `1.5px solid --border-default`, hover borda e texto `--brand-cyan`.
- **Cards:**
  - Fundo `--bg-surface` (`#FFFFFF`), borda `1px solid --border-default`, `border-radius: 12px`, padding `24px`, sombra `--shadow-card`. Hover suave com elevação e borda sutil.
- **Badges / Kickers:**
  - Fundo `--brand-cyan-soft` (`#E6F7FA`), texto `--brand-cyan`, uppercase, `letter-spacing: 0.22em`, `rounded-full`.
- **Logotipo Oficial:**
  - Arquivo `public/images/logo-performance.png` (símbolo dinâmico em laranja e ciano). Utilizar sobre fundo claro ou em badge circular/arredondado branco sobre fundos escuros.

---

## 5. Prompts de Direção de Arte para Imagens (Etapa 4)
- **Direção Geral:** Fotografia editorial realista e luminosa (estilo *lifestyle fitness* autêntico), evitando estética escura/agressiva de fisiculturismo extremo.
- **Elenco / Pessoas:** Adultos reais na faixa de **30 a 50 anos**, sorrindo de forma natural e concentrada, acompanhados por um instrutor atencioso em um ambiente espaçoso e organizado (sem multidão ao fundo).
- **Iluminação e Paleta:** Luz natural abundante entrando por janelas amplas, equipamentos modernos em tons neutros (grafite/preto/prata), com pequenos acentos sutis de magenta (`#9B1B7A`) ou verde-limão (`#76BC21`) em detalhes de roupas esportivas ou acessórios.
- **Assets Planejados:**
  1. **Hero Image (`hero-performance.png`):** Ambiente amplo e organizado de academia boutique/pequeno porte, instrutor orientando aluno(a) 35–45 anos em aparelho de musculação, luz natural, clima acolhedor e focado.
  2. **Card Musculação & Infraestrutura (`infra-musculacao.png`):** Aparelhos de musculação bem cuidados e espaçados, ambiente limpo e sem filas.
  3. **Card Pilates & Bem-estar (`modalidade-pilates.png`):** Sessão de Pilates em estúdio claro e acolhedor com instrutora acompanhando de perto.
  4. **Card Aulas Coletivas / Nutricionista (`modalidade-coletiva.png`):** Pequeno grupo animado em aula coletiva funcional, clima energético e amigável.
