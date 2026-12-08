# Home Value LP — implementation handoff

## Requirement source and route
- Implementation baseline: [home-value.en.md](../../../../docs/requirements/home-value.en.md), copied from the client-specified planning file dated October 7, 2026.
- Visual specification: [Home Value DESIGN_SYSTEM.md](../../../../docs/design/home-value/DESIGN_SYSTEM.md).
- Route: **/home-value**. The source document suggests /declutter/ by default, but the current user explicitly requested applying it to /home-value, so that route is retained. Direct navigation and refresh generate a standalone Astro page.
- The repository contains /downsizing, not the source document's silver page. Its content and behavior are preserved. No silver-page files or old same-day-payment claims were imported.
- Home Value now has an independent page, configuration, form and stylesheet. It does not import the legacy company placeholders, consent copy, scripts or submit stub.

## Photo redesign (2026-12-08)
A static HTML delivery from the production company was moved into this Astro page. What changed:
- Look: yellow and near-black, Anton (headings) and Manrope (text), both self-hosted. Photos replace the SVG illustrations. See "2026-12-08 photo redesign" at the top of the design system.
- Hero: the lead paragraph, the note under the buttons and the "One item is enough." tag on the picture are gone; the phone button is now a text link ("or call ..."); the third point reads "Just curious? That's welcome."; a line with the Texas registration number and "Part of BuySell Technologies Co., Ltd. (Tokyo: 7685)" was added (the same line as the Gold LP).
- "Sound familiar?": photos instead of the numbers 01–03, and a call/request row under it.
- Section order: "How a home visit works" now comes before "Know the value. Then decide."; the FAQ moved under the latter. The "Know the value" lead was shortened.
- "Illustration." became "Photo for illustration only." (two captions and ten alt texts).
- The FAQ items open and close with a short animation (src/scripts/home-value.ts; off with reduced motion).
Waiting for the client's approval: the alt texts, the copy changes above and the caption wording.

## Implemented
Seven sections in the required order; brand identification; nine categories; ten FAQs; the appraisers block (two portraits, shared with /silver) in place of the example inquiries and the three cards (2026-11-24); a mobile-only follow-me bar (src/components/home-value/StickyBar.astro); the group note without a draft label.
Confirmed copy includes Dallas–Fort Worth and surrounding areas, free appraisal and travel, one-item visits, additional items during the visit, value-only inquiries and bank-transfer payment by the end of the next calendar day after the customer agrees to sell.
Primary phone actions are explicitly unavailable while the approved number is absent. All request actions lead to the same inline form.

The request form is the contact form shared by every LP (see [docs/forms/contact-form.md](../../../../docs/forms/contact-form.md)): first and last name, ZIP code and U.S. phone are required; email, a message and an SMS consent checkbox (off by default, not required) are optional. ZIP validation checks format only. The earlier preferred date/time and item-category fields were removed on October 20, 2026, when the form became common to all LPs; the copy that mentioned a preferred date was updated.
Validation errors, sending/duplicate prevention, explicit preview outcome, service-acknowledged receipt, failure and retry are implemented. No invented availability or banking fields. The SMS consent wording is provisional and must be replaced with approved copy.

## Editable files
- Page copy: index.ts in this directory.
- Company facts (brand, name, address, phone, hours, group name): src/content/company.ts, shared by every LP. Enter them there, not here.
- Integration and Home Value-specific values: config.ts in this directory, which builds on company.ts. Confirmed values are populated; unavailable values are null.
- Route: src/pages/home-value.astro (published on 2026-11-19; see README.md).
- Contact actions and the form panel: src/components/home-value/. The form itself is the shared src/components/ContactForm.astro.
- Validation and delivery boundary (shared): src/lib/contact-form.ts. Endpoint and form copy (shared): src/content/contact-form.ts.
- Browser behavior and local measurement: src/scripts/home-value.ts (the shared form logic is src/scripts/contact-form.ts).
- Design: src/styles/home-value.css.
- Photos: public/images/home-value/ (photo redesign, 2026-12-08). Seventeen are Adobe Stock watermarked previews whose licenses are not bought yet; the list, the stock IDs and the replacement steps are in public/images/home-value/README.md. They are captioned "Photo for illustration only."

## Operational versus unconfigured
| Boundary | Current status |
|---|---|
| Page and sample assets | Implemented; local preview available |
| Phone number and hours | The phone number is set in company.ts, so the call buttons are live (the "phone pending" text exists only while there is no number). Hours are recorded but not published (`showHours`); no open-now claims |
| Request validation | Runs locally; past dates use Central Time |
| Request delivery | Preview only; no receiving service connected |
| Jobber | Planned; no endpoint, credentials, field mapping or account configuration assumed |
| Analytics | Disabled by default; no advertising tracker installed |
| Group/company copy | The page says only that the group is publicly listed in Japan (confirmed). The purchase count (400,000) is **not shown** until its source and reporting period are confirmed: then set `group.approved` to true in config.ts and it appears. No draft notice is shown on the page |
| Legal links/local operator | Omitted until approved details and URLs are supplied. The local operator appears once company.ts has both the registered name and the address |
| Canonical/production metadata | The canonical and `og:url` come from the site's own address (Netlify's URL, or a custom domain; `src/lib/site-url.ts`), like every published LP. A local build has none and the page is noindex. There is no OG image yet (needs a 1200×630 picture) |

## Delivery adapter contract
Set the shared endpoint (contactFormConfig.endpoint in src/content/contact-form.ts) only after an approved receiving service and staff review workflow exist. The browser POSTs JSON with lp, firstName, lastName, zip, phone (digits only), email, message, smsConsent, smsConsentAt, smsConsentText, submittedAt and utm.
An HTTP 2xx response must contain JSON **{ "accepted": true }** before receipt is displayed or visit_request_submit emitted. Empty responses, malformed JSON, rejected requests and network errors show failure and retain entered values. Requests time out after 15 seconds.
This is an application adapter contract, not a claim about Jobber's API. Integrate a backend with server-side provider credentials and appropriate server validation when the provider interface is approved.
Without an endpoint, valid input shows a clear "Preview only" notice above the thank-you message: nothing was sent and no appointment was booked. No network send, persistent storage or personal-data logging occurs.
Live success still says the appointment is not confirmed. Do not connect a provider using browser-visible credentials.

## Measurement
measurementEnabled defaults to false. If approved, setting it true emits local buysell:measurement CustomEvents for phone_click, visit_request_open, visit_request_submit and visit_request_error.
Payload is allowlisted to event, lp, and a non-sensitive failure category. It contains no contact details, descriptions, dates, arbitrary query strings or UTM values. No Meta Pixel, GTM or external forwarding is installed for this page.
Phone events represent tap intent; accepted requests are not confirmed appointments.

## Checks performed
- Astro check: 43 files, zero errors/warnings/hints.
- Astro build: /home-value, /downsizing and the existing / redirect generated.
- npm test: the shared form's validation, normalization, consent data and delivery tests, plus dummy phone suppression.
- Browser: seven sections, all ten displayed sample assets loaded, no console errors, form navigation, required-field and past-date errors, successful local validation and explicit no-send/no-booking message.
- Responsive: desktop and narrow single-column layouts checked; no horizontal overflow.
- Existing /downsizing main HTML compared before/after; content unchanged.
- Real request delivery/Jobber verification: pending. Receiving-service states tested with mocked transport, not a live provider.

## Public-launch dependencies
Done: the phone number, the company and OCCC details (the footer prints the registration number and the OCCC contact line, from company.ts), the privacy pages, the canonical URL, and no draft wording on the page.
Still open: the decision to publish this LP next to Appraisal (the two make nearly the same offer); the photo licenses (17 Adobe Stock photos are still watermarked previews: buy the licenses and replace the files before this design goes to production; public/images/home-value/README.md); the purchase-count source and reporting period (until then the count is not shown); an OG image; whether it should load Google Tag Manager like the other LPs (it does not: no ad or analytics tags); approved SMS consent wording; the receiving destination for requests (shared form on Netlify Forms; Jobber is not connected); exact ZIP coverage if automatic coverage checks are wanted.
No unsupported cancellation, item collection, staff credential or security-standard claims have been added.
