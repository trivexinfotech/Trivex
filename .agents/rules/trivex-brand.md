# Trivex Brand & Code Rules

## Colors (only these, apart from the logo)
- Page backgrounds: white `#FFFFFF` and light blue-grey `#EDF2F9` (alternate sections)
- Headings and footer background: navy `#0D152D`
- Body text: `#475569`
- Links, icons, and normal buttons: blue `#1D5FD1`
- Main "Chat on WhatsApp" buttons only: orange `#FF9E52` with navy `#0D152D` text
- Card borders: `1px solid #D8E1EE` with `12px` corners (`rounded-xl`)
- No gradients anywhere

## Layout & Copy
- Alternate white (`#FFFFFF`) and `#EDF2F9` section backgrounds
- Section vertical padding: `64px` mobile (`py-16`), `96px` desktop (`lg:py-24`)
- Each section has a clear heading, one short intro line, then clean content
- Service and audience cards have at most two short lines of text each
- No overlapping elements, slanted cuts, ribbons, scroll effects, or page transitions
- Plain everyday words, no developer jargon

## Logo Files (in `public/` and `brand/`)
- `logo-horizontal.png`: navbar and light backgrounds
- `logo-horizontal-dark-bg.png`: navy footer
- `logo-mark.png`: compact uses
- `logo.png`: stacked version for About fallback and social image
- `icon.png`: `src/app/icon.png` and white-backed `src/app/apple-icon.png`
- Never redraw, trace, recolor, stretch, crop, or add effects to the logo

## Code Simplicity
- JavaScript (`.jsx` / `.js`), one file per section in `src/components/`
- Keep files under about 150 lines with short plain-English comments
- Text and lists live in `src/data/` and render via `.map()`
- Plain HTML first (`<details>` for FAQ, native `<select>` and checkboxes, `useState` for tabs/menu)
- No custom hooks, generics, extra wrapper components, `shadcn/ui`, `motion`, or `react-hook-form`
- Keep SEO metadata, `noindex` concept demos, consent-gated analytics, `/api/contact`, and honest WhatsApp fallback intact
