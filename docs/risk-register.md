# Risk Register

Scale: Probability and Impact — Low (1), Medium (2), High (3). **Score = Probability × Impact.**

| ID | Risk | Probability | Impact | Score | Owner | Mitigation | Contingency (if it happens) | Status |
|---|---|---|---|---|---|---|---|---|
| R1 | Only one team member is available for all three roles | High (3) | High (3) | **9** | A | Follow the dependency order strictly; record actual hours daily | Cut "Could" items first (styling polish), never cut testing | Occurred – managed |
| R2 | Schedule compression: 10 planned days squeezed into 3 | High (3) | Medium (2) | **6** | A | Timebox each task to its estimate; daily checkpoint | Ask lecturer for a short extension | Occurred – managed (compressed calendar) |
| R3 | Requirements change during the project (e.g. new administration request) | Medium (2) | High (3) | **6** | A | Formal change control (Issue with `change-request` label + impact analysis) | Defer non-essential changes to a later phase | Occurred – CR-01 deferred |
| R4 | Prototype defects found late | Medium (2) | High (3) | **6** | C | Test each screen as soon as it is built; 6 test cases before M3 | Fix-and-retest loop inside T09 | Occurred – DEF-01 fixed |
| R5 | Design work (wireframes) is delayed and blocks both prototypes | Medium (2) | Medium (2) | 4 | B | Start with low-fidelity wireframes; prioritise core screens | Build the student screen first, admin second | Closed – wireframes on time |
| R6 | No independent peer reviewer (single member) | High (3) | Medium (2) | **6** | C | Self-review checklist against acceptance criteria on every PR; review after a break, not immediately | Ask a classmate or the lecturer to review the final report | Occurred – self-review checklists |
| R7 | GitHub access or Projects feature problem | Low (1) | Medium (2) | 2 | A | Verify repository, Issues and Projects access on Day 1 | Keep all documents also in the repository files | Closed – access verified |

## Most serious risk

**R1 – a single member covering all roles (score 9)** is the most serious risk. It has already happened, and it affects everything else: it removes parallel work (so every task becomes critical, see the schedule), it removes independent review (R6), and it makes compression (R2) harder. It cannot be removed, only managed, which is why the plan orders work strictly by dependency, records actual hours, and protects testing time.


_Status column updated at final verification (T11), 10 Dec 2026._