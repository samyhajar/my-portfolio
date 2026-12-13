# Expanded project discovery

Current inventory: **21 projects**. Earlier sections retain the evidence from the initial 15-project release; the approved expansion and final statuses are documented at the end.

28 October 2026. Discovery expanded the portfolio from six to 17 candidates. After the user's corrections, the portfolio contains **15 projects**: Foodish is retired and Lullabee is excluded. Both entries, translations, routes, and public images were removed. Only `samyhajar/my-portfolio` source was edited.

## Evidence and selection

Discovery inventoried 17 local project directories, retrieved 100 GitHub repository metadata records, and inspected 18 Vercel project records. Candidate entries were then checked against implementation files, documentation, and available interfaces. Repository existence alone was not used as evidence for an invented product or impact claim.

| Added project | Source evidence | Preview evidence | Presentation |
| --- | --- | --- | --- |
| arbeit plus CRM | Local `crm-werkzeugkiste` README, CRM routes, acceptance report | Existing `output/staging-acceptance-734b30e/personen.png`; synthetic screenshot records | Custom CRM, organization/person/event management, communications and invoices |
| UpPilot | Local `uppilot` source, monthly-close routes, billing verification | [Public pilot](https://uppilot.vercel.app/) returned 200; fresh homepage capture | Early access; subscription work described as test mode |
| Besho Tattoo | Local `besho-tattoo` booking and dashboard source | [Public website](https://besho-tattoo.vercel.app/) and portfolio returned 200; fresh captures | Artist portfolio, appointments and studio administration |
| Lenus Pharma Event Quiz | Local `lenus-pharma` quiz container, quiz logic, README | [Event preview](https://lenus-farma-quiz.vercel.app/) returned 200; welcome-screen capture | Touchscreen registration/quiz/results and marketing integration; no entry submitted |
| MIA Animal Encounters | Local `mia-cms` source, README and validation report | [Demo website](https://mia-cms.vercel.app/) and animal catalogue returned 200 | Prototype; its labelled demonstration content remains visible |
| Payload AI Service Platform | Local `payload-ai-assistant-web` source and README | [Staging site](https://payload-ai-assistant-staging.vercel.app/) and reports page returned 200 | Staging; gateway, workspace/API-key administration, usage credits and test-mode billing |
| BigBoss | Local `bigboss` README, project overview, login page, platform routes and Payload config | Existing local production build served at a temporary port; actual login page captured | Prototype; client/project/configuration workflows, without a claim of automatic production provisioning |
| Thoughts | Local `thoughts` source: journal service, AES-GCM utilities, auth and calendar routes | Actual sign-in page rendered locally with non-authenticating preview configuration | Prototype; no claim of a verified live authenticated journaling service |
| Homelab AI Workspace | Local `homelab-infra` source, Svelte service registry, settings UI and Compose structure | Actual SvelteKit status interface run from an isolated temporary source copy | In development, as confirmed by the user; unknown backend statuses remain visible, without implying all services were online |

The original six entries remain: OSFS Formation Portal, Ortho Dr. Schuh Patient App, Die digitale Werkzeugkiste, Corked, liemarie, and Payload AI Assistant. Corked remains in development. Liemarie retains the user-confirmed deployment and actual Next.js/Supabase stack.

The embedded Payload assistant and its integration lab were kept together. The hosted service platform is separate because it implements workspace administration, gateway accounting, and billing rather than the embedded CRM chat itself.

## Candidates not added

- `test-ai` has a default starter README and insufficient product evidence.
- Empty, lesson, fork, and generic repository names were not turned into invented products.
- The medical multisite URL returned 404 and its root package was insufficient to establish a meaningful current preview.
- The Foodish marketing URL returned `DEPLOYMENT_NOT_FOUND`; only the implemented administration application was added.
- A guessed UpPilot product subpage returned 404 and was not linked or used as a preview. The verified homepage is linked instead.
- The removed AI Recipe Generator and Mining Operations Dashboard entries remain absent.
- Foodish is no longer active, as confirmed by the user, and was removed.
- Lullabee must not appear in this portfolio, as instructed by the user, and was removed.

## Capture and validation notes

New assets are in `public/projects/`; intermediate captures are in `artifacts/discovery/`. Images are direct interface captures or unchanged acceptance screenshots. No generated project mockups were introduced. BigBoss and Thoughts show real sign-in captures rather than an invented authenticated dashboard.

Local preview processes were stopped after capture. A temporary source/dependency workspace was moved to `C:\Users\samyh\AppData\Local\Temp\my-portfolio-discovery-20261028`; it is outside the portfolio build and is not committed. No accounts, purchases, bookings, emails, or authenticated business-record changes were submitted. Other repositories' source files were not edited.

The new content is localized in all four message files, and status labels distinguish prototypes, early access, staging, and active development. The browser suite checks the exact 15-project inventory and all 60 localized case-study routes, together with images and preserved user flows. It also checks that Foodish and Lullabee return 404 in all four languages. Current results are in `artifacts/after/verification.json`.

## Full-card previews and project destinations

The case-study gallery now fills its frame with no inset padding, matching the user's Liemarie screenshot correction. Listing previews also fill their image regions. Both use top-aligned cover sizing, so wide/tall captures can crop to the available frame.

Every listing card and case-study heading has a labelled destination. There are 10 website links, four clearly marked private-repository links (Corked, the embedded Payload assistant, BigBoss, Thoughts), and a demo-request email action for the undeployed Homelab project. No public Homelab URL was invented. The user supplied Ortho's patient-app URL; read-only checks confirmed 200 responses for that login page, OSFS, and the CRM admin destination. External source links were verified through the connected GitHub account and are not described as publicly accessible.

The browser suite checks all 15 exact link destinations and the gallery image/frame dimensions. `artifacts/after/liemarie-full-card.png` records the corrected detail preview.

## Corked capture correction

The compact Android acceptance images used 320×568 logical pixels and enlarged test text. Those have been replaced with fresh, unchanged 1080×2424 captures from the running Android app, at physical density 420 and font scale 1.0. The selected screens show the home view, a recipe detail, and the Create menu. No account, collection record, recipe, purchase, or AI request was created for the captures. No source files in Corked were changed.

The card shows three complete screens in a proportionally sized image region. The case-study carousel uses a portrait frame and `object-contain`, so the app header and bottom navigation remain visible. Desktop website screenshots retain their full-frame cover layout. Source dimensions, displayed proportions, carousel advancement, and mobile layout are checked by the browser suite. Screenshot review files are in `artifacts/corked-refresh/`; final browser captures are in `artifacts/after/corked-*.png`.

## Status tabs and recent work

Both the homepage and archive now use a two-option pill tab control: Completed (8) and In development (7). Released work without a development status appears in Completed. Entries explicitly marked prototype, early access, staging, or in development appear in the second group, retaining their individual status badges. The control uses the existing Radix Tabs dependency, including keyboard navigation and linked accessible tab panels. No dependencies were added.

Each group is sorted by `lastWorkedOn`, descending, with the existing project year as a fallback when no precise work date is known. Dates were read from the latest source commits in the matching local repositories; they are recorded work dates, not claimed completion dates. No precise date was invented for Ortho or Homelab. Cards display localized month/year dates where available.

| Project | Recorded work date |
| --- | --- |
| Corked | 2026-10-27 |
| arbeit plus CRM | 2026-10-20 |
| UpPilot | 2026-10-19 |
| Payload AI Service Platform | 2026-09-30 |
| Payload AI Assistant | 2026-09-29 |
| MIA | 2026-09-20 |
| Werkzeugkiste | 2026-09-15 |
| BigBoss | 2026-08-07 |
| OSFS | 2026-07-18 |
| liemarie | 2026-07-02 |
| Lenus Pharma | 2026-07-01 |
| Besho Tattoo | 2026-03-22 |
| Thoughts | 2025-06-13 |

The browser suite verifies exact group membership, recent-first order, tab counts, keyboard switching, localized links, and 320px layouts in all four languages. Desktop and mobile tab screenshots are in `artifacts/after/project-tabs-*.png` and `artifacts/after/mobile-project-tabs-development.png`.

## Phone and tablet layout correction

The user's 636px screenshot exposed a visual problem that the earlier overflow checks did not measure: the 80px floating header covered preview content, and uncapped portrait previews made a single card too tall. The compact layout was rebuilt rather than treating a passing overflow assertion as sufficient visual evidence.

- Below 1280px, navigation is a 64px bar in normal document flow, with 44px controls. It scrolls away from project content. Logo hover expansion and floating sidebars are reserved for desktop.
- Cards use one column below 768px, two columns from 768px, and three from 1280px. Preview height is capped at 224px below desktop, with complete app screens preserved through contain sizing. Card text, gaps, technology lists, and action rows are more compact.
- The floating cookie shortcut is hidden on compact layouts; the existing footer settings action remains available. The consent panel can scroll on short screens.
- Archive and case-study typography and spacing now scale down. Landscape tablet case studies use a balanced title/gallery split; portrait layouts stack. Portrait galleries fit within roughly 72% of screen height. Hero text uses the stacked tablet layout to avoid clipping the animated word.
- The dedicated `scripts/verify-responsive-layout.mjs` captures home, project list, case-study heading, and gallery at 320, 390, 636, 768, 820, 1024, 1180, 1280, and 1440px. It checks actual card heights, column counts, touch targets, unobscured content, complete screenshots, and gallery height. Screenshots and results are in `artifacts/responsive/`; these were visually reviewed alongside the geometry checks.

The broader browser suite retains coverage for the status tabs, dates, all locales/routes, contact dialog, theme, consent changes through the footer, and CV integrity. The presence test now exercises the compact tablet header and footer cookie-settings action.

## Approved expansion ? 28 October 2026

The user approved six further source-verified projects and explicitly excluded Kosmas CMS. The inventory is now 21: Completed (11) and In development (10). Each has descriptions in English, German, French, and Spanish, an interface preview, and a verified repository destination. Private repositories are labelled accordingly; no unconfirmed public demo URLs were invented.

| Project | Recorded source work date | Classification | Source |
| --- | --- | --- | --- |
| Widgeter | 2026-02-20 | In development, user confirmed | samyhajar/widgeter, private |
| Django Invoice Generator | 2026-02-11 | Completed, user confirmed | samyhajar/django-invoice-generator, public |
| Hoppe Architekten | 2025-08-18 | In development, user confirmed | samyhajar/hoppe-architekten, private |
| Budgette | 2025-08-01 | In development, user confirmed | samyhajar/budgette, private |
| WP-CustomGPT | 2024-03-12 | Released, co-developed | samyhajar/WP-CustomGPT, private |
| Franka Mavri?ek | 2023-12-15 | Past work | samyhajar/frankamavricek, private |

Released and past-work badges remain visible in the Completed tab. Latest source commit dates determine ordering, not claimed launch dates. The overall destination inventory is ten websites, nine private repositories, one public repository, and one Homelab demo-request action.

Captures were made from isolated temporary source copies under `%TEMP%/my-portfolio-approved-projects-20261028`. The original other-project checkouts were not changed. `artifacts/approved-projects/captures.json` records individual capture provenance. These are actual interfaces, without generated mockups or surrounding promotional backgrounds.

- Widgeter uses its original Flutter login and message-composer screens through a local-only entry point. No message was sent or hosted account connected. The native iOS WidgetKit extension was verified in source, not executed by the web capture.
- Django uses its actual invoice list with three fictional clients/invoices in a separate local SQLite database. Its PDF import was deferred only in the temporary capture copy because native Pango was unavailable; PDF generation is not claimed as tested.
- Budgette uses its actual dashboard with synthetic local account, category, salary, and fixed-cost fixtures. No real financial records or hosted database were accessed.
- Hoppe shows the actual early frontend with its empty local CMS response. No architecture projects, photos, or delivered-client results were invented.
- WP-CustomGPT shows its actual plugin settings in isolated WordPress/SQLite. Missing placeholder logo/avatar images were hidden for capture. The hosted dashboard was not simulated; no real license or external chat request was used.
- Franka shows its unchanged historical homepage and original photograph.

Kosmas CMS, Foodish, Lullabee, and fictional project entries remain excluded. Invoicer was not part of this approved expansion.
