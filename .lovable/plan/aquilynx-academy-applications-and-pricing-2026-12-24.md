# AQUILYNX Academy applications and pricing

## Scope
Extend the existing Academy in place. Preserve the site’s design, course descriptions and unrelated sections. Do not implement payments or treat an application as enrollment. No application-code changes are part of this planning step.

## Confirmed current state
- The site uses TanStack Start, React, Tailwind and the existing AQUILYNX components under `src/components/aq/`. Content belongs in `src/lib/brand.ts` and `src/lib/courses.ts`; theme presentation uses CSS variables and section attributes.
- `academy.tsx` renders three courses and three bundles. Its “Reserve your place (Early Bird)” link goes to Contact, not an application form.
- Course data is static: Blockchain displays €315 with a €297.50 note for the first 20 applicants. FinTech displays €225 with an outdated 4 January 2027 offer note. AWS displays €400 but also advertises €340 Early Bird despite being planned and closed.
- Both open courses have “Enrolling · Jan 2027” status labels. The hero also contains an Academy cohort/start-month promotion. Remove these start-date references in both languages; keep course durations and the discount deadline.
- There is no Alumni price or accepted-application counter in the inspected Academy/course code.
- Contact contains email/telephone/social links and a prefilled `mailto:` inquiry, not a stored form submission flow. Keep this general contact behavior unchanged.
- `i18n.tsx` provides English-key/Albanian-value translations through `useLocale()`, defaults to English, and falls back to English when a translation is missing. Some Academy content is not wrapped in translation calls.
- Project facts report no backend and Lovable Cloud available. Source/package inspection finds no Cloud integration, application table access, server application functions, app sign-in or email-sending package. There is no connected database to query for existing accepted applications here.
- The email status check reports no configured sending domain. Sending specifically to `contact@aquilynx.tech` needs a verified sending domain. Lovable’s domain-free owner notification goes to the owner’s Lovable sign-in address and is not a substitute for this specified recipient.

## Pricing contract
Store money as integer euro cents and format through the active locale.

| Program | Standard | Early Bird: 15% | Holiday: 10% | Special |
| --- | ---: | ---: | ---: | ---: |
| Blockchain Fundamentals | €350 | €297.50 | €315 | — |
| Blockchain Applications in FinTech | €250 | €212.50 | €225 | Alumni €150 |
| AWS Cloud | €400 | None | None | — |

- Each open program has its own capacity of 20 accepted Early Bird places; pending submissions do not consume places.
- When that program’s Early Bird capacity is filled, use its Holiday price through the end of 6 January 2027, then standard price.
- Use Europe/Prishtina local time for the inclusive holiday deadline, with standard pricing beginning at 00:00 on 7 January 2027. No scheduled job is needed: the server checks time whenever it supplies or stores a price.
- Keep the FinTech Alumni price separate from all discount calculations. Never stack another discount onto €150.
- AWS remains visible as planned, €400, with no application option and no discount advertising.
- Final precedence after the deadline and binding-quote timing depend on the decisions below. Do not silently settle them in implementation.

## Bundle audit — no price changes
The existing bundles match the requested standard-price sums:
- Blockchain + FinTech: €600 regular, €530 bundle, €70 savings.
- Blockchain + AWS: €750 regular, €690 bundle, €60 savings.
- All three: €1,000 regular, €845 bundle, €155 savings.

For context, separate Early Bird courses total €510 for Blockchain + FinTech, €697.50 for Blockchain + AWS, and €910 for all three. The €530 two-course bundle is therefore €20 above the two independent Early Bird prices. Two bundles also include AWS, which is not open. Report this without repricing, adding bundle applications, or implying AWS enrollment is available. Any future bundle changes require explicit approval.

## Safest implementation sequence

### 1. Settle acceptance and quote semantics
Confirm the essential decisions below first. They determine how to prevent more than 20 people receiving a guaranteed Early Bird price when more than 20 pending applications arrive.

Recommended approach: submission acknowledges receipt and saves the server-calculated submission quote as an immutable snapshot, explicitly subject to acceptance and availability. A separate immutable accepted-price snapshot is assigned during acceptance. Never overwrite the original submission quote. This approach needs approval because a submission quote is not a reserved Early Bird place.

### 2. Enable prerequisites after Build approval
- Enable Lovable Cloud using the supported integration workflow, not manual credentials or a hand-created client.
- Set up and verify a sending domain owned by AQUILYNX for notifications to the fixed inbox `contact@aquilynx.tech`.
- Scaffold Lovable managed email templates once a domain is configured; keep email content operational and recipient fixed server-side.
- If acceptance uses an in-site owner screen, add sign-in and protected owner permissions. Never expose acceptance through a public button or a secret placed in browser code.

### 3. Create the smallest protected schema
Use Lovable’s supported schema/migration tool, which becomes available after Cloud is enabled. Do not create/edit migration files manually.

Proposed data:
- Program pricing/allocation rows keyed by the three existing course IDs: application-open flag, standard cents, Early Bird cents/capacity, holiday cents/deadline, and optional distinct Alumni cents.
- Applications: ID, name, normalized email, program ID, pending/accepted/rejected status, submission timestamp, immutable quote amount/currency/type/time, submission idempotency token, and acceptance audit fields. Add accepted-price fields only if the recommended two-snapshot approach is approved.
- Early Bird allocation ledger: program ID, slot number 1–20, application ID and allocation timestamp, with unique constraints on `(program_id, slot_number)` and application ID. Count allocations backed by accepted applications, independently per program.
- Protected owner roles only if an owner review screen is selected.

Enable row-level security, explicit grants and needed indexes together. Visitors cannot read application records or directly edit statuses, amounts, alumni eligibility or allocation rows. Public pricing responses expose only program prices and safe aggregate capacity, never applicant details.

### 4. Implement server pricing and atomic acceptance
- Share one server pricing policy between course price summaries, application quoting and acceptance.
- Validate program openness, eligibility, amounts and time on the server; ignore any browser-supplied price or acceptance status.
- Acceptance runs in one database transaction: lock the relevant program row, lock the application, verify it is pending, inspect that program’s accepted allocations, claim at most one remaining slot, store the accepted result and price, and commit together. Duplicate acceptance is idempotent.
- All acceptance paths must use the same transaction. Do not perform “count then update” in separate browser/server calls. Different programs must not share a counter or lock.
- Reject or safely resolve simultaneous attempts for slot 20; the next acceptance receives the policy’s non-Early-Bird outcome. A rejected pending application consumes no slot. Final accepted-slot cancellation/reuse policy follows the decision below.
- Keep application submission idempotent and quote creation transactional. If a stale displayed price differs from the current server price, return the current quote for explicit acknowledgement rather than silently submitting a different price.

### 5. Add the Academy form and bilingual price states
- Add the form within Academy using existing styling: name, email and selected program, listing only Blockchain and FinTech.
- Course actions preselect their program; replace the global Early Bird-only action with a neutral application action.
- Show standard price alongside the applicable price and clearly identify Early Bird, Holiday, Alumni or standard states. Describe capacity in terms of accepted applications, not the first 20 submissions.
- Translate every new label, availability state, capacity message, error, pending state and confirmation in Albanian and English. Translate Academy copy touched by this work rather than allowing English fallback to mask omissions.
- Validate trimmed name and email with bounded lengths and an allowlisted program ID in both browser and server. Add duplicate-submit protection, a bot trap and server-side abuse limits before triggering mail.
- Confirmation: “Your application has been received. We will contact you about the next steps.” State that this does not confirm payment or enrollment. Do not add start dates anywhere in Academy-related promotional copy.

### 6. Persist first, then notify
Commit the application before sending its fixed operational email to `contact@aquilynx.tech`, with application ID, applicant details, selected program and quote. Use the applicant email only as validated reply-to.

Use an application-ID-based email idempotency key. A mail failure must not erase or duplicate the stored application: the applicant still gets receipt confirmation, and the owner review surface exposes failed notification status for a controlled retry. Lovable handles delivery retries; do not create email queues, email tables or cron jobs. Do not send applicant email confirmations unless separately requested.

### 7. Verify before release
- Unit tests: exact cents for all prices; independent program counts; counts 19/20/21; holiday deadline boundary; Alumni non-stacking; AWS closed/no discounts; immutable quote snapshots.
- Database integration tests: competing acceptances for the final slot yield exactly one Early Bird allocation; duplicate submissions and repeated acceptance do not double-count; unauthorized reads/updates fail; accepting FinTech does not change Blockchain capacity.
- Browser tests in English and Albanian: price states, course preselection, AWS exclusion, validation and receipt-only confirmation, with existing styling preserved and start-date copy absent.
- Exercise notification sending and check email delivery logs. Simulate notification failure and confirm the application remains stored.
- Read current build checks and run relevant project tests. Publish only after Cloud permissions, pricing concurrency and the target-inbox notification are verified.

## Essential unresolved decisions
1. **Binding quote:** Is the submitted quote guaranteed, or may it remain an immutable provisional snapshot with the final price assigned on acceptance? Guaranteeing every pending Early Bird quote conflicts with a strict cap of 20 accepted discounted places unless reservation or repricing rules change.
2. **Acceptance:** Should Valon accept/reject applications in a protected in-site review screen? Recommended: owner-only review, first successful acceptance claims the next slot, and an already allocated accepted place is not recycled after cancellation. Confirm who has authority and whether cancelled places should reopen.
3. **Alumni eligibility:** Who qualifies for €150, and how is this verified? Recommended: owner-verified eligibility, not an unchecked public checkbox; Alumni-priced applications do not consume Early Bird places.
4. **Early Bird expiry:** If a program still has fewer than 20 accepted Early Bird applications after 6 January 2027, does its 15% offer continue until filled, or do all discounts end then? The holiday deadline is clear; the unfilled Early Bird deadline needs confirmation.

## Deferred work
The earlier pillar layout is outside this Academy plan. No new pillar scroll logic or unrelated redesign is proposed. Continue application implementation only after these decisions and Build approval.
