# Progress Monitoring

Status summaries were posted in GitHub Issue [#16 – Project status checkpoints](https://github.com/Diyorbek200614/CampusHelp-Solo/issues/16) at three checkpoints (baseline Day 2, Day 5 and Day 8; compressed calendar 10 Dec 2026).

**Formula:** Actual progress = closed Issues ÷ 12 × 100%. Planned progress = Issues scheduled to be closed by the checkpoint ÷ 12 × 100%. Schedule variance (tasks) = closed − planned.

| Checkpoint | Baseline day | Closed | Planned | Actual % | Planned % | Variance | In progress / blocked | Comment |
|---|---|---|---|---|---|---|---|---|
| CP1 | Day 2 (M1) | 3 | 3 | 25% | 25% | 0 | – | M1 complete (PRs #13–#15) |
| CP2 | Day 5 (M2) | 6 | 6 | 50% | 50% | 0 | T07/T08 unblocked | Budget baseline approved; mid-project board screenshot |
| CP3 | Day 8 (M3) | 9 | 9 | 75% | 75% | 0 | T10 in progress; T11 blocked by T10 | DEF-01 found and fixed; CR-01 under analysis |
| Close | Day 10 (M4) | 12 | 12 | 100% | 100% | 0 | – | See closure report |

## Planned vs actual effort

| Task | Estimated h | Actual h | Task | Estimated h | Actual h |
|---|---|---|---|---|---|
| T01 | 4 | 0.2 | T07 | 4 | 0.3 |
| T02 | 4 | 0.2 | T08 | 4 | 0.2 |
| T03 | 4 | 0.1 | T09 | 4 | 0.4 |
| T04 | 4 | 0.2 | T10 | 3 | 0.2 |
| T05 | 4 | 0.1 | T11 | 3 | 0.2 |
| T06 | 4 | 0.2 | T12 | 3 | 0.3 |
| **Total** | | | | **45** | **2.6** |

Actual hours are approximate and were recorded in the Project's *Actual Hours* field when each task was completed. The large gap is explained in the closure report (estimates assumed a three-person student team working over 10 days).

## Control actions taken
1. **Schedule compression** (R2): ran tasks strictly in dependency order; no task started before its predecessor was merged.
2. **Change control** (R3): CR-01 was logged as an Issue (#21) and analysed before any work; decision = Defer.
3. **Quality** (R4): testing found DEF-01; fixed in PR #23 and re-tested before M3 was closed.
4. **Review** (R6): each PR carries a self-review checklist against its Issue's acceptance criteria.
