# Trivex Brand & Design Rules

> Saved from sections 2, 3, and 11 of the Trivex build brief so later edits stay strictly on brand.

## Brand Assets & Color Tokens

### Logo files (in `public/` and `brand/`)
- `logo-horizontal.png`: navbar and light backgrounds (1014×240)
- `logo-horizontal-dark-bg.png`: navy backgrounds and footer (1014×240)
- `logo-mark.png`: compact uses (739×607)
- `logo.png`: stacked version for the About fallback and social image (1079×873)
- `icon.png`: `src/app/icon.png` (512×512); `src/app/apple-icon.png` has a solid `#FFFFFF` background

Never redraw, trace, recolor, stretch, crop further, rotate or add effects to the logo. Use `next/image` with correct intrinsic dimensions. Navbar logo height: 32px mobile, 40px desktop.

### Color tokens (sampled from the logo)
| Token | Hex | Use |
|---|---|---|
| `cyan` | `#0EF3F8` | glows, gradient start, accents on navy. Never text on white |
| `sky` | `#12CFFD` | gradient, decorative |
| `blue` | `#337EF2` | Websites pillar, large graphics |
| `blue-ink` | `#1D5FD1` | links and small text on white |
| `indigo` | `#6A5BF6` | gradient bridge |
| `violet` | `#941BFF` | SEO pillar, focus rings |
| `coral` | `#FE517C` | Ads pillar, warm gradient end |
| `orange` | `#FF9E52` | Ads pillar, primary CTA |
| `ink` | `#0D152D` | headings, navy sections |
| `body` | `#475569` | body text |
| `paper` | `#FFFFFF` | main background |
| `mist` | `#F6F9FC` | alternate band |
| `frost` | `#F0F5FA` | alternate band, inputs |

- Spectrum gradient: `linear-gradient(120deg, #0EF3F8, #337EF2 25%, #941BFF 55%, #FE517C 78%, #FF9E52)`.
- Primary CTA: orange to coral gradient with **ink** (`#0D152D`) text (white text fails contrast).
- Pillar colors: Websites = blue, SEO = violet, Ads = coral/orange, Care = sky/cyan. Use them consistently in navigation, cards, service pages and form chips.
- The site is mostly white. Use navy (`#0D152D`) only for the Ads section and the footer, so those feel like an event.

## Design Direction: "Folded Light"

The logo is made of folded translucent ribbons cut at 60 degrees. Build the whole visual language from that.

- **Geometry.** All diagonals are 60 degrees: section cuts, card corner chamfers (`clip-path`), dividers, hover sweeps, drawer edge. Structural corners are sharp (0 to 4px). No generic rounded-card grid.
- **Signature element: the Thread.** One ribbon in the spectrum gradient starts inside the hero, folds at 60-degree angles down the homepage, passes behind content, changes to each pillar's color as that service appears, and ends by framing the contact form. Draw it as SVG, progress linked to scroll. On mobile it becomes a slim left-edge rail. It never covers text or blocks clicks.
- **Material.** Layered translucent planes with a crisp 1px light edge, like the highlight lines in the logo. Limit `backdrop-filter` to a few small surfaces.
- **Type.** Via `next/font/google`: **Archivo** with the `wdth` axis, expanded (about 115 to 125%) for headings to echo the wide TRIVEX wordmark; **Instrument Sans** for body. Display `clamp(2.25rem, 6vw, 4.75rem)`, line height 1.04; body 17px/1.65, max 68 characters. Check expanded headings for overflow at 360px.
- **Layout.** Left-aligned, asymmetric, generous space. Vary the composition from section to section.
- **Motion.**
  - One orchestrated hero entrance (under 1.2s): planes unfold along the 60-degree axis, then the Thread draws.
  - Scroll-linked Thread and services story.
  - Elsewhere, motion only responds to the visitor: hover, tap, open, filter. No fade-up on every section.
  - React `<ViewTransition>` from service cards to service pages.
  - Animate only transform, opacity and SVG stroke. Respect `prefers-reduced-motion` with a complete static version. Content must be readable without animation.
- **Avoid.** All-caps eyebrow labels above headings, one gradient word inside a headline, arrows appended to buttons, floating blurred blobs, particle backgrounds, stock photos, identical icon-title-text cards, scroll hijacking, custom cursors.

## Hard Rules

- No fake testimonials, client logos, statistics, awards or guarantees.
- No heavy 3D libraries, no external stock images. CSS, SVG and lucide icons only; inline SVG for brand icons such as WhatsApp, GitHub and LinkedIn.
- No developer jargon in the hero or main pitch.
- No dead `#` links, unused code or console errors.
- Keyboard accessible, visible focus, semantic landmarks, WCAG AA contrast.
