# DESIGN.md — Delta Cafés · Coffee Cycle page

## 1. Source and capture context

- **URL:** https://deltacafes.com/en/coffee-cycle
- **Captured:** 2026-12-21 via Firecrawl `firecrawl_scrape` (`maxAge: 0`, `onlyMainContent: false`), formats `branding`, `markdown`, `screenshot` (full page), `images`.
- **Viewport:** desktop, 1920 × 6124 px full-page screenshot. **No mobile, tablet, hover, focus or animation states were captured.**
- **Screenshot inspected:** yes, in four 1920×1550 crops. The top of the capture (header, hero, and most of Chapter I "Origins") did not render in the screenshot, so the hero and Chapter I are known from markdown only. See §9.
- **Evidence labels:** **[E]** extracted from branding data or markdown; **[V]** visual estimate from screenshot pixels (approximate, not CSS); **[P]** proposed implementation choice.
- The branding extractor reported low overall confidence (0.34; colors 0.68; buttons 0). Treat component details as [V].

## 2. Character

Dark, warm, editorial, cinematic. Near-black espresso background, pale peach/cream type, condensed all-caps display headings, a refined text serif/grotesque for body, oversized rounded "chapter" cards whose photographs fade into the page background. Pill buttons. Restrained: one cream accent family on brown-black.

## 3. Design tokens

### Color  [E unless noted]

| Role | Value | Notes |
|---|---|---|
| `bg` page | `#110B08` | branding `background` |
| `text` / primary | `#F8EAE0` | branding `primary`, `textPrimary` |
| `accent` / link | `#EDD1BD` | branding `accent`, `link`; matches display headings and primary button fill [V] |
| `bg-card` chapter card | ≈ `#150D0A` | [V] marginally lighter than page; unmeasured |
| `btn-secondary` (arrow circle) | ≈ `#3A2620` | [V] dark brown with cream arrow |
| `surface-warm` band below the history image | ≈ `#35221D` | [V] |
| `footer-bg` | ≈ `#100A07` | [V] |
| `theme-color` meta | `#ffe000` | [E] browser chrome only; **not** used in the UI seen |
| logo fill | `#EDD1BD` with inline override `rgb(248,234,224)` | [E] from SVG |

Color scheme: dark only (`colorScheme: dark`).

### Typography

| Role | Family | Evidence |
|---|---|---|
| Display / headings | **Trade Gothic** (condensed bold, all caps) | [E] branding role `heading`; condensed cut visible in screenshot [V] |
| Body / UI | **Delta-Season** (custom text face) | [E] branding role `body`. Font files not retrieved |

Reported sizes [E]: `h2 44px`, `body 24px`, `h1/h3 16px`. The chapter titles in the screenshot are far larger than 44px (cap height ≈ 90px, so roughly 120–130px font size) [V], so the extracted h2 size does not describe them. Treat the 44px figure as unresolved.

Observed styles [V]:
- Chapter titles ("ROAST", "BLEND"): condensed bold uppercase, cream `#EDD1BD`-ish, tight tracking, ~1:1 line height.
- "More **than** 60 **years of** Stories": same face; connector words ("than", "of") are set smaller and lighter in weight, content words large. Markdown shows this as `_emphasis_` around the small words (`More _than_ 60 Years _of_ Stories`, `The Coffee Cycle` with `_The_`).
- Eyebrow ("CHAPTER II", "THE HISTORY OF DELTA"): ~16px uppercase serif/text face, centered.
- Chapter description: ~18–20px light text face, line height ~1.2, color slightly dimmed cream, max width ≈ 270px.
- Footer column headings: condensed bold uppercase ~16px; footer links: text face ~16px; contact value ~26px text face; contact labels ~11px condensed uppercase.

### Spacing, radius, shadow

- Base unit **4px** [E].
- Radius: **16px** [E] token; chapter cards appear to use a larger radius, ≈ 40–48px [V].
- Shadows [E]: `sm: 1px 1px 4px rgba(0,0,0,.2)`, `inner: inset 1px 1px 0 rgba(255,255,255,.3)`. Where they are used was not observed.
- Container: chapter cards span x≈142→1763 at 1920px, i.e. ≈ 1620px wide with ≈ 142px side gutters [V]. Gap between cards ≈ 70px [V].

## 4. Layout (desktop, in page order)

1. **Header / nav** — markdown shows a logo link, a "Menu" toggle with two groups (Delta Cafés, Coffee Culture), plus Products, Business Solutions, Sustainability, Journal, D de Delta, Quiz; language switch PT / EN / ES. Visual not captured [E, text only].
2. **Hero** — title "The Coffee Cycle" with italic-emphasized "The" and an intro paragraph (text only; visual not captured).
3. **Four chapter cards**, stacked vertically (Chapter I Origins, II Roast, III Blend, IV Tasting). See §5.
4. **Full-bleed history banner** — edge-to-edge group photograph, dark overlay, centered eyebrow + two-line display heading + pill button "Our History →". Height ≈ 1,320px at 1920 wide [V]. Followed by a ≈ 160px flat warm-brown band (`≈#35221D`) [V].
5. **Footer** — large logo at left (cropped at the viewport edge in the capture), three link columns, contact column at right, black strip at bottom.

## 5. Components

### Chapter card  [V]
- Rounded rectangle (~1620 × ~840px) on the page background.
- Upper ~430px: a darkened photograph (roasting/grinding/beans/cupping texture) that fades to the card background; photos are very dim, effectively a texture.
- Centered eyebrow "CHAPTER N" near the top of the card.
- Three-column row aligned to the image's bottom edge: **left** big title, **center** line-art icon, **right** short description. Left text starts at x≈270, description column at x≈1365 [V].
- Centered "Discover" button near the card's bottom, ≈ 400px below the row.
- Per-chapter icons are thin cream line art: Roast = bean with steam, Blend = three beans, Tasting = cup & saucer with the Delta triangle. Chapter I's icon was not seen.

### Button "Discover →" / "Our History →"  [V]
- Two joined pieces: a cream pill (`≈#EDD1BD`, dark brown label ~15px, height ≈ 52px, width ≈ 105px) and a circular dark-brown arrow button of the same height (`≈#3A2620`, cream arrow) touching it. The history banner variant uses a lighter near-white pill (`≈#F8EAE0`).
- Hover/focus/pressed states unobserved.

### Footer  [V]
- Column headings in condensed caps; nested sub-links (Origins, Blend, Roast, Tasting) indented and smaller under "Coffee Cycle". Bold condensed top-level links for Products, Business Solutions, Sustainability, Journal, D de Delta, Quiz.
- Contact block: email, customer support and technical support numbers, a small disclaimer line.

### Logo  [E]
Triangular Delta mark with "DELTA CAFÉS" wordmark, inline SVG, viewBox 0 0 80 80, fill cream. Favicon: https://deltacafes.com/favicon.svg. Apple touch icon: https://deltacafes.com/apple-touch-icon.png (180px).

## 6. Imagery  [E for URLs, V for treatment]

Images are served through `https://deltacafes.com/_vercel/image?url=<sanity cdn url>&w=…&q=88` from `cdn.sanity.io/images/pcdkofnf/production/`. No files were downloaded; URLs are not verified as redistributable.

| Use | Asset (Sanity id prefix) | Size |
|---|---|---|
| History banner (family group portrait with coffee sacks) | `c49ff553998a…` | 3400×1966 |
| OG / share image | `9a25f75811a7…` | 2400×1260 |
| Full-width/large photos, likely chapter backgrounds | `f9570482b677…`, `b7706143e025…`, `2c70c1d7fa30…` (1920×1080), `e6c4d6f82adf…` (3840×2160) | — |
| Nav thumbnails | `58196a9e00d6…`, `3cc867af6ecb…`, `360034adb256…`, `608546f91cd6…`, `f25bc355a209…`, `cf329b54fe19…` | ≈500×320 |
| Quiz icon | `https://deltacafes.com/imgs/product/quiz-icon.png` | — |

The mapping of the 1920×1080 / 3840×2160 images to specific chapters was not verified. Treatment [V]: photos are heavily darkened (≈ 70–85% black overlay), cropped inside rounded cards, and blended into the page bg with a vertical gradient. The history banner is brighter, with a modest dark overlay and warm tone.

## 7. Implementation guidance  [P]

```css
:root{
  --bg:#110B08; --text:#F8EAE0; --accent:#EDD1BD;
  --card:#150D0A; --btn-2:#3A2620; --band:#35221D;
  --radius:16px; --radius-card:44px; --u:4px;
  --font-display:"Trade Gothic","Trade Gothic Next Condensed","Oswald",sans-serif;
  --font-body:"Delta-Season","Söhne","Inter",sans-serif;
}
body{background:var(--bg);color:var(--text);font-family:var(--font-body)}
.chapter{width:min(1620px,100% - 284px);margin-inline:auto;border-radius:var(--radius-card);background:var(--card);overflow:hidden}
.chapter__media{height:430px;background:linear-gradient(#0008,#000c),var(--img) center/cover}
.chapter__title{font:700 clamp(64px,6.5vw,124px)/.95 var(--font-display);text-transform:uppercase;color:var(--accent)}
.btn{display:inline-flex;gap:2px}
.btn__label{background:var(--accent);color:var(--bg);border-radius:999px;padding:16px 24px}
.btn__arrow{background:var(--btn-2);color:var(--text);border-radius:999px;width:52px;height:52px;display:grid;place-items:center}
```

- Trade Gothic and Delta-Season are licensed/custom; substitutes above are my suggestions, not from the source. Use the real fonts only if licensed.
- Stack the three-column chapter row on mobile [P]; the source's mobile behavior is unknown.
- Set `color-scheme: dark`; keep one accent family.

## 8. Fidelity statement

Observed/extracted: palette base, font families, 4px unit, 16px radius, section order, copy structure, asset URLs. Approximated: card radius, card/button/band colors, all sizes other than those in §3 [E], paddings, gaps. Not reproducible from this capture: fonts, motion, responsive behavior, interaction states.

## 9. Unresolved

- Header and hero visuals, and Chapter I card (missing from the screenshot; probably scroll-pinned or lazy-rendered). Recapture with a `waitFor` or an interactive browser to confirm.
- Real h1/h2 sizes (branding says 44/16px; screenshot shows much larger type).
- Scroll animations (cards and images fade; possible parallax) and hover states.
- Mobile layout and breakpoints.
- Font file URLs and licenses.
- Per-chapter background image mapping.
