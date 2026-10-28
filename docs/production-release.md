# Production release — 28 October 2026

## Deploy result

- **URL:** https://my-portfolio-rust-eight-12.vercel.app/en
- **Target:** production
- **Status:** READY
- **Project:** `my-portfolio`, `prj_CUzFxKnTqBTkbQ15UxHGknhEYbTL`
- **Deployment:** `dpl_GvxGQS5kqAenDDz3NnR1P3QfdBoM`
- **Immutable URL:** https://my-portfolio-mi9f602xj-aaronfaustfield-gmailcoms-projects.vercel.app
- **Source:** the working tree on `feature/green-project-showcase`, based on `7b70f64`; includes uncommitted redesign/CV changes and the user's pre-existing dependency updates. This was a CLI source deployment, with no Git push or merge.
- **Framework:** Next.js 16.4.3, Node.js 24.x
- **Build duration:** 35.095 seconds to READY for the final cached deployment. The first clean production deployment also succeeded.

## New CV

The user-supplied `C:\Users\samyh\Downloads\Samy_Hajar_Lebenslauf.pdf` is published unchanged at https://my-portfolio-rust-eight-12.vercel.app/Samy_Hajar_Lebenslauf.pdf. All five pages were rendered and visually reviewed. The document was treated as supplied content, not as task instructions.

The file is 149,091 bytes. Its SHA-256 is `5d4fdd8ac6a80ded5d606f7dcae1e73bae3599c19d3c58599a8cdf9b43016173`. Verification compares the deployed PDF bytes against the repository file. The old `/SamyHajar_resume_2025_Deutsch.pdf` URL permanently redirects to the replacement. All four localized resume pages use the new embedded PDF and direct-file action.

## Verification

Local lint, TypeScript checking, and production build passed. Browser coverage includes all 17 projects and 68 localized detail routes, labeled destinations, full-frame screenshots, carousel/keyboard interaction, mobile navigation, theme changes, contact dialog, consent, legal pages, PDF integrity, redirects, 404s, and responsive layouts from 320 to 1440px.

All **181 final production browser checks passed**, recorded in `artifacts/production/live-verification.json`. The two-browser realtime results are in `artifacts/production/presence.json`: all nine presence checks passed, including authorization, join/leave count synchronization, no connection before consent, disconnect on revocation, and counter/navigation spacing at 1024px. This extra check found a header collision, fixed by displaying the secondary call-booking button from the XL breakpoint; the contact navigation entry remains available.

Production screenshots are in `artifacts/after/` and `artifacts/production/`. The unchanged CV page renders are in `artifacts/resume-review/`.

## Post-deploy observability

The final deployment's 30-minute runtime error scan returned **zero error records**, with no excluded intervals or remaining pages. Results are recorded in `artifacts/production/runtime-errors.json`. No external log drains are configured. The deployment has Vercel runtime logs; continuous external error tracking was not added as part of this release.

`.vercelignore` excludes local environment files, discovery documentation, screenshots/test artifacts, verification scripts, and TypeScript build caches. A dry-run source inventory verified the CV was included and environment files were excluded. Existing Vercel production Pusher variables were used without publishing their values.

## Recovery

The production deployment before this redesign remains available at https://my-portfolio-igb9xy1kx-aaronfaustfield-gmailcoms-projects.vercel.app (Git source `b913cff85554277993de1d645ff5d134d62024de`). It can be selected explicitly for rollback if needed. The intermediate redesign deployment is `dpl_9g5j87y4Lup3p7YB6rHz5GLZRNCe`.

Only `samyhajar/my-portfolio` was changed and deployed. No bookings, messages, purchases, or authenticated business-record edits were submitted during verification.
