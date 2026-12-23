# Reval Cafe — Corporate Brand Identity Presentation

A clean, shareable corporate presentation deck introducing Reval Cafe's refined **Rich Cherry (`#6B0F1A`)** brand palette, side-by-side mascot logo concepts (**Option A** and **Option B**), logo surface variations, and real-world cafe mockups.

## Highlights

- **Refined Cherry Palette**: Interactive comparison lifting the original deep maroon (`#470206`) to a lighter, more legible rich cherry (`#6B0F1A`) with RGB values and WCAG contrast specs.
- **Equal Mascot Showcase**: Dedicated spotlight slides and a balanced head-to-head comparison for **Option A (Young Scarfed Woman)** and **Option B (Retro Grandma)**.
- **Exact Logo Variation Engine**: Automatically masks both original logo assets in the browser so every mark renders seamlessly on cherry, original maroon, archival paper, and espresso charcoal grounds.
- **Photorealistic Mockups**: Storefront signage, illuminated blade signs, frosted glass window decal, embroidered barista aprons, canvas tote bag, and crew uniform shirt—all inspectable in a high-resolution lightbox.
- **Slide Deck + Grid Overview**: Full keyboard navigation (`←` / `→` / `Space`), Grid Overview Mode (`G` or `Esc`), URL-hash deep linking (`#slide-3`), and Fullscreen presenting.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/brand.ts` — Palette tokens, logo metadata, mockup catalog, comparison attributes, and slide registry.
- `src/components/MaskedLogo.tsx` — Client-side luminance-to-alpha masking component preserving exact attached artwork across light and dark backgrounds.
- `src/components/TopBar.tsx` — Three-zone editorial navigation header.
- `src/components/BottomRail.tsx` — Progress track, slide controls, and share link copy action.
- `src/components/OverviewGrid.tsx` — 10-slide gallery grid for instant navigation.
- `src/components/LightboxModal.tsx` — Fullscreen mockup inspection modal.
- `src/components/slides/` — Modular components for each of the 10 widescreen corporate presentation slides.
- `public/assets/aistudio/` — Original attached Reval Cafe logo PNG assets.
- `src/assets/images/` — Photorealistic cafe signage, window decal, apron, tote bag, and uniform mockups.
