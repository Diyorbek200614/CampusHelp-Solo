# Prototype Test Cases and Results (T09)

**Tested by:** Diyorjon Sobirov (Student C – Quality & Risk Coordinator)
**Date:** 10 Dec 2026 · **Build:** GitHub Pages, `main` after PR #22 (re-test after PR #23)
**Environment:** Google Chrome (desktop), https://diyorbek200614.github.io/CampusHelp-Solo/prototype/
**Start state:** browser storage cleared, so the prototype loads its three sample requests (CH-2026-0001 … 0003).

| Test ID | Requirement | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | FR1, FR2 – required fields | Open the request page. Leave all fields empty. Click **Submit request**. | Form is not submitted. An error appears under Student ID, Category, Priority and Description. Location (optional) shows no error. | Not submitted. Four errors shown: "Enter a valid Student ID (U + 8 digits)", "Choose a request category", "Choose a priority", "Describe the problem in at least 10 characters". Fields highlighted red; Location has no error. | **Pass** |
| TC02 | FR3 – category selection | Open the Category list. Check the options. Select **IT Support**. | Four categories: IT Support, Classroom Maintenance, Library Assistance, Administrative Services. Selected value is shown and its error disappears. | List shows exactly the four categories. "IT Support" selected; category error cleared on next submit. | **Pass** |
| TC03 | FR4 – priority selection; FR2 – ID format | Select **High** priority. Enter Student ID `U2026100` (7 digits), fill other fields, submit. | High is selected (only one priority can be chosen). Submission blocked only by the Student ID error. | High selected; other radios unselected. Only the Student ID error remained: "Enter a valid Student ID (U + 8 digits)". | **Pass** |
| TC04 | FR5 – confirmation and unique ID | Correct the ID to `U20261001` and submit (IT Support, High, Lab 305, "Wi-Fi in Lab 305 keeps disconnecting during classes."). | Confirmation screen with a new unique ID in format `CH-YYYY-NNNN`, status Open, priority and category shown. | "✓ Request submitted", ID **CH-2026-0004** (next after 0003), "Status: Open · Priority: High · IT Support". | **Pass** |
| TC05 | FR6, FR7, FR8 – tracking and status visibility | Click **Track this request**. Then in the admin dashboard assign CH-2026-0004 to **IT Desk** and set status **In Progress**. Return to the student page and track `ch-2026-0004` (lower case), then `CH-2026-9999`. | Tracking first shows Open / Unassigned. After the admin update it shows In Progress, IT Desk and a two-step history. Lower-case ID works. Unknown ID shows a "not found" message. | First: Open, Unassigned, history "Open — 2026-12-10 18:55". After update: **In Progress**, assigned to **IT Desk**, history Open → In Progress (18:55). Lower-case ID found. `CH-2026-9999` → "No request found with this ID." | **Pass** |
| TC06 | FR9 – administrator dashboard | Open the admin dashboard. Check counts, then filter Status = In Progress and Category = IT Support. Check that status values are readable. | Counts match the data (before update 2 / 1 / 1; after update 1 / 2 / 1). Filters show only matching rows. All status values fully visible. | Counts correct (2/1/1 → 1/2/1). Filter returned only CH-2026-0004. **Defect DEF-01:** status values were cut off ("In Progres", "Complete"). | **Fail → fixed → Pass on re-test** |

## Defects

| ID | Found in | Description | Severity | Fix | Re-test |
|---|---|---|---|---|---|
| DEF-01 | TC06 | Status select on the admin dashboard too narrow; "In Progress" and "Completed" truncated. | Low (cosmetic, but status is key information for admins) | PR [#23](https://github.com/Diyorbek200614/CampusHelp-Solo/pull/23): minimum width for status (132 px) and assignee (150 px) selects | TC06 re-run after deployment: values fully visible — **Pass** |

## Summary
- Executed: **6** test cases · First run: 5 Pass, 1 Fail · Final run: **6 / 6 Pass (100%)** — success criterion SC3 (≥ 90% pass) is met.
- **Simulated (not implemented):** data is stored only in the browser (localStorage); there is no server, database or login; the admin page is open to anyone; no email/SMS is sent. These are out of scope per the charter.
- Not tested: multiple users at the same time and real performance, because the prototype has no backend.
