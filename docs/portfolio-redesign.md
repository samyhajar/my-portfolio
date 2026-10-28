# Portfolio discovery, redesign, and verification

Date: 28 October 2026

Latest correction: Foodish and Lullabee were removed at the user's request, leaving 15 projects. Corked now uses normal-scale, full-resolution Android captures with complete portrait previews. The initial discovery history below records the earlier expansion; see [the current project discovery report](project-discovery.md) for the corrected inventory and screenshot provenance.

## Repository and source mismatch

- Workspace: `C:\Users\samyh\Projects\my-portfolio`.
- Verified origin: `https://github.com/samyhajar/my-portfolio.git`.
- Starting commit: `7b70f64` — visitor counter, consent, and legal pages.
- Feature branch: `feature/green-project-showcase`, created before source edits.
- Fetched origin; its only advertised branch was `main`, at the same commit.
- Reviewed all 35 reachable commits, including the global styles, layouts, and hero implementations. No matching sage-green theme or deployed logo was present in that history. The localized stylesheet was introduced by `d042c26` with neutral tokens, and the current layout added white, cyan, and fuchsia surfaces with purple/pink/blue text gradients.
- The supplied [deployed reference](https://my-portfolio-rust-eight-12.vercel.app/en) visibly contains a sage-green theme and a separate `logo-mark.png` asset. Its hero gradient uses `#5e7563`, `#7f9684`, and `#b8c8b4`. These differ from the checked-out source even under the same light theme.

Running npm uses local source files. Installing dependencies does not retrieve changes from a Vercel deployment. The observed difference is in the deployed code/assets, not simply a browser theme preference. Later Vercel inspection identified the previous production deployment as main commit `b913cff`, newer than the initial local checkout. That explains why installing dependencies alone did not reproduce it.

The local implementation now includes the reference palette, background treatment, and logo. The logo was downloaded directly from the supplied deployment, without modification. Neither the local nor remote `samyhajar/portfolio` repository was modified.

The pre-existing changes to `package.json` and `package-lock.json` were preserved. In particular, this machine already had Next.js 16.4.3 installed before the redesign.

## Project inventory

The first inventory correction established six real projects. Further discovery expanded the portfolio to **17 projects**, documented in [the expanded discovery report](project-discovery.md). The user confirmed that the previous AI Recipe Generator and Mining Operations Dashboard entries were not real projects; both entries, their translated claims, detail routes, and image assets have been removed. Corked is explicitly marked as in development for iOS and Android. Descriptions and roles are available in English, German, French, and Spanish. The original OSFS, Ortho, and Werkzeugkiste impact figures remain as supplied content and were not independently audited; the new entries use implementation outcomes without invented usage or revenue metrics.

| Project | Existing visual | Detail gallery | Public destination evidence |
| --- | --- | --- | --- |
| OSFS Formation Portal | `osfs-hero.png`, original interface screenshot | Hero and documents | `https://formation.osfs.world/` returned 200 and redirects to `/en` |
| Ortho Dr. Schuh Patient App | Three original mobile interface screenshots | Hero, two mobile images, admin | User-confirmed `https://app.orthopaede-drschuh.at/` returned 200 at its login page; no login attempted |
| Die digitale Werkzeugkiste | `werkzeugkiste-correct.png`, existing application screenshot | Four existing screenshots | `https://werkzeugkiste.arbeitplus.at/` returned 200; live screenshot captured |
| Corked | Original Android emulator captures of Home, Chef's Table, and cellar metrics | Three original screenshots | Local `corked` source and release evidence; ongoing iOS/Android development |
| liemarie | Direct capture of the user-confirmed live website | Home, reportages, project page | `https://lisa-blue.vercel.app/` and both captured subpages returned 200; local `lisa` origin is `samyhajar/liemarie` |
| Payload AI Assistant | Original chat/search and collection-proposal captures | Search, proposal, KPI report | Local `payload-ai-copilot` README, implementation, and existing browser screenshots; remote `payload-report-ai-demo` README corroborates the same project |

The staged room/device mockups have been replaced with interface-only images. Portrait app captures display side by side. Following the user's card-sizing correction, previews now use `object-cover` with top alignment to fill their frames; the case-study carousel's 16–32px inset padding was removed. Some screenshots crop to the frame's aspect ratio. The year/index badge sits below the image so it does not cover the interface. No generated replacement screenshots were used. The recipe/mining image-editing jobs were stopped when the user corrected the project inventory.

Liemarie was initially described as a Payload project, but the user confirmed the actual preview URL after clarification. Its inspected source uses a custom Next.js/Supabase CMS, so that is the stack shown. Collection editing and KPI generation belong together in the Payload AI Assistant entry, rather than being presented as separate duplicate projects.

Screenshot provenance: Corked captures were copied unchanged from `corked/docs/release/evidence/android/`; the source README identifies them as development-emulator evidence with synthetic accounts. Payload captures were copied unchanged from `payload-ai-copilot/artifacts/`; the project documentation identifies its CRM seed data as fictional demo data. Source repositories were inspected read-only. Liemarie screenshots were captured from public pages without signing in or making changes.

The full master-task text was not present in this conversation or repository. Implementation follows the explicit request, existing project inventory, and subsequently supplied deployment reference. No additional projects, private URLs, or product metrics were invented.

## Implementation

- Shared screenshot-led cards on the homepage and archive: image, title, localized description and role, year, category tags, technology list, and persistent case-study action. Existing valid demo links remain available.
- Three-, two-, and one-column layouts replace the hover-dependent homepage list and 500-viewport-height desktop archive. No WebGL is needed to browse project cards. The interactive technology globe remains.
- Cards render in the initial page markup, with responsive Next.js images and native keyboard links. Focus treatments, 44px actions, and reduced-motion behavior are included.
- Restored the deployment's sage-green visual language and expandable SH logo. Light, dark, and system themes remain supported. The first toggle now correctly switches a system-selected theme.
- Navigation retains the active section, language selector, visitor counter, contact entry point, and mobile menu. Mobile links from project pages now return to the corresponding localized homepage section. The menu uses the existing Radix sheet for keyboard focus and Escape handling.
- Replaced the overlapping two-word animation with a single readable word that transitions between the existing translated phrases. Reduced-motion users receive a static word.
- Preserved project carousels, swipe interaction, contact/Calendly/email actions, resume PDF, legal pages, consent controls, and the visitor-counter integration. Carousel arrows are labeled and available on touch/focus.
- Fixed baseline lint errors in text animation, locale typing, and the retained legacy 3D gallery; removed unused imports. The legacy 3D implementation updates shader instances through refs.

## Captures

- `artifacts/before/`: local desktop home, featured projects, archive, and mobile home before changes.
- `artifacts/reference/`: deployed light and dark homepage, deployed project section, and the public Werkzeugkiste application.
- `artifacts/after/`: final desktop and mobile homepage/project screenshots, archive in light/dark, a case study, mobile contact, and `verification.json`.

## Validation

`npm run lint`, `npx tsc --noEmit`, and `npm run build` pass. The existing `middleware.ts` naming convention emits a Next.js deprecation warning; it does not prevent the build and was left outside this visual redesign.

The production browser suite is `scripts/verify-portfolio.mjs`. The latest results are recorded in `artifacts/after/verification.json`, covering:

- Featured and archive content, loaded images, keyboard case-study activation, and carousel navigation.
- All 17 case studies in all four locales, language changes without losing the current page, and localized mobile section navigation.
- Removal of the fictional project routes, the development label on Corked, and original interface assets.
- Theme persistence, system-dark detection, and the first theme-toggle click.
- Contact dialogs from the page and mobile menu, email availability, and Escape handling.
- Initial consent, persistence, preference reopening, acceptance, revocation, and absence of Pusher requests before consent.
- Resume, privacy, imprint, PDF availability, unknown-project 404, and home/archive widths of 320, 390, 768, 1024, and 1440px.
- No browser runtime or console errors.

Local verification covered the configuration-free fallback. Production uses the existing Pusher environment configuration; a separate two-browser test verified authorization, matching live counts, join/leave updates, consent revocation, socket closure, and navigation spacing with the counter visible. No appointment or email was submitted. See [the production release report](production-release.md) for final deployment and CV verification.

## Run locally

From this repository and feature branch:

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/en`. A development server for this exact workspace was already running on port 3000 during discovery. The production verification server uses port 3100.

To repeat browser verification, install Playwright locally or in a separate tools directory and install Chromium. The task used a separate temporary tools directory to avoid changing the existing dependency edits:

```powershell
$browserTools = Join-Path $env:TEMP 'my-portfolio-browser-tools'
npm install --prefix $browserTools playwright --no-audit --no-fund
& "$browserTools/node_modules/.bin/playwright.cmd" install chromium
npm run build
npm run start -- --port 3100
# In another terminal:
$env:PLAYWRIGHT_MODULE = Join-Path $env:TEMP 'my-portfolio-browser-tools/node_modules/playwright'
node scripts/verify-portfolio.mjs
```

`BASE_URL` can override the test URL. The completed redesign and new CV were deployed directly to Vercel production at the user's request. Source remains on `feature/green-project-showcase`; no Git push or merge was performed.
