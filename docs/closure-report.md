# Project Closure Report – CampusHelp

**Prepared by:** Diyorjon Sobirov (Student B – final report; Student A – sign-off) · **Date:** 10 Dec 2026

## 1. Final status
All 12 mandatory tasks are complete and closed with evidence, and all four milestones are closed. The CampusHelp prototype (student request portal and administrator dashboard) is live at https://diyorbek200614.github.io/CampusHelp-Solo/prototype/.

## 2. Planned versus actual

| Item | Planned | Actual |
|---|---|---|
| Tasks completed | 12 | 12 |
| Milestones closed | 4 | 4 |
| Duration | 10 working days (baseline) / 10–12 Dec (compressed) | Completed on 10 Dec 2026 |
| Effort | 45 h | ≈ 2.6 h (recorded in *Actual Hours*) |
| Cost (50,000 UZS/h) | 2,250,000 UZS | ≈ 130,000 UZS |
| Test pass rate | ≥ 90% | 100% on final run (83% on first run) |
| Change requests | – | 1 received, 1 deferred |

## 3. Major issues during the project
1. **Single-member team (R1).** All three roles were carried by one person, so work could not run in parallel and independent review was not available. Mitigated by strict dependency order and self-review checklists.
2. **Late start and compression (R2).** The 10-day plan was compressed into the final days before the deadline; milestones were given compressed due dates and the checkpoints were recorded against them.
3. **Defect DEF-01.** Truncated status values on the admin dashboard, found by TC06, fixed in PR #23 and re-tested.
4. **Change request CR-01.** Automatic email acknowledgment — out of scope and on the critical path; deferred.

## 4. Why actual effort differs so much from the estimate
The 45-hour estimate in the brief assumes three students who are learning GitHub project management and coordinating with each other. In this project one person who already works with GitHub, documentation and web development did the tasks in one compressed session, with no hand-offs or meetings. The estimate was therefore far too high for this team — success criterion SC4 (±10%) is **not met**. For a real project, estimates should be based on the actual team's experience, and actual hours should be tracked from the start so the plan can be corrected early.

## 5. Lessons learned
- **Dependencies decide the schedule.** Wireframes (T05) blocked both prototypes, and testing (T09) needed both; small delays there would have moved the whole project.
- **Do not approve every change.** Analysing CR-01 showed that a "small" email feature actually needed 5 hours, a service and data-protection work, and would have broken a charter constraint.
- **Test early.** The one defect was found only because tests were run on the published build, not on the local files.
- **Evidence matters.** Linking every Issue to a merged Pull Request made the final verification quick and objective.
- **A one-person team is a risk, not a shortcut.** Without a second reviewer, mistakes in documents are easier to miss; at least one external review is recommended.

## 6. Unresolved work handed over
| Item | Owner | Next step |
|---|---|---|
| CR-01 email acknowledgment | University Administration | Re-submit in the production phase with an email service and privacy review |
| Real backend, login and database | University IT | Out of scope for this project |

## 7. Sign-off
Project closed on 10 Dec 2026 by the Project Manager. Sponsor acceptance: University Administration (simulated).
