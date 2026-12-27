# Starry Art — Photo Editing & Color Grading Portfolio

A dark luxury, museum-inspired photo editing and color grading portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

- **Live Demo (GitHub Pages):** https://yasmeenhosam.github.io/starryArt-Gallery/
- **Live Demo (Vercel):** https://starry-art-portfolio.vercel.app

## Features
- **Museum Zoom-Out Hero:** Features the animated GIPHY *Starry Night* sky behind a custom transparent cutout portrait of Vincent van Gogh that smoothly pulls back on scroll into an ornate gilt museum frame with an overhead brass picture light and engraved plaque.
- **Responsive Mobile & Tablet Layout:** Preserves the full uncropped `16:9` painting on phones and portrait tablets with isolated section stacking to prevent scroll overlaps.
- **Interactive Before & After Comparisons:** Accessible pointer, touch, and keyboard slider plates backed by aligned RAW vs. finished color-graded pairs.
- **Adobe Portfolio JSON Integration:** Loads project entries quietly from `public/data/adobe-portfolio.json` with filterable gallery categories, a lazy-loaded Lightbox (`Slider` and `Side-by-Side` modes), and links to Adobe Portfolio.
- **Trilingual Support (`EN / AR / DE`):** Header language switcher toggling copy, document direction (`RTL` for Arabic), arrow mirroring, and `Amiri` / `IBM Plex Sans Arabic` fonts.
- **Freelance & Remote Hiring Flow:** Dual-mode inquiry modal (`Freelance Quote` / `Remote Role Inquiry`) with validation, optional `VITE_CONTACT_FORM_ENDPOINT` webhook support, `mailto:` fallback, copy-email action, and CV download link.

## Project Structure
```text
public/
  data/adobe-portfolio.json   # Edit this file to update projects & Adobe Portfolio links
  images/                     # Hero canvas, Van Gogh cutout, animated sky, and portfolio plates
  favicon.svg
  robots.txt
  sitemap.xml
src/
  components/                 # MuseumHero, LivingStarryCanvas, BeforeAfterSlider, Lightbox, etc.
  data/siteConfig.ts          # Brand, contact, social links, tools, and stats configuration
  i18n/translations.ts        # English, Arabic, and German copy
  services/adobePortfolio.ts  # Loads public/data/adobe-portfolio.json with fallback
```

## Local Development
```bash
npm install
npm run dev
```

To test on another device over your local Wi-Fi network:
```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

## Production Build
```bash
npm run build
npm run preview
```

## Customization
- Update personal info, email, social URLs, CV path, and stats in `src/data/siteConfig.ts`.
- Add or update projects and Adobe Portfolio URLs in `public/data/adobe-portfolio.json`.
- Optionally set `VITE_CONTACT_FORM_ENDPOINT` (e.g. a Formspree endpoint) to enable live form submissions.
