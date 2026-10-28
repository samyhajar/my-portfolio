# Expanded project discovery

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
