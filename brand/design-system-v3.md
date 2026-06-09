# NORED AI — Design System v3

> Document de brief pour Claude Design. Direction : inspiration maximale du hero de **agenceooo.com** (dark avec radial gradient subtil, H1 massif geometric sans, un mot accent coloré, CTA blanc pill) en conservant l'identité NORED AI (palette bleu royal, une touche Playfair italic rarissime).

---

## 1. Company blurb

**NORED AI** is a French AI automation agency for SMBs. We build AI assistants and systems that eliminate the repetitive manual tasks drowning sales teams — quoting, follow-ups, data entry, client onboarding, document collection. Deployed in 5 to 10 days on the tools the team already uses. Primary target: independent insurance brokers and brokerage firms (1 to 15 people).

Brand voice: direct, confident, zero jargon, zero fluff. The reader is a small business owner who trades time for revenue — so every sentence must respect their time. We speak about outcomes (2 hours per day recovered), never about technology (no "workflow", no "agent", no "API", no "n8n" on public pages).

Main audience for this landing: warm prospects arriving from LinkedIn DMs and cold emails. The landing's job is to reassure in 20 seconds and push them to book a 15-minute call. It is a closing surface, not a top-of-funnel explainer.

---

## 2. Reference — the look we want

**Primary reference**: the hero of **app.agenceooo.com** (a French agency landing page).

What we copy from it:
- **Dark background** with a subtle **radial gradient glow** centered upper-middle.
- **Massive geometric sans-serif H1**, 4 lines max, centered, pure white.
- **One word of the H1** stands out in a brand accent color (they use violet, we use `--accent` blue).
- **Short body paragraph** under the H1, light grey, centered, max 60 characters per line.
- **Single white pill CTA** with dark ink text and an arrow icon on the right.
- **Green checkmark trust line** directly below the CTA: three short proofs separated by spacing.
- **Minimal top nav**: logo left, 4 menu items centered, single pill CTA right.

What we do differently from agenceooo:
- Background is **not pure black**. It is a **lifted dark navy-ink** that feels less oppressive and nods to our existing blue identity.
- Accent color is **NORED blue `#4B72E8`**, not violet.
- We keep **Playfair Display italic** as a rarissime signature asset — one word per page maximum, in a very specific place (see § 5).

---

## 3. Design principles

1. **Dark lifted, not black.** The base is a charcoal navy, not `#000`. The radial gradient adds depth without busy-ness. One background, whole page.
2. **One hero, one focus.** The first viewport is the H1 + body + CTA + trust line. Nothing else competes. No floating cards, no stat grid in the hero.
3. **Body text is 17px minimum on desktop.** The single change that fixes most of the v2 density complaints.
4. **No mono font anywhere on the landing.** Labels use Inter small caps, not Geist Mono 10px.
5. **Playfair italic exists, but rare.** One word per page maximum. Never in the H1 itself — reserved for a single editorial pull quote later in the page (see § 8).
6. **Motion is subtle.** Fade-up on scroll, nothing else. No parallax, no bouncing chevrons.

---

## 4. Color system

### The background — near black, no full-page gradient

Base color: `--bg` = `#06070F` (near-pure black with a hint of NORED blue ink). Matches the agenceooo look: the page feels **pure dark**, not "dark-with-a-glow".

**Important**: there is **no full-page radial gradient**. The background is a single flat color across the entire page. This is the biggest visual correction from earlier drafts.

### Localized hero glow only

The hero section (first viewport) gets a **very subtle glow behind the H1**, contained inside the section, not visible on other sections.

```css
.hero-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 60% 40% at 50% 65%,
    rgba(124, 141, 240, 0.10) 0%,
    rgba(62, 85, 216, 0.04) 35%,
    transparent 70%
  );
}
```

Opacity is deliberately low (0.10 max). The glow is a whisper, not a statement. Visible only if the viewer looks for it.

### Brand gradient — the signature

NORED has one signature gradient used on specific text elements. This is the element that replaces solid accent color where emotional impact matters.

```css
--gradient-brand: linear-gradient(135deg, #3E55D8 0%, #7C8DF0 50%, #B8A9FF 100%);
```

Three stops, 135° diagonal, from deep indigo-blue (lower-left) through a mid blue-purple (middle) to soft lavender (upper-right). Reads as a smooth transition from NORED's existing blue identity into a lavender highlight.

Applied via CSS `background-clip: text` on the chosen text elements (see § 5).

### Full token list

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#06070F` | Page background. Flat. No gradient. |
| `--bg-elev` | `#0C0D18` | Elevated card surfaces. |
| `--ink` | `#FFFFFF` | Headlines, primary text. |
| `--ink-body` | `#B8BCD0` | Body text on dark. |
| `--ink-muted` | `#787F96` | Secondary text, labels, captions. |
| `--ink-dim` | `#4A5067` | Tertiary, disabled. Minimum usage. |
| `--primary` | `#2040C0` | Deep brand blue. Links hover state. |
| `--accent` | `#4B72E8` | Solid UI accents (rare). Gradient start-of-family. |
| `--lavender` | `#B8A9FF` | Solid lavender for case labels, small highlights. Gradient end-of-family. |
| `--gradient-brand` | `linear-gradient(135deg, #3E55D8, #7C8DF0, #B8A9FF)` | **Signature. Applied to text via background-clip.** |
| `--success` | `#4CD964` | Green checkmarks in trust lines only. |
| `--cta-bg` | `#FFFFFF` | CTA pill background. |
| `--cta-ink` | `#06070F` | CTA pill text (matches `--bg`). |
| `--border-faint` | `rgba(255, 255, 255, 0.06)` | Hairline dividers. |
| `--border-strong` | `rgba(255, 255, 255, 0.14)` | Secondary buttons, card outlines. |

### Where the gradient is used (complete list)

The brand gradient is applied via `background-clip: text` on **exactly these elements, nowhere else**:

1. **The one accent word in the H1 hero** (e.g. `mieux`).
2. **The one Playfair italic editorial word** in section 2 (e.g. `Deux`). This is the only Playfair instance on the page.
3. **Case study stat numbers** (e.g. `48`, `25→3`).
4. **The one accent word in the final CTA H2** (e.g. `ça`).
5. **The logo mark background** in the nav (solid fill, not text).
6. **The about photo circle background** (solid fill, not text — placeholder until photo).

Nowhere else. No gradient on buttons, section titles, body paragraphs, labels, borders, or section dividers.

### What we banish

- **No full-page radial gradient.** The page background is flat `#06070F`.
- **No gradient on buttons.** White pill CTA is solid white.
- **No gradient on H2 section titles or H3.** Only on the specific elements listed above.
- **No cyan, no teal, no neon, no orange.** Only the declared tokens are allowed.

---

## 5. Typography

### Families

| Family | Role | Fallback |
|---|---|---|
| **Satoshi** (900 Black, 700 Bold, 500 Medium, 400 Regular) | Primary display + body. Geometric humanist sans. Matches the agenceooo look. | Inter |
| **Inter** (400/500/600/700) | Fallback for Satoshi. Also used anywhere Satoshi is unavailable. | system-ui |
| **Playfair Display Italic** (500) | Editorial accent. **One word maximum, one time on the landing, not in the H1.** | Georgia |

**Sourcing**: Satoshi is free via Fontshare (`https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400&display=swap`). Inter and Playfair via Google Fonts.

If Satoshi is not available in the Claude Design environment, substitute with **Inter at 900 weight** — the hierarchy and sizes below still apply.

### Type scale

| Role | Family | Size desktop | Size mobile | Weight | Leading | Tracking |
|---|---|---|---|---|---|---|
| **H1 hero** | Satoshi (or Inter) | clamp(64px, 9vw, 128px) | 56px | 900 | 1.0 | -0.03em |
| H1 accent word | Same family as H1 | Same as H1 | Same as H1 | 900 | 1.0 | -0.03em |
| H2 section | Satoshi (or Inter) | 56px | 40px | 700 | 1.05 | -0.02em |
| H3 | Satoshi (or Inter) | 28px | 24px | 700 | 1.2 | -0.01em |
| H4 | Inter | 20px | 18px | 600 | 1.3 | 0 |
| Body Large (intro) | Inter | 20px | 18px | 400 | 1.55 | 0 |
| **Body default** | **Inter** | **17px** | **16px** | **400** | **1.6** | **0** |
| Body small | Inter | 15px | 14px | 400 | 1.55 | 0 |
| Section label | Inter | 13px | 12px | 600 | 1.2 | 0.18em uppercase |
| Button / CTA | Inter | 16px | 15px | 600 | 1 | -0.01em, not uppercase |
| Trust line | Inter | 14px | 13px | 500 | 1.4 | 0 |

### Rules

1. **H1 uses sentence case, not uppercase.** We follow agenceooo: "Un appel pour savoir si ton agence peut tourner **sans toi**." Not "UN APPEL POUR SAVOIR..."
2. **The accent word in the H1 uses the brand gradient** via `background-clip: text`. Same font, same weight as the rest of the H1. Only the fill changes from solid white to the gradient.
3. **Playfair italic does not appear in the H1.** It appears exactly once on the page, in section 2, on a single word, with the brand gradient applied.
4. **No all-caps display.** Except for small section labels (13px) which use uppercase with wide letter-spacing.
5. **Body text is 17px desktop minimum.** Never smaller on the landing.
6. **No mono font on the landing.** Anywhere.

### Where the gradient text appears (reminder)

| Element | Font | Gradient? |
|---|---|---|
| H1 hero accent word | Satoshi 900 | **Yes** |
| H2 section titles | Satoshi 700 | No (solid white) |
| H3 case headlines | Satoshi 700 | No (solid white) |
| Playfair italic word (section 2) | Playfair Italic 500 | **Yes** |
| Case stat number | Satoshi 900 | **Yes** |
| Final CTA accent word | Satoshi 900 | **Yes** |
| Body, labels, buttons, prices | Inter | No (solid) |
| Case meta label | Inter 600 | No (solid `--lavender`) |

### Where the H1 accent lives

One word of the H1, always. Position is flexible but usually:
- The emotional hook word.
- The outcome word.
- The contrast word.

Examples for NORED:
> `Vos équipes sales passent deux heures par jour sur des tâches que l'IA fait mieux.`
> → accent word: **mieux** (gradient)

> `Ce que vos commerciaux font à la main, on l'automatise en dix jours.`
> → accent word: **dix** (gradient)

> `Gagnez deux heures par jour sur les tâches répétitives. Sans changer d'outil.`
> → accent word: **deux** or **sans** (gradient)

---

## 6. Spacing and layout

### Base unit
4px. All spacing is a multiple of 4. Preferred steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.

### Hero vertical rhythm (the most important section)

```
[ top nav, 80px height ]
[ 160px spacing ]
[ H1 (3 to 4 lines, centered) ]
[ 40px spacing ]
[ Body paragraph, centered, max 560px wide ]
[ 56px spacing ]
[ White pill CTA, centered ]
[ 24px spacing ]
[ Green checkmark trust line, centered ]
[ 160px bottom spacing ]
```

Total hero = 100vh minimum on desktop. The CTA is visible without scroll.

### Container widths
- Hero H1 max width: 1000px (so it wraps into 3 to 4 lines, not one long line).
- Body prose max width: 560px.
- Full page content max width: 1200px.
- Gutter: 32px desktop, 20px mobile.

### Section rhythm after the hero
- Section padding: 128px desktop / 80px mobile.
- Between blocks inside a section: 64px / 48px.
- Between headline and body: 24px.
- Between paragraphs: 16px.

---

## 7. Component patterns

### Top navigation

Sticky on top, fully transparent until scroll, then `rgba(20, 23, 52, 0.85)` with backdrop blur. Height 80px.

Structure:
- **Left**: logo (SVG, 32px tall, white version on dark).
- **Center**: 4 menu items. Inter 500, 15px, `--ink-body`. Items: `Process`, `Résultats`, `Témoignages`, `FAQ` (same as agenceooo, adapt labels to NORED: `Méthode`, `Cas`, `Pricing`, `FAQ`).
- **Right**: one CTA pill. White background, `--cta-ink` text, 40px tall, 20px horizontal padding, arrow icon. Label: `Réserver un appel →`.

Below 768px: logo + CTA pill only. Menu collapses behind a hamburger.

### Primary CTA (the white pill)

Exact spec — this is a signature component.

- Background: `--cta-bg` (#FFFFFF).
- Text color: `--cta-ink` (#06070F).
- Font: Inter 600, 16px desktop / 15px mobile.
- Padding: 18px 32px.
- Border radius: 9999px (pill).
- Box shadow: `0 4px 24px rgba(0, 0, 0, 0.2)` for a subtle lift.
- Icon: right arrow, 18px, same color as text, 12px gap from label.
- Hover: translateY(-2px), shadow intensifies.
- Label: `Réserver un appel de 15 min` (hero) / `Réserver un appel →` (nav).

### Secondary / ghost button

- No background.
- Border: 1px solid `--border-strong`.
- Text: `--ink`.
- Padding: 16px 28px.
- Border radius: 9999px (matches primary).
- Font: Inter 600, 15px.
- Hover: background `rgba(255, 255, 255, 0.06)`.

### Trust line (green checkmarks)

Exact copy of agenceooo's pattern. Below the hero CTA.

Structure: three short proofs, horizontal row, separated by 40px gap on desktop / stacked on mobile.

Each proof:
- Green checkmark icon (12px, `--success` color).
- 12px gap.
- Text (Inter 500, 14px, `--ink-muted`).

Example:
```
✓ 30 min avec Honoré   ✓ 100% gratuit   ✓ Sans engagement
```

### Section label (replaces all mono labels)

- Font: Inter 600, 13px.
- Letter-spacing: 0.18em.
- Text-transform: uppercase.
- Color: `--ink-muted` (or `--accent` when it needs more emphasis).
- Optional: preceded by a 32px horizontal hairline `--border-faint`.

Example: `── Méthode` or just `MÉTHODE · 01`.

### Case study card

On dark background, a card is either:
- **Outlined card**: border `1px solid --border-faint`, background `rgba(255, 255, 255, 0.02)`, border radius 12px, padding 40px.
- Or **no card**, just vertical rhythm and a top hairline divider.

Prefer the second (no card) for the hero-adjacent sections. Use outlined cards only for stacked grids of 2+ items.

### Pricing block

- Outlined card on dark.
- H3 title (Satoshi 700, 28px, white).
- Big number below in H2 (Satoshi 900, 56px, white).
- 2 sentences body (Inter 400, 17px, `--ink-body`).
- Ghost link at bottom: `En savoir plus →`.

---

## 8. Section archetypes — the landing structure

The landing has exactly **6 sections**. All on the same `--bg` dark background with the radial gradient. No section background changes.

### Section 1 — Hero (the agenceooo clone)

Exact structure (see § 6 for rhythm):

```
        [small section label, optional]

    Un titre massif qui tient en trois lignes
    centrées, avec exactement un mot en bleu
    pour accrocher l'œil.                       ← one word in --accent

    Une phrase courte qui explique ce qu'on fait.
    Deux lignes maximum. Parle de bénéfices,
    pas de technologie.

         [ Réserver un appel de 15 min → ]       ← white pill

    ✓ 30 min avec Honoré   ✓ 100% gratuit   ✓ Sans engagement
```

No side imagery. No task grid. No stat cards. Hero is one focal point.

### Section 2 — Le diagnostic (what you do manually every day)

Simple section. Label at top, H2 centered, then 4 rows of text.

Each row is one manual task + its time cost. Layout: single column, 800px max width, left-aligned.

```
        ── DIAGNOSTIC

    Ce que votre équipe fait
    chaque jour, à la main.

    45 min   Saisie des données et mise à jour des fiches clients
    30 min   Mails de suivi, relances, réponses standards
    25 min   Devis et propositions commerciales
    20 min   Copier coller entre outils

              Total : deux heures par jour. Dix heures par semaine.
```

The numbers are Satoshi 700 at 32px. The text is Inter 400 at 17px. The total line at the bottom can use Playfair italic on the number "deux" — this is the ONE Playfair italic instance on the page.

### Section 3 — Deux cas concrets

H2: "Deux cas concrets." Then two case study blocks stacked (not side-by-side — side-by-side forces smaller text).

Each case:
- Label (client name or sector).
- H3 (headline of what was done).
- 2 paragraphs body (Inter 400, 17px).
- Mechanical stat pulled out (Satoshi 900, 64px) with a caption below.

No cards, no backgrounds — just vertical rhythm separated by a 1px `--border-faint` divider.

### Section 4 — Ce qu'on fait (the offer)

H2: "Ce qu'on fait." Then 4 rows, one per service:
- Devis automatiques
- Relances automatiques
- Call-to-CRM (transcription et remplissage)
- Email drafting post-appel

Each row: service name (Inter 600, 20px, white) + one-sentence description (Inter 400, 17px, `--ink-body`). No icons unless they add real info.

### Section 5 — Pricing simple

H2: "Pricing simple." Two outlined cards side-by-side on desktop, stacked on mobile.

- **Audit gratuit** — 30 min de diagnostic visio. Ghost link.
- **Projet à partir de 900 €** — Déployé en 5 à 10 jours. Primary button.

### Section 6 — Qui je suis + CTA final

Split in two visual blocks inside the same section:

**Block A — About teaser**:
- Photo d'Honoré (round, 96px).
- 2 phrases (Inter 400, 17px).
- Ghost link "Plus sur Honoré →".

**Block B — Final CTA**:
- H2 centered, large, with one accent word (same pattern as hero H1).
- White pill CTA centered.
- Trust line centered.

This mirrors the hero and closes the page with the same conviction.

---

## 9. Accessibility

- All text meets WCAG AA minimum (4.5:1 for body, 3:1 for large text). With `#06070F` background:
  - White `#FFFFFF` on bg = 19.8:1 ✓
  - `#B8BCD0` on bg = 13.1:1 ✓
  - `#787F96` on bg = 5.6:1 ✓ (minimum usage)
- Focus rings: 2px solid `--accent` with 2px offset, visible on all interactive elements.
- Skip link at top, off-screen until focus.
- `prefers-reduced-motion` honored: drop all animations to 0.01ms.
- Minimum touch target 44×44px on mobile.
- Alt text on all meaningful images. Decorative images use `aria-hidden="true"`.

---

## 10. Motion

One pattern only: on scroll-into-view, opacity 0 → 1, translateY 24 → 0, duration 0.7s, ease `[0.16, 1, 0.3, 1]`.

The hero animates on page load with a 0.1s stagger between:
1. Top nav (fade down from -16px).
2. H1 lines (stagger 0.1s each).
3. Body paragraph.
4. CTA.
5. Trust line.

No parallax. No bouncing chevrons. No scroll-triggered scaling.

---

## 11. References

### What we copy from
- **app.agenceooo.com** — hero layout, dark + radial gradient, geometric sans H1, one-word accent, white pill CTA, green check trust line, top nav pattern.

### What we adapt (NORED identity)
- Accent color: NORED blue `#4B72E8` (not agenceooo violet).
- Background: near-pure black with NORED blue tint `#06070F`.
- One Playfair italic word somewhere on the page (NORED signature). Never in the hero.

### What we do not want
- **Our own v2** — too dense, too many competing focal points, four stat cards in the hero, six uses of Playfair italic on the same page.
- **Generic AI agency landing** — floating dashboard mockups, glassmorphism cards, neon gradients, robot illustrations. None of this.
- **Pure agenceooo clone** — we keep our blue palette and our editorial Playfair italic touch. We are not an agency serving other agencies, we serve brokers.

### One-line summary

Dark lifted stage, one spotlight, one message, one action. The page is a closing room, not a brochure.

---

## 12. Assets to attach in Claude Design

- Fonts: referenced by name in this doc. Satoshi via Fontshare, Inter and Playfair via Google Fonts. No upload needed unless Claude Design asks for files.
- Logos (from `/Users/honore/nored-ai-site/public/`):
  - `logo.svg` — primary logo.
  - `logo-dark.svg` — alternate version.
  - `favicon.svg`.
- Photo: `honore.jpg` — for section 6 about teaser.

---

## 13. Acceptance checklist for the generated mockups

Before approving a Claude Design output, verify:

- [ ] Background is **flat `#06070F`** (near black with blue ink tint). No full-page radial gradient.
- [ ] Hero section has a **very subtle local glow** behind the H1 (rgba(124,141,240,0.10) max). Not visible on other sections.
- [ ] H1 is massive (desktop: 80-128px), in sentence case, geometric sans (Satoshi or Inter 900), centered, 3-4 lines.
- [ ] **Exactly one word** of the H1 uses the **brand gradient** `linear-gradient(135deg, #3E55D8, #7C8DF0, #B8A9FF)` via background-clip text.
- [ ] H1 is not uppercase. Not italic. Not Barlow Condensed.
- [ ] Body text in the hero is 17-20px, light grey, centered, max 560px wide.
- [ ] CTA is a **white pill** with dark ink text and an arrow icon. Not blue. Not outlined. Not sharp-corner.
- [ ] Trust line directly under the CTA: 3 green checkmarks with short labels.
- [ ] Top nav: logo left, 4 items centered, white pill CTA right. Sticky with backdrop blur.
- [ ] Exactly **6 sections** on the page. No more.
- [ ] Playfair italic appears **exactly once** on the page (section 2 total line, on one word, with gradient applied).
- [ ] Brand gradient appears on exactly: H1 accent word, Playfair italic word, case stat numbers, final CTA accent word, logo mark, about photo circle. Nowhere else.
- [ ] No mono font anywhere.
- [ ] No em dashes or hyphens in the copy.
- [ ] No gradient on buttons, section titles (H2/H3), body paragraphs, or labels.
- [ ] No illustration, no 3D render, no dashboard mockup.
- [ ] Body text is 17px minimum.
- [ ] Section label style: Inter small caps, not Geist Mono.
