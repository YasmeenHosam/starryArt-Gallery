# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences served equally:

1. **Freelance clients** — photographers, wedding studios, editorial publications, and commercial brands seeking high-end photo retouching, color grading, or restoration, who arrive to judge quality on before/after plates and request a quote.
2. **Remote hiring managers & creative teams** — art directors, creative producers, and agencies evaluating Mohamed Emad for ongoing or full-time remote photo editing and colorist roles, who arrive to verify craft, toolkit, workflow reliability, CV, and availability.

## Product Purpose

Starry Art is the online portfolio and inquiry front door for Mohamed Emad (Senior Photo Editor & Colorist, Cairo `UTC+2`, remote worldwide). It exists to turn visitors into either commissioned freelance quote requests or remote role inquiries by letting them inspect raw-vs-graded proof directly and understand the editing pipeline.

Success means both audiences can quickly assess retouching quality, trust the craft discipline, and complete a freelance quote or remote-role inquiry (or reach out via email / Adobe Portfolio / CV) with minimal friction across English, Arabic (RTL), and German.

## Positioning

Natural texture preservation and calibrated color accuracy: two-band frequency separation, non-destructive layered retouching, and D65 print/web soft-proofing—rather than destructive smoothing or one-click filter presets.

## Operating Context

- Evaluated on desktop and mobile web across time zones (Cairo `UTC+2`, remote worldwide).
- Works alongside Adobe Portfolio (synced statically via `public/data/adobe-portfolio.json`), downloadable CV, email (`mailto:` and copy-email fallback), and optional form webhook (`VITE_CONTACT_FORM_ENDPOINT`).
- Visitors review pairs of RAW-vs-finished plates via interactive before/after comparison controls and lightbox inspection (`Slider` and `Side-by-Side` modes).
- Current priority stated by owner: refining and optimizing UX/UI across the existing implementation.

## Capabilities and Constraints

Confirmed capabilities to preserve:
- Trilingual support (`EN` / `AR` / `DE`) with live language switching, `dir="rtl"` mirroring for Arabic, and localized metadata/copy.
- Static Adobe Portfolio JSON feed (`public/data/adobe-portfolio.json`) with silent fallback to `src/data/portfolioData.ts`, filterable by discipline (`portrait`, `commercial`, `wedding`, `color`).
- Interactive before/after comparison slider (pointer, touch, and keyboard accessible) and project lightbox (`Slider` and `Side-by-Side` modes).
- Dual-mode inquiry flow (`Freelance Quote` / `Remote Role Inquiry`) with client-side validation, optional `VITE_CONTACT_FORM_ENDPOINT` submission, `mailto:` fallback, copy-email action, and CV download link.
- Existing React + TypeScript + Vite + Tailwind CSS codebase (`package.json`, `vite.config.ts`).

Open decisions / pending real inputs:
- Formal WCAG target not yet confirmed.
- Production `VITE_CONTACT_FORM_ENDPOINT`, real email/phone/social URLs, Adobe Portfolio profile URL, and final PDF CV are pending replacement.
- Replacement of placeholder project entries, client names, stats, testimonials, and sample media with verified real work is pending.

## Brand Commitments

- Brand name: **Starry Art**; founder/practitioner: **Mohamed Emad** (`Senior Photo Editor & Colorist`, Cairo `UTC+2`, remote worldwide).
- Preserve the **Starry Art** name and brand concept (already anchored in the repo's *Starry Night* / museum gallery framing).
- Preserve trilingual editorial voice (`EN`, `AR`, `DE`) and the Adobe Portfolio integration.
- No additional brand assets or locked voice guidelines beyond the incumbent copy have been formally finalized yet.

## Evidence on Hand

Repository assets and metadata exist, but the owner confirmed **all current entries are placeholders**—future work must treat them as unverified sample content and never cite them as real testimonials, verified metrics, or live client endorsements:

- `src/data/siteConfig.ts` — **placeholder** stats (`7+` years, `420+` projects, `24–48h` turnaround, `94%` retention), contact details (`hello@starryart.studio`, `+20 100 000 0000`), social URLs (`instagram.com`, `behance.net`, `linkedin.com`), and Adobe Portfolio URL (`starryart.myportfolio.com`).
- `public/Mohamed-Emad-CV-Placeholder.txt` — **placeholder** CV text file pending replacement with a final PDF resume.
- `public/data/adobe-portfolio.json` & `src/data/portfolioData.ts` — **placeholder** client names, project breakdowns, metadata (`Atelier Vance Paris`, `Maison Kaelen Geneva`, `Lina & Marco Studio`, `Helios Architectural Press`, `Osteria Solis`, `Northlight Travel Quarterly`), and **placeholder** testimonials (`Claire Delacroix`, `Marco Bellini`, `Hendrik Baumann`).
- `public/images/` — **placeholder/sample** hero and before/after gallery assets (`hero-starry-portrait.jpg`, `van-gogh-cutout.png`, `starry-night.gif`, `starry-night.mp4`, `service-*.jpg`, `work-*.jpg`).
- `README.md` lists `https://starry-art-portfolio.vercel.app` as live demo URL (treat as unverified repo metadata until confirmed).
- **Absences not to fabricate:** verified client quotes, real performance/retention metrics, real pricing tiers, turnaround guarantees, and third-party press or certifications.

## Product Principles

1. **Serve freelance and hiring paths equally** — Keep both quote commissioning and remote-role evaluation clear, credible, and reachable without one obscuring the other.
2. **Proof over claims** — Let direct before/after inspection and concrete grading notes carry credibility rather than unverified badges, inflated metrics, or fabricated testimonials.
3. **Preserve natural texture and color discipline** — Frame work around calibrated accuracy, non-destructive layering, and print/web proofing rather than stylized filter tricks.
4. **Equal craft across EN, AR (RTL), and DE** — Treat Arabic right-to-left layout, German text expansion, and English as first-class experiences, not afterthoughts.
5. **Keep placeholder content honest and swappable** — Maintain clean separation of content (`src/data/siteConfig.ts`, `public/data/adobe-portfolio.json`, `public/images/`) so real work, CV, and contact details can drop in without rewriting UI code.

## Accessibility & Inclusion

- Existing baseline supports `dir="rtl"` for Arabic, keyboard/pointer/touch interaction on before/after sliders, and `prefers-reduced-motion` handling for smooth scrolling.
- No formal compliance standard (e.g., WCAG 2.1 AA) has been formally committed yet; verify contrast, focus states, keyboard flows, RTL mirroring, and mobile touch targets during UI/UX refinement.
