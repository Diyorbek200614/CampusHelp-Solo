# Project Charter – CampusHelp

| Charter component | Information |
|---|---|
| Project title | CampusHelp – University Student Service Request Portal |
| Business problem | Students send IT, maintenance, library and administrative requests by email and paper forms. Requests get lost, nobody knows who is handling them, and students cannot see progress. |
| Project objective | Plan and demonstrate a centralized web portal where students submit requests and track them, and staff assign and update them. |
| Project sponsor | University Administration (simulated) |
| Project manager | Diyorjon Sobirov (Student A) |
| Stakeholders | Students, IT support, library staff, maintenance staff, administrative office, University Administration |
| Project duration | 10 working days planned (compressed; see schedule) |
| Project budget | 45 person-hours × 50,000 UZS = **2,250,000 UZS** (baseline) |
| In scope | Request submission, categories and priority, unique request ID, tracking, admin assignment, status updates, dashboard mockups and a clickable prototype |
| Out of scope | Real authentication, production server, database, live SMS/email services |
| Constraints | Three roles covered by one member, limited time, no external service charges, GitHub Free only |
| Assumptions | Lecturer accepts a single-member team; a browser-based prototype is enough to demonstrate the screens; the university will host the real system later |

## Objectives

1. Define requirements that cover all **six** proposed features of CampusHelp.
2. Deliver a clickable prototype of the **student request screen** and the **administrator dashboard**.
3. Manage the project fully in GitHub: milestones, labels, Issues, Project board, Pull Requests.
4. Control at least **one** change request through a formal impact analysis.

## Measurable success criteria

| # | Criterion | Target | How it is measured |
|---|---|---|---|
| SC1 | Feature coverage | 6 of 6 proposed features appear in requirements **and** in the prototype | Traceability table in `requirements.md` |
| SC2 | Milestones | 4 of 4 milestones closed with all linked Issues closed | GitHub Milestones page |
| SC3 | Testing | ≥ 6 test cases executed, ≥ 90% pass on final run | `test-cases.md` |
| SC4 | Budget | Actual hours within ±10% of the approved baseline (45 h + approved changes) | Actual Hours field in the Project table |
| SC5 | Change control | Every scope change has an Issue, an impact analysis and a recorded decision | Issues with the `change-request` label |

## High-level risks
Single member available, schedule compression, prototype defects, scope creep from new administration requests. Full detail in `risk-register.md`.

## Approval
Prepared by: Diyorjon Sobirov, Project Manager — Approved by: University Administration (simulated sponsor)
