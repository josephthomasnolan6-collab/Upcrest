# Release candidate QA

Base: 8bb0a10. Static review of 13 HTML pages: 206 links to known pages or anchors checked; no missing anchors found. External links and asset paths not covered. Main JavaScript parsed successfully. Homepage CSP retains form-action 'none'. Fixed repeat demo selection and fictional example wizard restart. Browser interaction, responsive rendering, accessibility and full regression testing remain pending. No production deployment or live submission authorised.

## Preview validation attempt
Local Chromium and Playwright are available, but direct repository checkout failed because github.com could not be resolved in the testing environment. No browser tests ran. The available GitHub connector does not expose Pages configuration operations; isolated hosted preview has not been established. Production configuration remains unchanged. Release remains blocked on browser verification.
## Multi-page review after 7d4220c

Chromium on the local /Upcrest/ mount passed docs/redesign/navigation.py at 375 and 1440 widths. Covered page loading and overflow, mobile menu and Escape, gallery, demo actions, legacy routes, preselection, wizard validation, history and draft preview. docs/redesign/links.py resolved 60 destinations including fragments and queries. No real device or delivery test. Submission is disabled. Prior environment and single-page QA notes above are historical.
