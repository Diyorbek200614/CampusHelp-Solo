# Schedule, Dependencies and Budget

## Task schedule (baseline)

The brief plans the project over 10 working days. Because the assignment was started late and one person covers all three roles, the 10 planned days were **compressed into three calendar days** (10–12 December 2026). The baseline below keeps the brief's day numbers; the right-hand column shows the compressed calendar date that was set as the GitHub due date.

| ID | Task | Owner | Effort | Predecessor | Baseline day | Milestone | Due date (compressed) | Priority |
|---|---|---|---|---|---|---|---|---|
| T01 | Develop project charter | A | 4 h | – | Day 1 | M1 | 10 Dec 2026 | High |
| T02 | Gather stakeholder requirements | B | 4 h | – | Day 1–2 | M1 | 10 Dec 2026 | High |
| T03 | Prepare scope and WBS | C | 4 h | T01 | Day 2 | M1 | 10 Dec 2026 | Medium |
| T04 | Prepare schedule, dependencies and budget | A | 4 h | T03 | Day 3–4 | M2 | 11 Dec 2026 | High |
| T05 | Design initial wireframes | B | 4 h | T02 | Day 3–4 | M2 | 11 Dec 2026 | Medium |
| T06 | Develop risk register and quality plan | C | 4 h | T03 | Day 3–4 | M2 | 11 Dec 2026 | Medium |
| T07 | Create student request interface prototype | B | 4 h | T05 | Day 5–6 | M3 | 11 Dec 2026 | High |
| T08 | Create administrator dashboard prototype | A | 4 h | T05 | Day 5–6 | M3 | 11 Dec 2026 | High |
| T09 | Prepare and execute prototype test cases | C | 4 h | T07, T08 | Day 7 | M3 | 11 Dec 2026 | High |
| T10 | Evaluate and document change request | A | 3 h | CR raised Day 6 | Day 6–8 | M4 | 12 Dec 2026 | Medium |
| T11 | Perform final verification and issue review | C | 3 h | T09, T10 | Day 9 | M4 | 12 Dec 2026 | High |
| T12 | Consolidate final report and closure documents | B | 3 h | T11 | Day 10 | M4 | 12 Dec 2026 | Medium |
| | **Total** | | **45 h** | | | | | |

## Dependency diagram

```mermaid
flowchart LR
    T01[T01 Charter] --> T03[T03 WBS]
    T03 --> T04[T04 Schedule & budget]
    T03 --> T06[T06 Risk & quality]
    T02[T02 Requirements] --> T05[T05 Wireframes]
    T05 --> T07[T07 Student UI]
    T05 --> T08[T08 Admin UI]
    T07 --> T09[T09 Testing]
    T08 --> T09
    T09 --> T11[T11 Final verification]
    T10[T10 Change request] --> T11
    T11 --> T12[T12 Final report]
    classDef critical fill:#fde2e2,stroke:#c0392b,stroke-width:2px;
    class T02,T05,T07,T09,T11,T12 critical;
```

All dependencies are **Finish-to-Start**. (T06 depends on T03 because risks are identified per work package.)

## Critical path

| Path | Tasks | Effort |
|---|---|---|
| **Critical path** | T02 → T05 → T07 → T09 → T11 → T12 | **22 h** |
| Near-critical | T02 → T05 → T08 → T09 → T11 → T12 | 22 h |
| Planning chain | T01 → T03 → T04 | 12 h (float available) |

## Tasks that could delay the whole project

1. **T05 – Wireframes.** Both prototypes (T07 and T08) wait for it. A one-day delay in T05 moves the whole execution phase by one day.
2. **T09 – Testing.** It cannot start until *both* prototypes are finished, so the slower of T07 and T08 sets its start date. Defects found here can send work back to T07/T08.
3. **T11 – Final verification.** It needs both testing (T09) and the change-request decision (T10). If the sponsor delays the change decision, closure is blocked even when all build work is finished.

In a single-member team every task is effectively on the critical path, because one person cannot run two tasks in parallel. This is why the schedule was ordered strictly along the dependency chain.

## Budget (rate: 50,000 UZS per person-hour)

| Phase | Tasks | Hours | Cost (UZS) |
|---|---|---|---|
| Initiation (M1) | T01, T02, T03 | 12 | 600,000 |
| Planning (M2) | T04, T05, T06 | 12 | 600,000 |
| Execution (M3) | T07, T08, T09 | 12 | 600,000 |
| Monitoring & Closure (M4) | T10, T11, T12 | 9 | 450,000 |
| **Baseline total** | 12 tasks | **45** | **2,250,000** |
| Change request CR-01 (if approved) | – | +3 (revised to 5) | +150,000 (revised +250,000) |

| Cost by role | Hours | Cost (UZS) |
|---|---|---|
| A – Project Manager (T01, T04, T08, T10) | 15 | 750,000 |
| B – Business Analyst & Designer (T02, T05, T07, T12) | 15 | 750,000 |
| C – Quality & Risk Coordinator (T03, T06, T09, T11) | 15 | 750,000 |

No software or hosting costs: GitHub Free and a static HTML prototype are used.
