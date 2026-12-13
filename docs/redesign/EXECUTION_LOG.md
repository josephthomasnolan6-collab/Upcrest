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

## 2026-12-13 · Owner review from 7da8ec9

Captured full pages for a833cfa, 7da8ec9 and this revision at 1440 and 390. The original shows design examples earlier. The redesign explains scope better but has a longer mobile journey. Changed the preview calls to action to Start a brief and Try the demos. Added the undecided path, preselected service links from all seven demos, direct privacy anchor, fictional autofill, draft review focus, editing and reset. The final state explicitly stops before transmission.

Repeated qa.py at all seven widths, trades.py at four widths and links.py for 21 destinations. axe-core reported zero violations on five initial views. The owner tour exercised a new order, duplicate, recovery, cleanup, comparison, three concept outputs, trade intake and reminder, all three concept handoffs and the dashboard handoff, invalid draft, sample, edit and clear. Captured 23 states plus desktop and mobile comparison pages. No inbox or live provider tests. Preview files live separately from the branch in /workspace/shared/owner and the preview server mounts them at /owner/.

Judgement after fixes, out of ten, with no observed conversion data. Appearance 8, originality 7, trust 6, commercial credibility 6, mobile 8, navigation 8, clarity 8, conversion 4, technical quality 8, positioning 6. The absence of a delivery channel, verified trading identity and genuine case evidence constrains readiness. Do not invent proof.

## 2026-12-13 · Multi-page navigation
Fast-forwarded to 7d4220c. Reused the eight service pages, gallery, concept artwork and brief logic. Split all seven demos into individual URLs, added process, FAQ and brief pages, legacy redirects and a modal drawer. No commercial opportunity records or AGENTS.md present in this checkout. No production changes.
## Multi-page review after 7d4220c

Chromium on the local /Upcrest/ mount passed docs/redesign/navigation.py at 375 and 1440 widths. Covered page loading and overflow, mobile menu and Escape, gallery, demo actions, legacy routes, preselection, wizard validation, history and draft preview. docs/redesign/links.py resolved 60 destinations including fragments and queries. No real device or delivery test. Submission is disabled. Prior environment and single-page QA notes above are historical.

## 2026-12-13 · Interaction refinement from df91bd4
Reused service icons for demo links, clarified control hierarchy, increased phone targets and refined current-page states and transitions. Added field-specific feedback and progress announcements. Chromium navigation passed at 375 and 1440, trade lifecycle at 320, 390, 768 and 1280. Targeted hover, reduced motion, gallery handoff and validation checks passed after fixing simultaneous missing-field feedback. No live submission or production change.

## 2026-12-13 · Release preparation from 7f19591
8d3c24c corrected stale Back/Forward wizard steps after reset or edits. Touch-emulated WebKit and Chromium passed. Disconnected transport passed mocked checks. Local merge and revert reproduced both trees. See RELEASE_QA.md and ROADMAP.md for launch gates. No visual changes, live data, spend or deployment.

## 2026-12-13 · ad1ec1b from e531a72
One controlled synthetic Formspree acceptance, no public activation. Fixed heading order and keyboard skip resetting wizard progress. Added canonical and social metadata and a repeatable local verification command. See RELEASE_QA.md for test coverage and rollback. No AGENTS.md located. Existing Drive quote template reviewed. Editable business templates are private deliverables outside the public source tree. No verified listing records recovered, no customer contact and no spend.

## 13 December 2026 · Dashboard-first release candidate
Owner verified storage of UPCREST-QA-A25E32D36917. Built the isolated simulation and offline production packager from 905c58a. No changes to public site files. See _release/LAUNCH.md for remaining gates and RELEASE_QA.md for test results.
