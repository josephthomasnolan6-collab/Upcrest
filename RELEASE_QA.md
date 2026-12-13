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

## 2026-12-13 · ad1ec1b · Owner test build

Current instructions supersede the disconnected-adapter notes. Public review stays disabled for delivery. Only the temporary server bound to 127.0.0.1 changes brief.html to allow the exact HTTPS Formspree endpoint for fetch. Native form submissions remain blocked. There is no public query flag. The fixed fixture, trap field, one-attempt lock, validation, exact destination and no redirects constrain the test. The provider ID is not a secret. The recipient stays at Formspree.

- One owner-authorised fictional POST returned HTTP 200 and JSON acceptance via WebKit. Inbox receipt for UPCREST-QA-7f19591 remains unverified. An earlier provider email is insufficient. Do not retry automatically.
- Default python _release/check.py uses intercepted requests only. Passed simulated acceptance, duplicate click, trap, 400, 429, 503 and network interruption. Node adapter tests passed. Only with renewed test authorisation use the explicit --provider flag, which sends a real test. Never include that option in CI.
- Run sh docs/redesign/verify.sh with Python Playwright, Chromium and Node on a local /Upcrest/ mount. Set AXE_JS to a local axe-core script for accessibility scans. ENGINE=webkit python docs/redesign/mobile.py checks touch behaviour separately. Component suites run individually. No test assets or business files should be added to public pages.
- Chromium checked 21 content views plus legacy routing, 60 distinct destinations, 375 and 1440 widths, keyboard, reduced motion and review isolation. axe-core 4.10.3 reported zero violations on 21 initial views after fixes. WebKit touch emulation passed at 390 with overflow checks at 320, 430 and 768. Trade lifecycle passed 320, 390, 768 and 1280. No physical device or screen reader certification.
- Shared assets are local. Homepage and primary files occupy about 80 KiB on disk before compression. Social preview uses a separate 1200×630 screenshot. Absolute metadata targets the existing production Pages path. Social image availability on production depends on approval and deployment.
- Rehearsed the approved-release procedure only in a disposable local clone. Merge from a833cfa reproduced the candidate. Reverting the merge restored the exact production tree. Before launch recheck main, provider spam and rate controls, privacy/retention, hosting suitability, adult approval and the actual origin. Roll back using the merge procedure above.

## Delivery discrepancy · 87cc558

UPCREST-QA-7f19591 is missing from the owner’s dashboard and Gmail. Supersedes any earlier implication of delivery. The provider-mode log and code establish HTTP 200 and JSON ok=true at the configured URL, with no Playwright mock installed. The original response body, headers and provider record ID were not archived. The transport result does not prove storage or exclude an intermediary. Prior inbox notifications used name, email, business, plan and message. The missing fixture used description and an example URL. No causal link established.

A new four-field diagnostic passed locally with mocks only. Owner authorised one provider attempt only after verifying the endpoint in Upcrest Enquiries → Integration. Verification pending. Do not retry. Capture timestamp, reference, POST fields, response metadata, dashboard including Spam, and Gmail including spam separately. Check domain restrictions and notification settings without changing them. Public delivery stays off.

## Dashboard verified · supersedes earlier storage uncertainty

Owner confirmed UPCREST-QA-A25E32D36917 in Upcrest Enquiries. Notification delivery is not a launch dependency. See [_release/LAUNCH.md](_release/LAUNCH.md) for dashboard intake, privacy and approval gates, deployment and rollback. Offline release checks verified the four-field payload, trap, duplicate guard, success clearing, 400/429/503 handling, no external traffic, missing configuration rejection and staged markup with a reserved invalid origin. No additional provider requests or deployment.
