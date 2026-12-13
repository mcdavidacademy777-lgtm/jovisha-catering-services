# Jovisha Catering Services — Artisan Bakery & Catering Webstore

Dynamic 3D-animated React + TypeScript storefront for **Jovisha Catering Services** (**Adenta, Accra · Ghana**). Built with **Vite** and **Tailwind CSS**, powered by client-side `localStorage` persistence (shopping bag, saved favorites, bespoke cake/catering requests, and order drafts) and direct **WhatsApp checkout**—with zero backend or database setup required.

- **Location:** Adenta, Accra, Ghana (Free Adenta pickup & Accra delivery zones)
- **WhatsApp / Order Line:** `024 6521157` / `+233 24 652 1157` — [https://wa.me/233246521157](https://wa.me/233246521157)
- **Currency:** Ghanaian Cedi (`GHS` / `GH₵`)

---

## Local Development Commands

```bash
# Install dependencies
npm install

# Scan public/assets/* and start the local Vite dev server
npm run dev

# Re-scan public/assets/* and regenerate src/data/generatedMediaManifest.ts
npm run scan:media

# Run strict TypeScript typecheck
npm run typecheck

# Scan media, typecheck, and build the production bundle in dist/
npm run build

# Preview the built production bundle locally
npm run preview
```

---

## Adding New Cake, Wedding, Dessert & Pastry Media

All static media lives under `public/assets/`:

```text
public/assets/
├── branding/   # Crest logo (jovisha-logo.jpg)
├── cakes/      # Celebration cakes, loaf cakes, wedding cakes (.jpeg, .jpg, .png, .webp, .mp4)
├── desserts/   # Chilled cake parfait cups & trifles
├── pastries/   # Meat pies, glazed pastries, shortbread & cookie boxes
└── videos/     # 360° cake turntable & kitchen showcase .mp4 reels
```

### How to Drop In New Photos or Videos
1. Place your new kebab-case image or `.mp4` clip into the matching folder under `public/assets/`.
   - **Wedding & Tiered Cake Photo Slots:** Drop photos containing `wedding`, `tier`, or `bridal` in the filename into `public/assets/cakes/` (for example `wedding-ivory-2-tier.jpeg`, `wedding-royal-3-tier.jpeg`, `wedding-grand-4-tier.jpeg`). They automatically populate the 3 photo-ready Wedding & Tiered Cake cards with zero layout shift.
2. Run the media scanner (also runs automatically during `npm run dev` and `npm run build`):
   ```bash
   npm run scan:media
   ```
3. To add custom descriptions, flavor lists, or multi-size `GH₵` variants for a newly added file, register its filename inside `src/data/catalog.ts`. Unregistered files are still automatically mapped with sensible defaults.

---

## Deploying to GitHub & Vercel

1. Push this repository to GitHub (`.gitignore` excludes `node_modules/`, `dist/`, `.env*`, and OS/editor files).
2. Import the GitHub repository into **Vercel**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** None required (100% static + browser `localStorage`)
