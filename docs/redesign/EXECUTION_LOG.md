# Upcrest redesign execution log

## 2026-12-13 · Audit

Cloned josephthomasnolan6-collab/Upcrest. No AGENTS.md, build system, separate brand library or workflows were present. Main at a833cfa served an inline HTML, JS and SVG portfolio from the GitHub Pages root at /Upcrest/. README described Irish web design. History included early quote work in 25ca8d5. The current mail link was unsuitable for authorised intake. No database or form endpoint was available. The only other branch at audit was prototype/trade-enquiries at 9147886. No commercial files or branches were changed.

## Implementation

- Created redesign/on-demand-services from a833cfa. Replaced the portfolio landing page with an international service overview, eight disclosures, quote preparation, process and FAQs. Preserved historical source in Git.
- Extracted Westline Electrical (job checklist), Harlow Barber Club (service-specific availability and confirmation preview) and Alder & Fern (garden recommendations) into concepts.html. Kept the custom illustrations. Linked back to the redesigned portfolio.
- Adapted the trade prototype as enquiries.html, retaining its CSP-protected script, fictional intake, filters, status, reminders, session storage and reset. Added site navigation, metadata, crest and a named follow-up region.
- Added an in-memory order ledger with unique IDs, replay protection, reconciliation and recovery. Added spreadsheet cleanup with review exceptions and a before/after booking journey. These simulations do not demonstrate live connections or persistent external databases.
- GitHub Pages can serve all assets directly. Relative URLs preserve the project path. Sitemap covers the homepage. No analytics, real form submission, mail delivery, live credentials or payment processing. The draft form has no named submission fields, validates locally and blocks POST and network connections through CSP.

## Verification

Run from the root with a local HTTP server and Playwright for Python. Set BASE to the full root URL including trailing slash and CHROMIUM to the browser binary. Default test mount is http://localhost:3000/Upcrest/.

- python docs/redesign/qa.py passed Chromium widths 375, 390, 430, 768, 1024, 1440 and 1920. Checks include horizontal overflow, failed responses and console errors, skip link, mobile focus and Escape, navigation, disclosures, service selection, invalid and valid draft previews, reset, ledger recovery, spreadsheet result, comparison and concept interactions.
- python docs/redesign/links.py resolved 17 distinct destinations including fragments. Duplicate links were checked by destination.
- python docs/redesign/trades.py passed 320, 390, 768 and 1280. Adapted from 9147886 for HTTP, scoped field selectors and local favicon. Covers validation, inert text rendering, job state transitions, reminders, reload and reset.
- axe-core 4.10.3 returned zero violations on the default homepage, dashboard and three concept views after correcting a nested landmark. This is a sampled automated check. No real device, screen reader, Safari, Firefox or production integration testing.
- Reviewed desktop and mobile captures. Replaced missing diagonal glyphs, adjusted menu focus and shortened demo banners.

## Checkpoint

Owner review on redesign/on-demand-services. Resume with ROADMAP.md before any live collection or deployment. Recheck upstream main and prototype changes first. No commercial outreach or production changes authorised.
