# Sorriso em Movimento — Design System Master

> Documento vivo que governa toda decisao visual, textual e de interacao do produto.
> Versao: **2.0** · Filosofia: **Aurora UI (Northern Lights)** + **Editorial Grid / Magazine (premium product editorial)**
> Inspiracao: Apple product pages · Kinfolk · Bloomberg Businessweek · The New York Times Magazine · Linear changelog · Stripe Sessions

---

## 1. Brand Foundations

### 1.1 Missao
Levar saude bucal preventiva de qualidade a criancas em escolas publicas, integrando unidades moveis equipadas a uma plataforma digital de coordenacao etica.

### 1.2 Visao
Tornar-se a referencia brasileira em saude bucal escolar 100% no territorio do aluno, com modelo replicavel em qualquer municipio.

### 1.3 Valores
- **Cuidado clinico real** — sem teatralizacao
- **Transparencia radical** — cada dado do aluno e visivel ao responsavel
- **Sustentabilidade etica** — nada de growth hacking infantilizado
- **Impacto mensuravel** — SROI comprovado, nao narrativa

### 1.4 Personalidade de marca
| Somos | Nao somos |
|---|---|
| Editorial, mas acessivel | Academico ou distante |
| Premium, mas nao exclusivo | Elitista ou inatingivel |
| Humanos, com rigor clinico | Frios ou hospitalares |
| Confiantes | Arrogantes |
| Esperançosos | Ingênuos |

### 1.5 Voz e tom
- **Com o responsavel**: respeitoso, claro, direto, sem jargoes. "Seu filho(a)" nunca "o paciente".
- **Com a escola**: parceirial, eficiente, orientado a indicador. Falamos em "alunos atendidos" e "faltas reduzidas".
- **Com o profissional**: entre pares, reconhece expertise, nao infantiliza.
- **Com o parceiro institucional**: executivo, objetivo, baseado em dados.

---

## 2. Design Philosophy

### 2.1 A ruptura (v1.0 → v2.0)

A v1.0 era "Soft UI Evolution": profundidade sutil, sombras coloridas, radii generosos. Funcional e limpo — mas **generico**. Parecia template SaaS.

A v2.0 e a fusao de duas linguagens:

**Aurora UI** — Northern Lights. Mesh gradients, glows flutuantes, profundidade atmosferica, liquid glass em camadas. Tecnologia que respira.

**Editorial Grid / Magazine** — pagina de revista premium. Tipografia massiva, hairlines, numeros como arte, captions editoriais, drop caps, vertical text, layout assimetrico com overflow intencional. Memoria antes de conveniencia.

A combinacao: **tecnologia silenciosa servindo narrativa editorial**. Cada secao e uma pagina. Cada numero e uma manchete. Cada CTA e uma chamada de materia.

### 2.2 Principios inegociaveis
1. **Nunca SaaS-generico** — se parece template, refazer
2. **Numeros sao arte** — `.display-massive` ou `.display-large` para qualquer estatistica
3. **Hairlines > borders grossos** — 1px com 8-15% de opacidade
4. **Captions editoriais em tudo** — eyebrows em mono com tracking 0.18em+
5. **Assimetria intencional** — grid de 12 colunas com offsets progressivos
6. **Negativo space e conteudo** — respiro editorial nao e desperdicio
7. **Glass quando faz sentido** — navbar, callouts flutuantes. Max 2 por viewport
8. **WCAG 2.2 AA como piso** — sempre, sem excecao

### 2.3 Anti-patterns (o que NAO fazemos)
- ❌ Fileiras de cards identicos 3x3 ou 4x4
- ❌ Hero "texto na esquerda, imagem na direita" simetrico
- ❌ Gradiente "purple-to-blue" generico
- ❌ Glassmorfismo em todo lugar
- ❌ Sombras pesadas (lift, deep) com offset > 4px
- ❌ Border-radius generoso (>= 2xl) em cards de conteudo
- ❌ Espacamento "8px para tudo" sem hierarquia
- ❌ Emojis no copy de interface
- ❌ "Welcome to the future of X" ou variantes
- ❌ Mockups 3D de celular flutuando sem contexto
- ❌ Numeros com prefixo "Join 10,000+ users" sem fonte
- ❌ CTA "Get started" / "Saiba mais" / "Clique aqui"

---

## 3. Color System

### 3.1 Filosofia cromatica
A paleta abandona a escala "Sky/Mint/Amber/Slate" da v1.0 em favor de uma colecao editorial:

- **Bone** carrega o "papel impresso" — base off-white texturizada com noise
- **Ink** carrega a tipografia — escala escura com temperanca
- **Night** carrega contraste dramatico — blocos de fechamento e hero noturno
- **Forest** carrega profundidade alternativa — usado em secoes com viés ambiental
- **Aurora** carrega vida — acentos vibrantes (mint, cyan, violet, amber, emerald, coral, gold)

### 3.2 Paleta principal — Bone (Editorial Surfaces)

| Token | Hex | Uso |
|---|---|---|
| `bone-50` | `#fafaf8` | Background principal, fundo de paginas |
| `bone-100` | `#f5f4f0` | Surfaces alternativas, hover de botoes ghost |
| `bone-200` | `#ecebe5` | Borders suaves, hairlines reforcadas |
| `bone-300` | `#dcd9cf` | Borders ativas, inputs |
| `bone-400` | `#c0bcb0` | Borders pesados (raro) |

### 3.3 Paleta de tipografia — Ink

| Token | Hex | Uso |
|---|---|---|
| `ink-900` | `#0b0f1a` | Foreground principal, headlines |
| `ink-800` | `#161b29` | Texto enfatico |
| `ink-700` | `#1f2937` | Texto padrao body |
| `ink-600` | `#334155` | Texto secundario |
| `ink-500` | `#475569` | Texto auxiliar |
| `ink-400` | `#64748b` | Captions, mono |
| `ink-300` | `#94a3b8` | Mono secundario, dividers numericos |
| `ink-200` | `#cbd5e1` | Borders over bone |

### 3.4 Paleta dramatic — Night (Closing Spreads)

| Token | Hex | Uso |
|---|---|---|
| `night-950` | `#050b17` | Backgrounds de stats, CTA final, footer |
| `night-900` | `#0a1628` | Cards elevados, gradient anchor |
| `night-800` | `#142847` | Hover states sobre night |
| `night-700` | `#1e3a5f` | Borders sobre night, hairlines |
| `night-600` | `#2a4d7a` | Acentos secundarios sobre night |

### 3.5 Paleta alternativa — Forest (Deep Environmental)

| Token | Hex | Uso |
|---|---|---|
| `forest-950` | `#051f14` | Alternativa ao night, viés natureza |
| `forest-900` | `#0a2e1f` | Blocos com tom verde profundo |
| `forest-800` | `#14532d` | Accent escuro em hover |

### 3.6 Aurora accents (vibrant + editorial)

| Token | Hex | Uso |
|---|---|---|
| `aurora-mint` | `#5eead4` | Primary accent, links, dots, glows |
| `aurora-emerald` | `#10b981` | Deep emerald, status, validacao |
| `aurora-cyan` | `#06b6d4` | Secao clinica, dados, info |
| `aurora-violet` | `#8b5cf6` | Secao parceria, accent secundario |
| `aurora-amber` | `#f59e0b` | CTAs familia, urgencia suave |
| `aurora-gold` | `#c8a45c` | Numeros editoriais, premium |
| `aurora-coral` | `#fb7185` | Alertas, erros, accent quente |

### 3.7 Semantic mapping

| Token | Valor | Uso |
|---|---|---|
| `background` | `bone-50` | Background do body |
| `foreground` | `ink-900` | Texto principal |
| `primary` | `ink-900` | Botoes primary, texto de marca |
| `primary-foreground` | `bone-50` | Texto sobre primary |
| `secondary` | `bone-100` | Surfaces alternativas |
| `muted` | `bone-100` | Backgrounds muted |
| `muted-foreground` | `ink-500` | Texto muted |
| `accent` | `aurora-amber` | Accent default |
| `success` | `aurora-mint` | Validacao, checks |
| `destructive` | `#dc2626` | Erros (manter red-600) |
| `border` | `bone-200` | Borders default |
| `input` | `bone-200` | Borders de input |
| `ring` | `ink-900` | Focus ring |

### 3.8 Contraste WCAG auditavel (combinacoes-chave)

| Combinacao | Ratio | Nivel | Uso |
|---|---|---|---|
| `ink-900` em `bone-50` | 18.2:1 | AAA | Texto principal |
| `ink-700` em `bone-50` | 12.5:1 | AAA | Body padrao |
| `ink-500` em `bone-50` | 7.4:1 | AAA | Texto auxiliar |
| `bone-50` em `night-950` | 17.9:1 | AAA | Texto dark mode |
| `aurora-amber` em `night-950` | 8.1:1 | AAA | Accent dark |
| `aurora-mint` em `night-950` | 12.3:1 | AAA | Accent dark |
| `aurora-cyan` em `night-950` | 7.2:1 | AAA | Accent dark |

**Regra:** texto abaixo de 14px precisa ratio >= 4.5:1. Nenhuma excecao.

### 3.9 Gradientes assinados

| Nome | Receita | Uso |
|---|---|---|
| `bg-aurora` | 4 radiais (mint, violet, cyan, gold) sobre `bone-50` | Hero, secoes luminosas |
| `bg-aurora-night` | 4 radiais (mint, violet, cyan, amber) sobre `night-950` | Stats, CTA final |
| `bg-aurora-forest` | 3 radiais (mint, emerald, cyan) sobre `forest-950` | Alternativa ambiental |
| `text-aurora` | `linear-gradient(135deg, mint → cyan → violet)` com bg-clip | Headlines premium |
| `text-aurora-warm` | `linear-gradient(135deg, amber → gold → coral)` com bg-clip | Headlines calorosos |

### 3.10 Noise / Grain (textura)

Aplicada via SVG inline (`feTurbulence`) com `mix-blend-mode: multiply` ou `overlay`:

- **Sobre bone**: `bg-noise` com opacity 0.04-0.05, blend `multiply`
- **Sobre night**: `bg-noise-dark` com opacity 0.05, blend `overlay`
- Da a sensacao "impressa em papel", nao "renderizada em navegador"

---

## 4. Typography

### 4.1 Font stack

| Role | Fonte | Eixos variaveis | Fonte alternativa |
|---|---|---|---|
| **Display** | **Fraunces** (variable) | `opsz` (14-144), `SOFT` (0-100), `wght` (100-900) | `Instrument Serif` (fallback) |
| **Body** | **Instrument Sans** (variable) | `opsz` (8-32), `wght` (400-700) | `Inter` (fallback) |
| **Mono** | **JetBrains Mono** (variable) | `wght` (100-800) | `Geist Mono` (fallback) |

### 4.2 Eixos do Fraunces (e o que significam)

- **`opsz`** (optical size): 14 = compacto, 144 = display massivo
- **`SOFT`**: 0 = sharp/editorial, 100 = super-soft/luxuoso
- **`wght`**: 100-900 (controlado fora do `axes`, via `font-variation-settings`)

**Combinacoes assinadas:**

| Estilo | opsz | SOFT | wght | Uso |
|---|---|---|---|---|
| `.font-display` | 144 | 0 | 400 | Headline neutral, sharp |
| `.font-display-soft` | 144 | 50 | 400 | Luxuoso, acolhedor |
| `.font-display-extra-soft` | 144 | 100 | 350 | Maximo conforto, brand warmth |
| `.font-display-tight` | 14 | 30 | 600 | H4/H5, espaco apertado |
| `.font-display-italic` | 144 | 80 | 380 | Italico editorial, accent em headlines |
| `h1` (default) | 144 | 30 | 380 | Hero title |
| `h2` (default) | 96 | 25 | 400 | Section headline |
| `h3` (default) | 36 | 20 | 500 | Sub-headline |

### 4.3 Display scale (editorial)

| Token | clamp() | Line height | Letter spacing | Uso |
|---|---|---|---|---|
| `display-massive` | 3.5rem → 11vw → 10rem | 0.88 | -0.04em | Hero (uma palavra por linha) |
| `display-large` | 2.5rem → 6vw → 5.5rem | 0.95 | -0.03em | Section H2 |
| `display-medium` | 1.75rem → 3.5vw → 3rem | 1.05 | -0.02em | Sub-headlines, H3 visual |

**Regra de ouro:** `display-massive` aparece maximo 1x por pagina. `display-large` maximo 2-3x.

### 4.4 Editorial utilities (tipograficas)

| Classe | Receita | Uso |
|---|---|---|
| `.editorial-eyebrow` | mono 0.6875rem, tracking 0.22em, uppercase | Eyebrow sobre qualquer titulo |
| `.editorial-caption` | mono 0.6875rem, tracking 0.18em, uppercase | Caption abaixo de imagem/numero |
| `.editorial-section-number` | display 4rem-12rem, opacity 0.10 | Numeros decorativos de secao |
| `.vertical-text` | writing-mode: vertical-rl, rotate 180deg | Texto lateral em hero (estilo magazine) |
| `.drop-cap::first-letter` | display 5em, float left | Abertura de paragrafo editorial |
| `.font-numeric` | tabular-nums, lining-nums, Fraunces | Numeros grandes (stats, datas) |
| `.text-pretty` | text-wrap: pretty | Body, sem orfao |
| `.text-balance` | text-wrap: balance | Headlines, quebra balanceada |

### 4.5 Regras tipograficas
- Headlines: `text-balance` (sempre)
- Body: `text-pretty` (sempre)
- Numeros grandes: `font-numeric` (sempre)
- Maximo 60 caracteres por linha em body
- Headlines quebram em 2-4 linhas, NAO uma linha so
- Italico `.font-display-italic` para palavras-chave de accent (max 1-2 por headline)
- Captions/eyebrows em `.editorial-eyebrow` antes de qualquer titulo
- Mono `.font-mono` para: numeros de pagina, datas, IDs, metadata tecnica

---

## 5. Spacing & Layout

### 5.1 Grid base: 4px (com multiplos de 8px preferidos)

| Token | px | rem | Uso |
|---|---|---|---|
| `2` | 8 | 0.5 | Ajustes finos (icon + text gap) |
| `3` | 12 | 0.75 | Entre paragrafos |
| `4` | 16 | 1 | Entre campos de form |
| `6` | 24 | 1.5 | Entre secoes internas |
| `8` | 32 | 2 | Entre captions |
| `12` | 48 | 3 | Entre hairline + titulo |
| `16` | 64 | 4 | Entre blocos de section |
| `20` | 80 | 5 | Padding de secao grande |
| `24` | 96 | 6 | Espacamento hero (mobile) |
| `32` | 128 | 8 | Espacamento hero (desktop) |
| `40+` | 160+ | 10+ | Generoso editorial (CTA final) |

### 5.2 Containers (com `asymmetric` editorial)

```ts
size:        sm (3xl) | md (5xl) | lg (6xl) | xl (1400px) | full
asymmetric:  default | left | right | wide
```

| Asymmetric | Padding logic | Uso |
|---|---|---|
| `default` | `px-5 sm:px-6 lg:px-8` | Padding simetrico padrao |
| `left` | `pl-16 lg:pl-16, pr-8` | Indent a esquerda, breathable a direita |
| `right` | `pl-8, pr-16` | Indent a direita, breathable a esquerda |
| `wide` | `px-5 sm:px-8 lg:px-12` | Padding generoso para secoes magazine |

**Regra:** secoes magazine (stats, como-funciona, segmentacao) usam `asymmetric="wide"`. Landing pages single-segment usam `default`.

### 5.3 Section spacing

| Token | Padding | Uso |
|---|---|---|
| `sm` | `py-14 sm:py-20` | Landing secundaria |
| `md` | `py-20 sm:py-28` | Paginas internas |
| `lg` | `py-24 sm:py-36` | Default home |
| `xl` | `py-28 sm:py-44` | Hero spread |
| `editorial` | `py-32 sm:py-48 lg:py-56` | Secoes magazine (stats, segmentacao) |

### 5.4 Section tones (com `tone`)

| Tone | Receita | Uso |
|---|---|---|
| `default` | `bg-background` | Padrao |
| `primary` | `bg-night-950 text-bone-50` | Alias para `night` (backward compat) |
| `bone` | `bg-bone-50` | Padrao claro |
| `bone-warm` | `bg-bone-100` | Variante quente |
| `night` | `bg-night-950 text-bone-50` | Bloco escuro dramatico |
| `forest` | `bg-forest-950 text-bone-50` | Alternativa verde |
| `aurora` | `bg-aurora-night text-bone-50` | Night + glows aurora |

### 5.5 Breakpoints

| Nome | min-width | Foco |
|---|---|---|
| `sm` | 640px | Phone landscape / tablet |
| `md` | 768px | Tablet portrait |
| `lg` | 1024px | Tablet landscape / desktop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Desktop wide |

### 5.6 Touch targets
- Minimo absoluto: **44×44px** (Apple HIG)
- CTAs principais: 56-64px de altura
- Icon buttons: 40×40px (com padding interno)

---

## 6. Radius

### 6.1 Escala

| Token | px | Uso |
|---|---|---|
| `rounded-sm` | 2 | Inputs pequenos, chips |
| `rounded-md` | 4 | Inputs, botoes secundarios |
| `rounded-lg` | 8 | Botoes primary, badges |
| `rounded-xl` | 12 | Cards de apoio, callouts |
| `rounded-2xl` | 16 | Botoes pill, modais |
| `rounded-3xl` | 24 | Hero CTAs (raro) |
| `rounded-full` | 9999 | Pílulas, avatares, badges circulares |

### 6.2 Regra editorial

**Elementos de conteudo (texto, números, listas) NAO usam radius >= xl.** Radius e reservado para:
- Botoes e CTAs
- Inputs e forms
- Avatares e badges
- Callouts flutuantes (com glass)

Numeros em stats, headlines em magazine spreads, secoes de timeline — todos com `rounded-none` ou `rounded-sm` apenas.

---

## 7. Elevation & Shadows

### 7.1 Filosofia
A v1.0 tinha sombras coloridas pesadas. A v2.0 adota **sombras de papel**: sutis, com tinta levemente colorida, usadas com parcimonia. A profundidade vem principalmente de:
1. **Layers de cor** (bone → night, midnight → black)
2. **Glows aurora** (radial blurs sobre superficie)
3. **Glass translucido** (backdrop-blur com borders hairline)
4. **Sombras residuais** (offset 0-2px, blur 1-8px)

### 7.2 Escala

| Token | Receita | Uso |
|---|---|---|
| `shadow-paper` | `0 1px 0 0 rgb(11 15 26 / 0.04)` | Hairline reforcada, divisor sutil |
| **`shadow-leaf`** | `0 8px 24px -8px rgb(11 15 26 / 0.08), 0 2px 4px -2px rgb(11 15 26 / 0.04)` | **Cards, navbar, drawer** |
| `shadow-aurora` | `0 24px 64px -16px rgb(94 234 212 / 0.18), 0 8px 16px -8px rgb(11 15 26 / 0.10)` | Elemento sobre aurora |
| `shadow-night` | `0 24px 64px -16px rgb(5 11 23 / 0.4)` | Elemento sobre night |
| `shadow-inset` | `inset 0 1px 0 0 rgb(255 255 255 / 0.4)` | Highlight interno em glass |

### 7.3 Regra
- **Conteudo editorial (texto, stat, headline)**: sem sombra, sem radius
- **Card de apoio / callout / glass**: `shadow-leaf`
- **Navbar / drawer / modal**: `shadow-leaf` + border hairline
- **Elemento sobre aurora com glow**: `shadow-aurora`
- **Elemento sobre night**: `shadow-night`

**Nunca** usar sombras com offset > 4px ou blur > 32px na v2.0. Isso foi um sinal de SaaS.

---

## 8. Motion

### 8.1 Timing tokens

| Nome | Duracao | Easing | Uso |
|---|---|---|---|
| `instant` | 100ms | linear | Skeleton, prefers-reduced-motion |
| `fast` | 180ms | `cubic-bezier(0.21, 0.6, 0.35, 1)` | Hover, focus, color transition |
| `base` | 300ms | `cubic-bezier(0.21, 0.6, 0.35, 1)` | Default, hovers principais |
| `slow` | 500ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveal simples |
| `cinematic` | 900-1200ms | `cubic-bezier(0.21, 0.6, 0.35, 1)` | Hero entrance, mask reveal |
| `spring-soft` | spring `{stiffness: 75, damping: 18}` | — | Numeros editoriais, contadores |
| `spring-bounce` | spring `{stiffness: 200, damping: 24}` | — | CTAs |

### 8.2 Choreography patterns (essenciais)

**1. Split-words reveal (headline editorial)**
```tsx
const wordVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i) => ({
    y: 0, opacity: 1,
    transition: { duration: 0.9, delay: 0.3 + i * 0.08, ease }
  })
}
// Cada palavra em overflow-hidden, motion.span com custom={i}
```

**2. Mask reveal (revelacao de secao)**
```css
@keyframes reveal-mask {
  from { clip-path: inset(0 0 100% 0); }
  to   { clip-path: inset(0 0 0 0); }
}
```

**3. Aurora drift (background ambient)**
```css
@keyframes aurora-drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(2%, -1%) scale(1.05); }
  66% { transform: translate(-1%, 1%) scale(0.98); }
}
// Aplicado em radial-gradient blurs sobre a secao
```

**4. Stagger editorial (entrada de filhos)**
- Filhos com `delay = i * 0.08s` a `i * 0.12s`
- Limite: 5 filhos por grupo. Acima disso, agrupe

**5. Editorial counter (numeros como arte)**
- Spring `{stiffness: 75, damping: 18, mass: 0.8}`
- Trigger com `useInView` margin "-15% 0px"
- Duracao visual: ~1.5s

### 8.3 Reduced motion
- Todos os `*` elementos devem respeitar `@media (prefers-reduced-motion: reduce)`
- `animate-*` vira duracao 0.01ms
- `whileInView` mantem reveal mas com duracao curta
- Sem parallax, sem aurora-drift, sem spring bounce

---

## 9. Effects & Textures

### 9.1 Noise overlay (grain — obrigatorio em hero/CTA)
- SVG inline com `<feTurbulence>` (data URI no CSS ou componente React)
- Opacity 0.04-0.05 sobre bone, 0.05 sobre night
- `mix-blend-mode: multiply` (claro) ou `overlay` (escuro)
- Da a sensacao "impressa", nao "renderizada"

### 9.2 Mesh gradients (aurora backgrounds)
- Receita: 3-4 `radial-gradient` em cantos opostos
- Cores: mint, cyan, violet, amber, gold
- Blur `120-200px` para suavizar
- Animacao `aurora-drift` lenta (24s+) sobre os orbs

### 9.3 Hairlines (1px lines editoriais)
- `1px` de altura, `bg-ink-900/[0.08-0.15]` (claro) ou `bg-bone-50/[0.10-0.20]` (escuro)
- Usar como divisor entre secoes, entre stats, entre capitulos
- Vertical hairlines como "spine" de timeline
- NUNCA use border 2px+ para dividir — sempre 1px hairline

### 9.4 Glass (liquid)
- `glass-aurora`: `bg-bone-50/60 + backdrop-blur(24px) + brightness(1.05) + border hairline`
- `glass-aurora-dark`: `bg-night-950/45 + backdrop-blur(24px) + border hairline`
- Usar em: navbar, callouts flutuantes, status bar
- Maximo 1-2 elementos glass por viewport (senao vira "glassmorfismo de template")

### 9.5 Gradient text
- `.text-aurora` (mint → cyan → violet) — para premium
- `.text-aurora-warm` (amber → gold → coral) — para calor humano
- Aplicar com `bg-clip: text` em palavras-chave (max 1-2 por headline)

---

## 10. Accessibility (WCAG 2.2 AA)

### 10.1 Contraste
- Texto < 18px: ratio minimo 4.5:1
- Texto >= 18px: ratio minimo 3:1
- Elementos nao-textuais (icones, borders ativas): 3:1

### 10.2 Foco
- `:focus-visible` com `outline: 2px solid ink-900` + `offset: 3px`
- `border-radius: 2px` no focus ring
- Nunca `outline: none` sem substituicao
- Skip link no topo (ja implementado)

### 10.3 Teclado
- Toda interacao por mouse tem equivalente por teclado
- Tab order segue leitura natural
- `Esc` fecha modais, drawer, dropdowns
- `Enter` e `Space` em botoes (default browser)
- `Arrow keys` em accordions, tabs, radio groups

### 10.4 Screen readers
- `aria-label` em icon buttons
- `aria-current` em navegacao
- `aria-expanded` em accordions, dropdowns
- `aria-live="polite"` em toasts
- `role="dialog"` + `aria-modal` em modais
- `aria-hidden` em elementos puramente decorativos (aurora orbs, noise)

### 10.5 Touch
- Touch targets >= 44x44px
- Espacamento >= 8px entre targets

### 10.6 Reduced motion
- Ver secao 8.3

---

## 11. Component Patterns

### 11.1 Botoes

**Primary**: `bg-ink-900 text-bone-50` → hover `bg-ink-800`, transicao 300ms
- Radius: `rounded-lg` (8px)
- Padding: `px-5 py-3` desktop, `px-6 py-3.5` mobile
- Font: Instrument Sans 600

**Outline**: `border border-ink-900/15 bg-bone-50` → hover `border-ink-900/40`
- Para CTAs secundarios que ainda pedem atencao

**Ghost**: transparent → hover `bg-bone-100`
- Para links e acoes terciarias

**Editorial arrow link** (substitui botao secundario em secoes magazine):
- Borda hairline + icone circular
- Hover: borda muda para cor accent + icone desloca

**Nunca** use:
- ❌ Botao com gradient colorfull
- ❌ Botao com sombra pesada
- ❌ Botao pill (`rounded-full`) com mais de 4 palavras

### 11.2 Conteudo editorial (NAO use cards)

**Estatisticas (Stats)**: Numeros massivos (Fraunces) em grid 4-col com hairlines verticais entre eles. SEM card. SEM border-radius. SEM sombra.

**Processo (Como Funciona)**: Timeline staircase com spine vertical hairline. Numeros massivos a esquerda, conteudo a direita, indent progressivo.

**Segmentos (Para cada publico)**: Tabela de conteudo magazine. Numero + label + descricao + arrow, em rows com hairlines. SEM card.

**CTA Final**: Full-bleed night block com headline massivo + 2 arrow links editoriais.

### 11.3 Glass (uso restrito)
- Navbar sticky (top, full width)
- Callouts flutuantes do Hero (max 3)
- Drawer mobile
- Status bar / toasts

### 11.4 Formularios
- Input: `h-12`, `rounded-lg`, `border border-bone-200`, focus `border-ink-900` + ring hairline
- Label acima do input
- Helper text abaixo em `ink-500`
- Mensagem de erro em `#dc2626` (mantido) com `text-xs`
- Submit: full-width mobile, auto desktop

### 11.5 Navegacao
- Desktop: navbar horizontal com `h-16` e `backdrop-blur` (`bg-bone-50/75`)
- Mobile: drawer on hamburger + bottom-nav fixa
- Active state: `bg-ink-900/5 text-ink-900` (NAO `bg-primary/10 text-primary`)
- Click feedback: `scale-95` no tap

### 11.6 Modais e dialogs
- Overlay: `bg-night-950/60 + backdrop-blur-sm`
- Content: `rounded-2xl + shadow-leaf + spring entry`
- Close: icone X top-right
- Max-width varia: `max-w-lg` (default), `max-w-2xl` (formularios)

### 11.7 Iconografia
- `lucide-react` (ja em uso)
- Stroke-width: 1.5 para icones decorativos, 2 para ativos
- Tamanho: `h-4 w-4` em botoes, `h-5 w-5` em secoes, `h-3.5 w-3.5` em chips
- NUNCA emoji em iconografia de UI

---

## 12. Voice & Copywriting

### 12.1 Headlines
- Tom: afirmativo, especifico, sem hype
- Estrutura preferida: substantivo + verbo italico + complemento
- Max 12 palavras (para nao quebrar)
- Exemplo: "Saude bucal que vai ate a escola da crianca"
- ❌ "O futuro da saude infantil comeca aqui"

### 12.2 Editorial captions
- Eyebrow em mono uppercase antes de cada titulo: "01 / EM NUMEROS"
- Caption de imagem/numero: italic Fraunces ou mono small
- Exemplo: "FIG. 02 — DADOS DO PROGRAMA PILOTO"

### 12.3 Body
- Voz ativa, segunda pessoa ("voce")
- Frases curtas (max 20 palavras)
- Numeros especificos > adjetivos vagos
- ✅ "Reduzir faltas por dor de dente em ate 73%"
- ❌ "Resultados incriveis para sua escola"

### 12.4 CTAs
- Verbo + complemento
- Primeira pessoa quando possivel
- ✅ "Quero agendar uma visita" / "Falar com os fundadores"
- ❌ "Saiba mais" / "Clique aqui" / "Submit"

### 12.5 Mensagens de erro
- Empatia primeiro, solucao depois
- ✅ "E-mail invalido. Verifique se ha um @ no endereco."
- ❌ "Campo obrigatorio" / "Erro 400"

### 12.6 Estados vazios
- Visual gentil, nunca "ERRO" em capslock
- ✅ "Voce ainda nao tem nada por aqui. Que comecar?"
- ❌ "Nenhum dado encontrado"

---

## 13. Anti-Slop Registry (atualizado v2.0)

| Pattern | Por que | Substituir por |
|---|---|---|
| 4-col grid de cards identicos | SaaS-classico | Magazine spread / timeline staircase / table of contents |
| Hero "texto esquerda, imagem direita" | Template de Bootstrap | Hero assimetrico com vertical text + headline massivo + callouts flutuantes |
| Botao com gradient colorfull | 2019 startup | Botao ink-900 com hover sutil |
| `rounded-2xl` em card de conteudo | Moderno mas generico | `rounded-sm` ou sem radius, com hairline divisor |
| Glassmorfismo em todo lugar | Trend 2020 | Glass apenas em navbar, callouts, modais |
| Numeros com icone colorido | Treloso | Numeros massivos Fraunces como arte |
| Sombra `0 20px 40px` | Pesada, datada | `shadow-leaf` (offset 8px, blur 24px) |
| "Welcome to the future" | Cliché | Headline especifica de valor |
| Cards 3x3 com `hover:scale-105` | Template Motion | Stagger reveal + editorial number |
| Mobile bottom nav com 5 icones identicos | Generico | Bottom nav hairlined com active state sutil |

---

## 14. Component Library Inventory

### Primitivos (shadcn/ui customizado)
- `Button` (5 variantes, 5 tamanhos)
- `Input`, `Textarea`, `Label`
- `Accordion`, `Tabs`
- `Checkbox`, `RadioGroup`, `Select`
- `Badge` (7 variantes semanticas)
- `Separator` (hairline-aware)
- `Toaster` (sonner)
- `Dialog`, `Sheet`

### Compostos — Editorial v2.0
- `Container` (size + asymmetric)
- `Section` (spacing + tone)
- `Noise` (overlay de grain SVG inline)
- `Reveal` (Framer Motion wrapper)
- `SectionHeader` (eyebrow + titulo + desc — atualizado para v2.0)
- `Navbar` (sticky, glass, hairline border)
- `MobileBottomNav` (hairline top border)
- `Footer` (night block com accent aurora)
- `Logo` (gradient night-900 → aurora-emerald)
- `SiteShell` (skip link editorial)

### Compostos — Home page (rebuilt v2.0)
- `Hero` — vertical text sidebar + massive split-headline + callouts flutuantes
- `HeroVisual` — constelacao SVG sobre bone com hairlines
- `Stats` — night block com 4 stats massivos separados por hairlines verticais
- `ComoFunciona` — timeline staircase com spine hairline + drop cap editorial
- `Segmentacao` — table of contents magazine com 4 chapters
- `CtaFinal` — closing spread em night block com 2 arrow links editoriais

### Formularios
- `InteresseEscolaForm`, `CadastroProfissionalForm`, `FundadoresForm`

### Especificos
- `Biosseguranca`, `FaqSection`, `ConsentimentoModal`
- `BmcCanvas`, `ImpactStats`, `TeamGrid`

---

## 15. Refinamento v1.0 → v2.0 (ruptura aplicada)

| Mudanca | Antes (v1.0) | Depois (v2.0) | Razao |
|---|---|---|---|
| Fonte display | Bricolage Grotesque (sans editorial) | **Fraunces** (serif variavel com eixo SOFT) | Mais personalidade editorial, optica de display real |
| Paleta | Sky / Mint / Amber / Slate (cool) | **Bone / Ink / Night / Forest / Aurora** (warm editorial) | Sair do "SaaS cool", ir para "magazine warm" |
| Backgrounds | `bg-white` ou `bg-slate-50` | **`bg-aurora` com noise overlay** | Textura impressa, profundidade atmosferica |
| Cards de stat | `rounded-2xl bg-white shadow-card` com icone | **Numeros massivos Fraunces em night block** com hairlines | Numero vira arte, nao widget |
| Como funciona | 4-col card grid | **Timeline staircase** com spine vertical | Magazine spread, nao dashboard |
| Segmentacao | 4-col card grid com icones | **Table of contents** magazine com 4 chapters | Editorial, nao marketplace |
| CTA final | Centered card com gradient | **Full-bleed night block** com massive headline + arrow links | Closing spread, nao widget |
| Sombras | `shadow-lift` (12px offset, colorida) | **`shadow-leaf`** (8px offset, neutra) + glows aurora | Sutis, com tinta levemente colorida |
| Radius de conteudo | `rounded-2xl` em cards | **`rounded-none` ou `rounded-sm`** em spreads | Editorial, nao infantil |
| Numeros | `text-3xl font-bold` | **`display-massive` (clamp 9rem) Fraunces** com `font-numeric` | Numeros como manchetes |
| Section number | ausente | **`editorial-section-number` clamp 12rem** com opacidade 0.10 | Cada secao e um "capitulo" |
| Captions | `text-xs uppercase tracking-wider` generico | **`editorial-eyebrow` mono com tracking 0.22em** | Revista, nao app |
| Eyebrow em titulo | opcional | **Obrigatorio** antes de qualquer titulo | Revista, nao landing |
| Glow effect | ausente | **3-4 orbs aurora com blur 120-200px** em hero/night | Northern Lights, nao fundo liso |
| Headline hero | `text-5xl font-bold` | **`display-massive` (clamp 10rem) Fraunces** com split-words reveal | Tipografia massiva, nao titulo de landing |
| Vertical text | ausente | **Sidebar `vertical-text` com `Vol. 01 / Issue 2026`** | Magazine, nao website |
| Drop cap | ausente | **`.drop-cap` em paragrafos editoriais** | Livro de arte, nao blog post |
| Stagger reveal | `delay = i * 0.06` | **`delay = i * 0.08` a `0.12`** com mask reveal | Mais cinematico, mais magazine |
| Hero entrance | fade simples | **Split-words mask reveal** (cada palavra sobe de baixo) | Editorial, nao dashboard |

---

## 16. Decisoes deliberadamente NAO tomadas

- **Sem dark mode (a v1)** — `bg-night-950` ja e usado como "closing spread" e nao como tema alternativo. Tema unico por enquanto.
- **Sem internacionalizacao** — publico-alvo e brasileiro, copy em PT-BR.
- **Sem illustrations character** — estetica editorial, nao infantil. Icones lucide-react, nao mascotes.
- **Sem video hero** — performance e budget. SVG animated e suficiente.
- **Sem 3D / WebGL** — performance, audiencia (escolas publicas em mobile mid-range).
- **Sem chat widget** — FormSubmit + WhatsApp link no footer, sem 3rd party tracker.
- **Sem testimonials carrossel** — falta de dados reais. Stats + logos institucionais em vez disso.

---

> **Governanca:** qualquer desvio deste documento deve ser revisado e documentado em `/design-system/CHANGELOG.md`.
> **Manutencao:** revisado a cada 90 dias ou em qualquer mudanca de marca/escopo.
> **Fora do escopo v2.0:** paginas internas (`/escolas`, `/parceiros`, etc.) ainda em v1.1 — refactor agendado para v2.1.
