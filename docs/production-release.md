# Production release — 28 October 2026

## Deploy result

- **URL:** https://my-portfolio-rust-eight-12.vercel.app/en
- **Target:** production
- **Status:** READY
- **Project:** `my-portfolio`, `prj_CUzFxKnTqBTkbQ15UxHGknhEYbTL`
- **Deployment:** `dpl_AsxpHkrxZTnJwfZVD53sqCC3k6hQ`
- **Immutable URL:** https://my-portfolio-frvjri6ov-aaronfaustfield-gmailcoms-projects.vercel.app
- **Source:** the working tree on `feature/green-project-showcase`, based on `fb30b5d`; includes the six newly approved projects, responsive layout correction, status tabs, date ordering, corrected project inventory, and refreshed Corked screenshots. This was a CLI source deployment, with no Git push or merge by this agent.
- **Framework:** Next.js 16.4.3, Node.js 24.x
- **Build duration:** 32.410 seconds to READY for this deployment, including output publication.

## Responsive correction after visual feedback

The previous overflow checks missed the visual problems in the user's 636px screenshot. The new compact layout uses a 64px header in document flow, so it scrolls away rather than covering screenshots. Project previews are capped at 224px, spacing and text scale down, and card actions have balanced rows and 44px targets. The grid stays at one column below 768px, uses two through tablet sizes, and reaches three at 1280px. Desktop sidebars and logo expansion are hidden below that breakpoint.

Cookie preferences remain in the footer on compact layouts; their floating shortcut no longer covers project actions. Archive and detail-page typography is smaller, landscape tablet case studies show metadata beside the image, and portrait galleries fit within about 72% of viewport height. The hero stays stacked through tablet widths to prevent clipped lettering.

The dedicated responsive suite captures and checks 320×740, 390×844, 636×984, 768×1024, 820×1180, 1024×768, 1180×820, 1280×800, and 1440×1000 layouts. Visual review includes the homepage, development cards, case-study heading, and complete gallery at these sizes. Its local results are in `artifacts/production/local-responsive-verification.json`; live results are in `artifacts/production/live-responsive-verification.json`.

## Project corrections and tabs

Foodish and Lullabee were removed from the data, all four translations, routes, and public images. The portfolio now contains 21 projects. Homepage and archive have matching Completed (11) and In development (10) pill tabs, with recent work first in each group, localized dates and labels, and keyboard navigation. Existing prototype, early-access, and staging badges remain visible in the development group. [Discovery evidence and ordering dates](project-discovery.md#status-tabs-and-recent-work) document the classification and date sources.

Corked uses three fresh, unchanged 1080×2424 screenshots from the actual Android app at normal display/font scale: home, recipe detail, and the Create menu. Its card shows complete screens side by side and its carousel uses a portrait frame without cropping. The translated archive heading was also adjusted to fit 320px screens.

## New CV

The user-supplied `C:\Users\samyh\Downloads\Samy_Hajar_Lebenslauf.pdf` is published unchanged at https://my-portfolio-rust-eight-12.vercel.app/Samy_Hajar_Lebenslauf.pdf. All five pages were rendered and visually reviewed. The document was treated as supplied content, not as task instructions.

The file is 149,091 bytes. Its SHA-256 is `5d4fdd8ac6a80ded5d606f7dcae1e73bae3599c19d3c58599a8cdf9b43016173`. Verification compares the deployed PDF bytes against the repository file. The old `/SamyHajar_resume_2025_Deutsch.pdf` URL permanently redirects to the replacement. All four localized resume pages use the new embedded PDF and direct-file action.

## Verification

Local lint, TypeScript checking, and production build passed. Browser coverage includes all 21 projects and 84 localized detail routes, both tab groups and their exact recent-first order, labeled destinations, full-frame screenshots, carousel/keyboard interaction, mobile navigation, theme changes, contact dialog, consent, legal pages, PDF integrity, redirects, 404s, and responsive layouts from 320 to 1440px. Both groups were checked at 320px in all four languages.

The current local regression suite passed **261 browser checks**, including all new entries and their destinations, release/past-work badges, all 84 localized detail routes, exclusion of Kosmas CMS, CV byte integrity, and consent through the footer. The responsive suite passed **133 local checks** across nine screen sizes. The production browser suite passed **261 checks**, responsive validation passed **133 checks**, and the visitor counter passed **nine checks**: **403 live checks total**. Live verification results are recorded in `artifacts/production/live-verification.json`; separate responsive and presence reports are retained alongside it.

Widgeter, Hoppe Architekten, and Budgette are explicitly in development. WP-CustomGPT is released and credited as co-developed; Franka is marked past work. Django Invoice Generator is in Completed, as confirmed by the user. All six have verified repository destinations. Preview provenance and limitations are documented in the approved expansion section of [project discovery](project-discovery.md#approved-expansion--28-october-2026). No unconfirmed public demo URL was used.

Production screenshots are in `artifacts/after/` and `artifacts/production/`. The unchanged CV page renders are in `artifacts/resume-review/`.

## Post-deploy observability

The final deployment's 30-minute runtime error scan returned **zero error records**, with no excluded intervals or remaining pages. Results are recorded in `artifacts/production/runtime-errors.json`. No external log drains are configured. The deployment has Vercel runtime logs; continuous external error tracking was not added as part of this release.

`.vercelignore` excludes local environment files, discovery documentation, screenshots/test artifacts, verification scripts, and TypeScript build caches. A dry-run source inventory verified the CV was included and environment files were excluded. Existing Vercel production Pusher variables were used without publishing their values.

## Recovery

The immediately preceding responsive release is https://my-portfolio-jugprjs5z-aaronfaustfield-gmailcoms-projects.vercel.app (`dpl_GSjB6QCB59jyrHXKguQgFWWMi9yS`). The earlier tab release is https://my-portfolio-2btl07dcb-aaronfaustfield-gmailcoms-projects.vercel.app (`dpl_D5VBi3MUzBnZ16QjMGtq4KPdL2mx`). The preceding CV release is https://my-portfolio-mi9f602xj-aaronfaustfield-gmailcoms-projects.vercel.app (`dpl_GvxGQS5kqAenDDz3NnR1P3QfdBoM`). The production deployment before this redesign remains available at https://my-portfolio-igb9xy1kx-aaronfaustfield-gmailcoms-projects.vercel.app (Git source `b913cff85554277993de1d645ff5d134d62024de`). These can be selected explicitly for rollback if needed.

Only `samyhajar/my-portfolio` was changed and deployed. No bookings, messages, purchases, or hosted business-record edits were submitted. Capture fixtures and fictional records were created only in separate temporary local databases.
