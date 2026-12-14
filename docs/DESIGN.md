# Design System — Performance Academia

> **Referência Visual:** Extraído da identidade visual oficial da **Performance Academia** (banner/logotipo fornecido).
> **Google Stitch MCP:** Não ativo neste ambiente — direção visual e tokens definidos manualmente com rigor estético e validação de contraste WCAG AA/AAA.

---

## 1. Essência da Marca & Direção Visual

A identidade da **Performance Academia** combina **energia atlética** e **precisão geométrica**. O símbolo em formato de seta/triângulo dinâmico une o **Magenta Vibrante** (intensidade, movimento, presença) ao **Verde Lima** (energia, evolução, ação), equilibrados por uma tipografia geométrica larga de inspiração esportiva e fotografia luminosa de alto contraste.

- **Atmosfera:** Moderna, energética, limpa e orientada a resultados — evitando o clichê de academias exclusivamente "escuras e agressivas" ao equilibrar superfícies claras e arejadas com blocos escuros de alto impacto.
- **Motivo Geométrico:** Ângulos diagonais sutis (`clip-path` ou detalhes em 12°–15°) inspirados no ícone da marca para reforçar senso de direção e progresso.

---

## 2. Paleta de Cores (Tokens)

Todos os pares de texto/fundo abaixo atendem no mínimo ao padrão **WCAG AA** (contraste >= 4.5:1 para texto normal e >= 3:1 para texto grande/UI).

### Cores de Marca
| Token | Hex | Uso Principal | Contraste Validado |
| :--- | :--- | :--- | :--- |
| `--brand-magenta` | `#9B1B7A` | Cor primária da marca, destaques institucionais, badges, ícones ativos | `#FFFFFF` sobre `#9B1B7A` = **6.5:1 (AA+)** |
| `--brand-magenta-hover` | `#7E1463` | Estado hover de elementos magenta | `#FFFFFF` sobre `#7E1463` = **8.8:1 (AAA)** |
| `--brand-magenta-soft` | `#FAF0F7` | Fundo suave para badges e cards destacados (modo claro) | `#9B1B7A` sobre `#FAF0F7` = **5.8:1 (AA)** |
| `--brand-lime` | `#76BC21` | Cor de destaque / CTA principal (alta conversão e energia) | `#0F1419` sobre `#76BC21` = **8.3:1 (AAA)** |
| `--brand-lime-hover` | `#65A31A` | Estado hover do CTA principal | `#0F1419` sobre `#65A31A` = **6.4:1 (AA+)** |
| `--brand-lime-text` | `#4A7A10` | Texto ou links em verde sobre fundos claros | `#4A7A10` sobre `#FFFFFF` = **5.1:1 (AA)** |

### Neutros & Superfícies (Modo Claro — Base da LP)
| Token | Hex | Uso Principal |
| :--- | :--- | :--- |
| `--bg-primary` | `#F8FAFC` | Fundo principal da página (Ice White) |
| `--bg-surface` | `#FFFFFF` | Cards, modais, formulários e header |
| `--bg-subtle` | `#F1F5F9` | Seções alternadas e áreas de apoio |
| `--text-primary` | `#0F1419` | Títulos e texto principal (Contraste > 16:1 sobre branco) |
| `--text-secondary` | `#475569` | Subtítulos, descrições e parágrafos (Contraste ~7.2:1 sobre branco) |
| `--text-muted` | `#64748B` | Legendas, metadados e placeholders (Contraste ~4.7:1 sobre branco) |
| `--border-default` | `#E2E8F0` | Bordas de cards, divisores e inputs |

### Superfícies de Contraste (Seções Escuras — Hero / Faixa de Impacto / Footer)
| Token | Hex | Uso Principal |
| :--- | :--- | :--- |
| `--dark-bg` | `#0F1419` | Fundo de seções de alto impacto (Carbon Black) |
| `--dark-surface` | `#182028` | Cards em seções escuras |
| `--dark-border` | `#27323F` | Bordas sutis no modo escuro |
| `--dark-text-primary` | `#F8FAFC` | Títulos em fundo escuro (Contraste > 16:1) |
| `--dark-text-secondary` | `#CBD5E1` | Corpo de texto em fundo escuro (Contraste ~11.8:1) |

### Cores Semânticas
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--status-success` | `#16A34A` | Confirmações de formulário e planos ativos |
| `--status-warning` | `#D97706` | Avisos de vagas limitadas ou horários de pico |
| `--status-error` | `#DC2626` | Erros de validação em inputs |

---

## 3. Tipografia

A combinação tipográfica traduz o logotipo original para a web moderna: uma fonte geométrica esportiva com cantos levemente retos para títulos (ecoando *"PERFORMANCE"*) e uma sans-serif contemporânea de altíssima legibilidade para o corpo.

- **Display / Títulos:** `Chakra Petch` (Google Fonts) — pesos `600` (SemiBold) e `700` (Bold).
- **Body / Interface:** `Plus Jakarta Sans` (Google Fonts) — pesos `400` (Regular), `500` (Medium), `600` (SemiBold) e `700` (Bold).
- **Kickers / Sobretítulos (Estilo "ACADEMIA"):** `Plus Jakarta Sans` em `UPPERCASE`, peso `600`, `letter-spacing: 0.22em`.

### Escala Tipográfica
| Nível | Fonte | Desktop | Mobile | Peso | Line-Height | Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | `Chakra Petch` | `56px` (`3.5rem`) | `36px` (`2.25rem`) | `700` | `1.08` | `-0.02em` |
| **H2 (Seção)** | `Chakra Petch` | `40px` (`2.5rem`) | `28px` (`1.75rem`) | `700` | `1.15` | `-0.015em` |
| **H3 (Card/Bloco)** | `Chakra Petch` | `24px` (`1.5rem`) | `20px` (`1.25rem`) | `600` | `1.25` | `-0.01em` |
| **H4 (Subtítulo)** | `Plus Jakarta Sans` | `18px` (`1.125rem`) | `16px` (`1rem`) | `600` | `1.4` | `0` |
| **Body Large** | `Plus Jakarta Sans` | `18px` (`1.125rem`) | `16px` (`1rem`) | `400` | `1.6` | `0` |
| **Body Default** | `Plus Jakarta Sans` | `16px` (`1rem`) | `15px` (`0.9375rem`) | `400` | `1.6` | `0` |
| **Caption / Meta** | `Plus Jakarta Sans` | `13px` (`0.8125rem`) | `12px` (`0.75rem`) | `500` | `1.4` | `0.02em` |
| **Kicker** | `Plus Jakarta Sans` | `12px` (`0.75rem`) | `11px` (`0.6875rem`) | `600` | `1.2` | `0.22em` |

---

## 4. Espaçamento e Grid

Baseado em sistema modular de **8px** para consistência visual e ritmo de leitura.

- **Largura Máxima do Container:** `1200px` (`max-w-[1200px] mx-auto`)
- **Padding Lateral do Container:** `24px` (mobile) / `32px` (tablet e desktop)
- **Grid:** 12 colunas no desktop (`gap: 24px`), 4 colunas no mobile (`gap: 16px`).
- **Espaçamento Vertical entre Seções:** `96px` (desktop) / `64px` (mobile).
- **Respiro Interno de Cards:** `24px` (padrão) a `32px` (cards de planos/destaque).
- **Regra de Respiro:** Manter largura máxima de leitura de `65ch` (`~640px`) em parágrafos explicativos para evitar fadiga visual.

---

## 5. Componentes Base

### Raios de Borda (*Border Radius*)
- `--radius-sm`: `6px` (botões, inputs, tags técnicas)
- `--radius-md`: `12px` (cards padrão, containers de imagem)
- `--radius-lg`: `16px` (cards de destaque, modais)
- `--radius-pill`: `9999px` (badges de status, filtros)

### Botões
- **Primário (CTA Conversão):**
  - Fundo `--brand-lime` (`#76BC21`), texto `--text-primary` (`#0F1419`), fonte `Plus Jakarta Sans` `700`, `padding: 14px 28px`, `border-radius: 6px`.
  - Hover: `--brand-lime-hover` (`#65A31A`) + leve elevação (`translateY(-1px)`) e sombra `0 8px 20px -4px rgba(118, 188, 33, 0.35)`.
- **Secundário (Ação Institucional):**
  - Fundo `--brand-magenta` (`#9B1B7A`), texto `#FFFFFF`, peso `600`, `padding: 14px 28px`, `border-radius: 6px`.
  - Hover: `--brand-magenta-hover` (`#7E1463`).
- **Outline / Ghost:**
  - Borda `1.5px solid #0F1419` (ou `#FFFFFF` em fundo escuro), fundo transparente, texto na mesma cor da borda.
  - Hover: preenchimento sutil (`rgba(15, 20, 25, 0.06)`).

### Cards
- Fundo `#FFFFFF`, borda `1px solid #E2E8F0`, `border-radius: 12px`, sombra sutil `0 4px 16px -2px rgba(15, 20, 25, 0.05)`.
- **Card em Destaque (ex: Plano Recomendado):** Borda `2px solid #9B1B7A` + selo superior em `--brand-magenta` com texto branco.

### Badges
- Fundo `--brand-magenta-soft` (`#FAF0F7`), texto `--brand-magenta` (`#9B1B7A`), `padding: 4px 12px`, `border-radius: 9999px`, fonte `12px` `600`.

### Inputs de Formulário
- Altura `48px`, fundo `#FFFFFF`, borda `1px solid #CBD5E1`, `border-radius: 6px`, `padding: 0 16px`.
- Focus: borda `#9B1B7A` + anel `0 0 0 3px rgba(155, 27, 122, 0.15)`.

---

## 6. Prompts de Direção de Arte para Imagens (Etapa 4)

Para manter coesão total com o banner original da **Performance Academia**, todas as imagens geradas ou selecionadas devem seguir esta direção:

- **Estilo Fotográfico:** Fotografia editorial esportiva contemporânea, nítida, com sensação de movimento real (pessoas treinando com foco e energia, nunca poses artificiais de banco de imagem).
- **Iluminação:** Luz natural abundante combinada com iluminação de estúdio limpa (high-key para seções claras; luz lateral dramática com leve *rim light* magenta `#9B1B7A` ou verde lima `#76BC21` para o Hero e seções escuras).
- **Paleta & Color Grading:** Neutros limpos (branco, cinza aço, preto fosco nos equipamentos), tons de pele naturais e quentes, com toques pontuais de magenta ou verde lima em detalhes de vestuário ou iluminação ambiente.
- **Composição:** Enquadramentos dinâmicos deixando espaço negativo limpo (à esquerda ou à direita) para acomodar headlines e CTAs sem poluição visual.
- **Prompt Base (Exemplo para Hero):**
  > *"Modern editorial fitness photography inside a bright, architectural high-end gym, athletic man and woman training with dumbbells and functional equipment, crisp natural daylight mixed with subtle magenta (#9B1B7A) and lime green (#76BC21) accent rim lighting, clean minimalist background with negative space on the left for typography, sharp focus, authentic energy, 8k commercial photography."*
