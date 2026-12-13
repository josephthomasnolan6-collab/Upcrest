# Release candidate QA

Base: 8bb0a10. Static review of 13 HTML pages: 206 links to known pages or anchors checked; no missing anchors found. External links and asset paths not covered. Main JavaScript parsed successfully. Homepage CSP retains form-action 'none'. Fixed repeat demo selection and fictional example wizard restart. Browser interaction, responsive rendering, accessibility and full regression testing remain pending. No production deployment or live submission authorised.

## Preview validation attempt
Local Chromium and Playwright are available, but direct repository checkout failed because github.com could not be resolved in the testing environment. No browser tests ran. The available GitHub connector does not expose Pages configuration operations; isolated hosted preview has not been established. Production configuration remains unchanged. Release remains blocked on browser verification.
## Multi-page review after 7d4220c

Chromium on the local /Upcrest/ mount passed docs/redesign/navigation.py at 375 and 1440 widths. Covered page loading and overflow, mobile menu and Escape, gallery, demo actions, legacy routes, preselection, wizard validation, history and draft preview. docs/redesign/links.py resolved 60 destinations including fragments and queries. No real device or delivery test. Submission is disabled. Prior environment and single-page QA notes above are historical.

## Release candidate 8d3c24c · 2026-12-13

GitHub Pages serves main at / from a833cfa. No release or live delivery approved. Visual direction approved. Reused the 7f19591 navigation, trade lifecycle and motion checks.

- docs/redesign/mobile.py passed in touch-emulated Chromium and WebKit. At 390 px exercised menu, demo recovery, brief handoff, preview, reset, Back and invalid Forward. At 320, 430 and 768 checked document width for brief, services, gallery, dashboard and barber pages. Physical iOS and Android remain unverified.
- node _release/delivery.test.mjs passed with synthetic responses only. No provider, inbox or live form connected. The adapter is outside the runtime. Never store a recipient, private token or real brief in the repository.
- Disposable local clone merged 8d3c24c into a833cfa with a merge commit and reverted it. Both trees matched the expected snapshots. No Pages build was triggered.

### After explicit release approval only

1. Fetch origin. Record current main SHA, release SHA and Pages source. If main has changed since rehearsal, reconcile and repeat the dry run. Verify the approved revision and separate authorisation for any collection. Do not describe a review-only deployment as accepting work.
2. Merge the reviewed PR using a merge commit, retaining main as first parent. Record merge SHA. Keep the existing Pages configuration. Monitor the Pages build for that SHA. Check /Upcrest/, assets, service and demo deep links, mobile navigation, and the agreed brief mode over HTTPS.
3. For broken routes, unexpected collection or failed critical paths, stop intake at the processor if enabled. From updated main create a rollback branch. Run git revert -m 1 MERGE_SHA and review the diff before merging the rollback PR. Preserve later changes and resolve conflicts first. Never force-push. Check the Pages build, fresh browser assets, old homepage and original demo routes. Reverting code does not disable a hosted endpoint or erase submissions.
