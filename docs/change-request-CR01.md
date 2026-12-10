# Change Request CR-01 – Automatic Email Acknowledgment

| Field | Detail |
|---|---|
| CR ID | CR-01 (GitHub Issue [#21](https://github.com/Diyorbek200614/CampusHelp-Solo/issues/21)) |
| Raised by | University Administration (simulated sponsor) |
| Raised on | Baseline Day 6 (10 Dec 2026, compressed calendar) |
| Linked task | T10 ([#10](https://github.com/Diyorbek200614/CampusHelp-Solo/issues/10)) |
| Evaluated by | Diyorjon Sobirov – Project Manager |

## 1. Requested change
Students should receive an automatic email acknowledgment whenever a service request is submitted.

## 2. Is it inside the original scope?
**No.** The approved charter lists *"live SMS/email services"* as **out of scope**, and one of the constraints is *"no external service charges"*. Sending real email needs an email service (SMTP or an API such as SendGrid), sender-domain setup and handling of student email addresses, none of which exist in the current prototype. The request is therefore a **scope change**, not a clarification.

## 3. Effort and cost estimate
The brief gives a provisional estimate of 3 hours. After breaking the work down, the estimate was **revised to 5 hours**:

| Activity | Hours |
|---|---|
| Add an email field to the request form and validate it | 0.5 |
| Write the acknowledgment email template (request ID, category, status link) | 0.5 |
| Configure a test email service and sender address | 1.5 |
| Trigger the email from the submission flow | 1.0 |
| Add and run test cases (delivery, wrong address, duplicate) | 1.0 |
| Update requirements, test plan and documents | 0.5 |
| **Total** | **5.0 h** |

**Cost:** 5 h × 50,000 UZS = **250,000 UZS** (+11% on the 2,250,000 UZS baseline). The provisional 3 h (150,000 UZS) was too low because it did not include service configuration and testing.

## 4. Affected tasks and milestones
| Item | Impact |
|---|---|
| T02 Requirements | New requirement FR10 (email acknowledgment) and a new data field (student email) |
| T07 Student interface | Form and submission flow change |
| T09 Testing | At least three new test cases |
| T11 / T12 | Verification and final report must cover the new feature |
| M3 / M4 | Both would slip by about 5 working hours |

## 5. Schedule and risk impact
- **Schedule:** the change falls on the critical path (T07 → T09 → T11 → T12). With one team member and a compressed schedule, adding 5 h would push M4 past the submission deadline.
- **Risks:** increases R2 (schedule compression) and R3 (requirements change); introduces new risks — email delivery failures, handling of personal data (student email addresses), and possible service costs that break the "no external charges" constraint.

## 6. Options considered
| Option | Result |
|---|---|
| Approve | +5 h, +250,000 UZS, M4 likely missed, breaks an approved constraint |
| Reject | Sponsor's real need (students know their request was received) is ignored |
| **Defer** | Keep the current baseline; record the feature for the production phase, where a real email service and data-protection review will exist |

## 7. Recommendation and decision
**Decision: DEFER** to the production phase (after this project closes).

**Justification:** the change is out of scope, it is on the critical path, it would exceed the budget by 11% and break a charter constraint, and the prototype has no real email infrastructure to demonstrate it honestly. The sponsor's underlying need is already partly met: the confirmation screen shows the unique request ID and the student can track it at any time (FR5, FR6).

**Baseline revision:** none — scope, schedule (45 h) and budget (2,250,000 UZS) stay unchanged. The deferred item is listed as unresolved work in the closure report so it is not lost.

| Decision | Date | Decided by |
|---|---|---|
| Defer to production phase | 10 Dec 2026 | Project Manager, accepted by sponsor (simulated) |
