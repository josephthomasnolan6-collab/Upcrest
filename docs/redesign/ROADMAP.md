# Owner review and launch

Review branch `redesign/on-demand-services` at /Upcrest/. Production stays on main. No deploy job was added.

## Before accepting enquiries

1. Review scope, working-day estimates, geographic coverage and follow-up commitments with an eligible supervising adult. Establish the contracting party, contact details, currencies, tax treatment and who may accept commitments.
2. Agree on a responsible inbox owner and a zero-cost intake route. GitHub Pages serves static files. An approved external form processor or separate endpoint must handle delivery. Check limits, data location, retention, access and deletion. Publish accurate privacy and contact information.
3. Only after explicit authorisation, add server validation, length limits, origin checks, rate limits and spam controls. Keep secrets server-side. Narrowly update the homepage CSP, field names and consent copy. Verify with synthetic submissions, timeouts, retries, rejection, duplicate clicks and actual receipt. Show success only after confirmed acceptance.
4. Test supported phones and browsers, keyboard and screen readers. Confirm the deployment URL and sitemap. If using a custom domain update the sitemap. A robots file under /Upcrest/ cannot control the host root.
5. Obtain separate release approval. Compare with current main and reconcile changes without overwriting parallel work. Review the diff before merging. Check Pages after release and revert the release commit if needed.

## Pricing decision

Use individual written quotes. For illustration only, at €50 per working hour before expenses, the proposed €49 repair allows under one hour, €99 improvement under two, €149 booking under three, €199 automation under four, €299 API under six and €399 website under eight. These are capacity checks, not a rate recommendation. Diagnosis, access delays, revisions, testing, handover and support can exhaust those allowances. Estimate each stage including integration failure cases, licences and a contingency. Quote spreadsheet and bespoke work after inspecting representative synthetic inputs. Revisit fixed packages when measured delivery time supports defined exclusions.

## Delivery investigation · 2026-12-13

For a low-volume validation pilot, prefer a supervised Formspree endpoint behind the existing custom form. Its [plan information](https://formspree.io/plans) lists 50 submissions per account per month, two linked emails and 30 days of dashboard visibility on Free. This visibility window is not a deletion policy. The free tier is described for testing and development. Confirm eligibility for the intended use before connecting a public form. [Terms](https://formspree.io/legal/terms-of-service) require parent or guardian permission for under-18 use. No account or endpoint created.

A hosted Google Form with response storage is a fallback if leaving the branded experience is acceptable. A mail link depends on a configured mail client and gives the site no receipt. GitHub Pages cannot send email server-side. Do not place a private token in browser code or expose briefs through issues or repository files.

An adult supervisor should own or administer the account, secure and verify a designated inbox, approve processor terms and privacy disclosures, and agree on deletion and quota checks. No GitHub OAuth access needed. Keep production blocked pending permission. After approval, use a dedicated test endpoint and synthetic data first. Allow only the specific endpoint in CSP. Add field names, spam filtering and server validation. Test timeout, 429, 4xx, 5xx, retries and duplicate clicks. Preserve the draft on errors. Verify a dashboard record and inbox receipt independently. Route notifications through spam checks, reconcile with dashboard daily and pause intake before quota exhaustion. Never promise inbox delivery from an HTTP success. Release requires separate approval.

Multi-page navigation supersedes the single-page layout. Use navigation.py and links.py for this revision, not the historical single-page qa.py. Next verify actual iOS Safari and Android Chrome history and drawer focus before release review. Live submission remains blocked.

### Enquiry activation gate · 8d3c24c

The adapter in _release/delivery.mjs is intentionally unimported. Confirm an approved adult-managed contact, verified inbox, free-tier eligibility, processor terms and privacy notice first. After separate test permission, provision a test form with the recipient configured only at the provider. Require provider-side validation, limits and spam controls. Verify the actual response contract against the adapter before use.

In an isolated test build, allow only the approved HTTPS form path in brief.html connect-src. Keep form-action blocked. Pass the fixed public ID to createDelivery once. Confirm field order against the eight controls. Bind only to an explicit send action after validation and review. Disable while pending. Accepted means provider acceptance only. Preserve drafts on rejected, limited or unconfirmed outcomes and avoid automatic retries. Check synthetic delivery in dashboard and inbox, including quota, timeout and spam handling. Remove example controls and revise privacy and review copy only for a separately approved live release. See RELEASE_QA.md for rollback.

## Next checkpoint · ad1ec1b

The owner supplied an approved test destination. A provider response is verified. Await confirmation of the exact test in the intended mailbox without requesting the email address. Keep the public CSP closed and never promote the fictional-only harness to production. Use a separate reviewed live binding after explicit approval and privacy, server validation, spam controls and account ownership checks. See RELEASE_QA.md. Keep the original customer currency in every proposal. No listing-specific drafts until dated source records are available.

## Dashboard storage confirmed
Supersedes the inbox verification gate. Use Formspree directly. Resolve host eligibility and controller sign-off per _release/LAUNCH.md. Deployment and public enquiry activation require separate approval.
