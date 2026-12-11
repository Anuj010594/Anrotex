# Calculator links and enquiry reporting

Implemented on main on 11 December 2026. Website changes are local until publication. GA4 report changes are saved separately.

## Website links

Four places now link directly to `/blog/ecs-fargate-nat-gateway-vpc-endpoints#cost-calculator` with wording explaining the calculator:

| Page | Existing event | Placement |
| --- | --- | --- |
| Homepage | article_click | homepage-insight |
| AWS cost guide | article_click | aws-guide-fargate-network |
| Terraform AWS service | article_click | terraform-network-costs |
| AWS cost optimization service | article_click | aws-audit-network-calculator |

The first three retain their existing placement names. The AWS service link is new. Internal links have no campaign tags. Page URLs, canonical links, search descriptions and sitemap dates remain unchanged for these link edits. An existing em dash in the AWS service example was replaced with a comma.

## Calculator measurement

`calculator_use`, with `event_source=fargate-network-calculator`, is queued once per mounted calculator after the first valid change from the default example with analytics consent granted. Editing a number or choosing the public IPv4 option can qualify. Default rendering, equivalent numeric formatting, invalid inputs and the reset button do not independently count. Further changes during that calculator visit do not create more uses. Returning to the article can create another use; this is not a unique-person metric.

Uses before consent are not replayed. A fresh qualifying edit after consent can count. The implementation retains local/preview, persistent staff opt-out and consent-withdrawal protections. It does not send traffic, rates, results, AWS identifiers or form contents. No new dependency, endpoint, browser storage key, custom dimension or key event was added.

The existing calculator review link emits `service_click`, placement `fargate-calculator-review`, and opens `/contact?focus=aws-review`. The existing form emits `form_start` on first interaction and `generate_lead` only after the submission API confirms success. Both include `service_interest=AWS Infrastructure Review` when that service is selected. Calculator use is an interest signal, not an enquiry.

## Saved GA4 configuration

Property: Anrotex website, 558510601, account 411624868.

[Open the existing visits-to-enquiries exploration](https://analytics.google.com/analytics/web/?authuser=2#/analysis/a411624868p558510601/edit/npnXSh4ESj6phkdAmvrgLA).

Added the tenth tab, **Calculator to AWS enquiry**, alongside the existing nine tabs. This is a closed, user-based funnel, with indirectly followed steps and Session source as the default breakdown:

1. Calculator used: Event name exactly `calculator_use` AND Event placement exactly `fargate-network-calculator`.
2. AWS review clicked: `service_click`, Event placement exactly `fargate-calculator-review`.
3. Enquiry started: `form_start`, Service interest exactly `AWS Infrastructure Review`.
4. Enquiry received: `generate_lead`, Service interest exactly `AWS Infrastructure Review`.

Filters retain Session source not exactly `qa` and Hostname matching `^(www\.)?anrotex\.com$`. The date range is rolling Last 28 days, showing 13 November to 10 December at verification. Session campaign and Country remain available in the exploration variables.

Extended **Resource interest** in the same exploration:

- Event name matches `^(cta_click|calculator_use)$`.
- Event placement matches `^(aws-guide-worksheet(-measurement|-example)?|cicd-guide-(checklist|release-review|workflow)|fargate-network-calculator)$`.
- Existing source `qa` exclusion and production-hostname filter retained.
- Rows remain Event placement, Session source, Session campaign and Country. Values remain Event count and Active users.

Reloaded Analytics and verified both resource filters persisted. Reopened the saved funnel editor and verified all four steps and their exact event/parameter conditions. The reports currently have no matching calculator activity because this release has not been published. They do not backfill prior calculator use.

Interpretation: the funnel counts users following the sequence during the selected period, allowing intervening events and potentially multiple sessions. It is not a same-session conversion rate or proof that the calculator caused an enquiry. Changing to another service on the form excludes that enquiry from this AWS review funnel. Consent, blocking and identity continuity limit observation. Untagged staff visits without opt-out cannot be identified by the report. Confirm received enquiries and commercial relevance separately.

## Verification

- 49 Vitest tests passed, including first valid calculator use, deduplication, invalid/default input, consent, withdrawal, local/preview/staff exclusions, missing GA4 configuration, event sequence and privacy.
- Five independent Python cost tests passed. Calculation logic and pricing were not changed.
- App TypeScript, API TypeScript and focused ESLint passed.
- Production build and SEO checks passed for 30 prerendered routes, including direct calculator links and their target ID.
- Local browser: homepage and AWS service links reach the calculator; AWS review link opens the correct selected service. No enquiry submitted.
- Mobile: 390px and 360px viewports have no horizontal overflow; calculator controls and service links fit. Invalid input removes the estimate and valid input restores it.
- With 2,000 GB AWS traffic and 20 GB public IPv4 traffic, observed NAT US$163.90 and NAT plus endpoints US$152.30. Endpoints alone remain unavailable for that case.
- No analytics script loaded during the excluded local review. Collection behavior was verified with isolated tests, not a fabricated production lead.
- Calculator guide chunk is approximately 12.31 kB gzip. No new runtime dependency or visual asset is added.

Preview: http://127.0.0.1:8092/blog/ecs-fargate-nat-gateway-vpc-endpoints/?analytics=off#cost-calculator

After publication, verify actual calculator event collection and processed report population. Do not describe the saved report configuration as a live end-to-end enquiry test. No production deployment or branch-protection change was performed in this batch.
