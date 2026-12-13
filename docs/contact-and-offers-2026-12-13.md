# Contact tracking and clearer offers

13 December 2026. Implemented locally on main for review. Nothing pushed or published. No GA4 report settings changed and no enquiry sent. The requested engineer-profile section was omitted.

## What changed

- The homepage shows the three starting projects immediately after the sculpture hero, before the release demonstration. Each explains the problem it fits, price, delivery time, work included and next step. Existing prices and scope are unchanged.
- Each offer links to relevant work: the AWS review preview, Lambda rollback example or Terraform change example. The Services page places these beside the enquiry links.
- The enquiry form shows a matching example when a service is selected. Examples open in a new tab so visitors retain their message. The layout uses the existing background, type and copper details.
- Homepage, Services and DevOps pages provide an AWS migration enquiry route. `/contact?focus=aws-migration` selects `AWS application migration`, with prompts for the application, database, files, deadline and downtime limits. Scope, price and timing are agreed separately from the three fixed-price projects.
- The shared project allowlist accepts the new selection in both form validation and analytics. Existing bot verification, rate limiting, delivery and confirmation behavior are unchanged.
- Contact wording says “Request a free consultation” rather than implying the form books an appointment. New copy uses plain language and no em dashes.

## Measurement

| Event | What it means | What it does not establish |
| --- | --- | --- |
| `enquiry_link_click` | A visitor activates an internal link to the enquiry page or an embedded enquiry form. | A message was written or delivered. |
| `email_click` | A visitor activates the public sales email link. | An email was sent or received. |
| `phone_click` | A visitor activates the public telephone link. | A call connected. |
| `form_start` | A visitor begins interacting with the enquiry form. | A completed enquiry. |
| `generate_lead` | The enquiry API returns its successful delivery response. | The sender is a qualified buyer or a sale is agreed. |

The new contact listener covers ordinary navigation links, footer links, nested icons, keyboard activation and middle-button navigation. It captures the source page before a React navigation changes it. Existing `cta_click` and `service_click` events are retained for continuity. A tracked enquiry link can therefore produce both its legacy event and `enquiry_link_click`. Do not add those event totals together as separate contacts.

Only predefined placement labels and recognized service selections are supplied by this listener. Email addresses, telephone destinations, link text, form content and arbitrary query contents are not forwarded. The download-security email link is not classified as sales interest. Google events respect analytics consent. Staff opt-out, local development and preview exclusions remain in place, and earlier actions are not replayed after consent.

`event_source` identifies the placement. Examples include `homepage-migration`, `services-migration`, `devops-migration`, `enquiry-email`, `enquiry-recovery`, `footer-contact` and `navigation-contact`. `service_interest` includes the recognized destination service when present, including `AWS application migration`.

## Reporting after publication

The site changes are local. The new events cannot appear in the production property until this version is released and eligible visitors perform the actions. No historical data can be recovered by these changes.

When a release is authorized:

1. Verify each new event once in an excluded test visit. Preserve the existing production-host, `qa / verification` and staff exclusions. Do not send another enquiry without authorization; the current delivery flow is unchanged.
2. Add contact-interest reporting with event name, source page, `event_source`, `service_interest`, session source/medium and campaign. Use users or sessions alongside event counts so repeated clicks are visible.
3. For dates after release, use `enquiry_link_click` as the consistent enquiry-link step, followed by `form_start` and `generate_lead`. Also retain an open form journey for people who arrive directly at the form. A funnel requiring a link click would miss them.
4. Retain the old journey for historical comparison. Its `service_click` step omitted enquiry buttons recorded as `cta_click`. Do not describe a change in event coverage as a conversion improvement.
5. Keep email and telephone interest separate from the form funnel. Do not mark contact clicks as confirmed enquiries or add them to `generate_lead` totals.
6. Qualify received messages separately using the inbox and actual conversations. Record source only when known, requested work, fit, discussion, quotation and outcome. Exclude tests and supplier pitches. Never infer email delivery from an email click.
7. Compare complete periods after the release, retaining the actual counts. With the current small audience, a few visits cannot establish an uplift or prove which layout caused an enquiry.

## Verification

- All 55 tests passed, including six new contact-tracking tests and the migration project validation case.
- Application and API TypeScript checks, focused ESLint, production build and SEO checks passed.
- Browser review covered the desktop offer comparison, mobile offer layout, Services migration section, migration preselection and all three offer examples in the enquiry form. Selecting another project preserved the typed message. Opening the review preview retained the form in its original tab.
- The observed phone layout was 375 CSS pixels wide, with no horizontal page overflow. Desktop review was 1282 CSS pixels wide. Browser emulation is not a physical-device performance test.
- Direct loading of Home, Services, DevOps and the migration enquiry page showed no console errors after correcting the local preview routing. Vite preview had served homepage HTML for extensionless nested paths. A temporary local static server now resolves each built page as Vercel's existing rewrites do. No production routing change was needed.
- Homepage and Contact retain one H1 and their canonical production URLs. The build checks all prerendered pages, metadata, structured data and internal links.
- No new dependencies, images or animations. The main JavaScript chunk grew by approximately 0.6 KB compressed versus the previous local build. This is a bundle comparison, not a claim about live Core Web Vitals.
- No live submission, external message, deployment or saved analytics-report change was made.

## Local review

- Homepage offers: http://127.0.0.1:8093/#starting-projects
- Services migration section: http://127.0.0.1:8093/services#aws-migration
- Migration enquiry: http://127.0.0.1:8093/contact?focus=aws-migration
- AWS enquiry example: http://127.0.0.1:8093/contact?focus=aws-review

The temporary preview serves built pages only. It does not run the email API. Use it to review the layout and navigation, not to send an enquiry. To restart this review server after rebuilding, run `python3 tmp/preview-contact-batch.py` from the repository.
