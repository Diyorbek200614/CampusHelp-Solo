# Work Breakdown Structure (WBS)

```mermaid
flowchart TD
    P["CampusHelp Project"] --> A["1. Initiation"]
    P --> B["2. Planning"]
    P --> C["3. Execution"]
    P --> D["4. Monitoring & Control"]
    P --> E["5. Closure"]
    A --> A1["1.1 Project charter (T01)"]
    A --> A2["1.2 Stakeholder requirements (T02)"]
    A --> A3["1.3 Scope & WBS (T03)"]
    B --> B1["2.1 Schedule, dependencies & budget (T04)"]
    B --> B2["2.2 Initial wireframes (T05)"]
    B --> B3["2.3 Risk register & quality plan (T06)"]
    C --> C1["3.1 Student request prototype (T07)"]
    C --> C2["3.2 Admin dashboard prototype (T08)"]
    C --> C3["3.3 Prototype test cases (T09)"]
    D --> D1["4.1 Change request evaluation (T10)"]
    D --> D2["4.2 Progress checkpoints"]
    E --> E1["5.1 Final verification & issue review (T11)"]
    E --> E2["5.2 Final report & closure (T12)"]
```

## Work package dictionary

| WBS | Work package | Deliverable | Owner | Effort |
|---|---|---|---|---|
| 1.1 | Project charter | `docs/project-charter.md` | A | 4 h |
| 1.2 | Stakeholder requirements | `docs/requirements.md` | B | 4 h |
| 1.3 | Scope & WBS | `docs/wbs.md` | C | 4 h |
| 2.1 | Schedule, dependencies & budget | `docs/schedule-and-budget.md` | A | 4 h |
| 2.2 | Initial wireframes | `docs/wireframes.md` | B | 4 h |
| 2.3 | Risk register & quality plan | `docs/risk-register.md`, `docs/quality-plan.md` | C | 4 h |
| 3.1 | Student request interface prototype | `prototype/index.html` | B | 4 h |
| 3.2 | Administrator dashboard prototype | `prototype/admin.html` | A | 4 h |
| 3.3 | Prototype test cases | `docs/test-cases.md` | C | 4 h |
| 4.1 | Change request evaluation | `docs/change-request-CR01.md` | A | 3 h |
| 4.2 | Progress checkpoints | `docs/monitoring.md` | A | (within T04/T10) |
| 5.1 | Final verification & issue review | `docs/verification-report.md` | C | 3 h |
| 5.2 | Final report & closure | `docs/closure-report.md`, final PDF | B | 3 h |
| | **Total** | | | **45 h** |
