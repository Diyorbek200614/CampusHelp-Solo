# Quality Plan

## Quality objectives
| Area | Standard | Check |
|---|---|---|
| Requirements | Every feature in the brief maps to at least one requirement and one screen | Traceability table (SC1) |
| Prototype | All required fields validated; works at 360 px and desktop width | Test cases TC01–TC06 |
| Documents | Each Issue has Objective, Description, Deliverable, Acceptance criteria, Dependency, Effort, Evidence | T11 issue review |
| Change control | No scope change without an Issue, impact analysis and decision | T10 / CR-01 |

## Quality activities
1. **Definition of Done** for every Issue: deliverable committed through a Pull Request, acceptance criteria ticked, evidence link added to the Issue, Issue closed only after that.
2. **Self-review checklist** on each Pull Request (single-member team, see risk R6).
3. **Testing** (T09): six test cases with ID, steps, expected and actual result, Pass/Fail; failed tests are fixed and re-run.
4. **Final verification** (T11): every closed Issue is checked for evidence; open or simulated items are listed honestly in the closure report.

## Simulated vs implemented
The prototype is a static web page. Data is kept in the browser (localStorage) only. Real login, database, email and SMS are **simulated or out of scope**, and this is stated on the screens and in the test results.
