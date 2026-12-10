# Stakeholders and Requirements

## Stakeholder analysis

| Stakeholder | Interest | Influence | What they need from CampusHelp | Engagement |
|---|---|---|---|---|
| Students | High | Medium | Submit a request in under 2 minutes and see its status | Keep informed; usability test |
| IT support staff | High | Medium | A clear queue of IT requests with priority | Consult on categories |
| Maintenance staff | Medium | Low | Location and urgency of classroom problems | Keep informed |
| Library staff | Medium | Low | Requests for books, rooms and access | Keep informed |
| Administrative office | High | High | Assign requests and report on workload | Manage closely |
| University Administration (sponsor) | High | High | Fewer lost requests, visible service levels | Manage closely; approves changes |

## Functional requirements

| ID | Requirement | Feature | Priority |
|---|---|---|---|
| FR1 | A student can submit a request with Student ID, Category, Priority, Location and Description. | Request submission | Must |
| FR2 | Required fields are validated before submission and errors are shown next to the field. | Request submission | Must |
| FR3 | Categories: IT Support, Classroom Maintenance, Library Assistance, Administrative Services. | Categories and priority | Must |
| FR4 | Priority levels: High, Medium, Low. | Categories and priority | Must |
| FR5 | Each request receives a unique ID in the format `CH-YYYY-NNNN`, shown on a confirmation screen. | Unique request ID | Must |
| FR6 | A student can enter a request ID to see its current status and history. | Request tracking | Must |
| FR7 | An administrator can assign a request to a staff member. | Admin assignment | Must |
| FR8 | An administrator can change status: Open → In Progress → Completed. | Status updates | Must |
| FR9 | The dashboard shows counts of Open, In Progress and Completed requests and a filterable list. | Dashboard | Must |

## Non-functional requirements

| ID | Requirement |
|---|---|
| NFR1 | Works on a phone screen (≥ 360 px wide) and on desktop. |
| NFR2 | Submitting a request takes no more than 5 fields and 1 click. |
| NFR3 | Accessible labels for all form fields. |
| NFR4 | The prototype runs in a browser with no server or installation. |

## Traceability (success criterion SC1)

| Proposed feature (brief) | Requirements | Prototype screen |
|---|---|---|
| 1. Student request submission | FR1, FR2 | `prototype/index.html` – form |
| 2. Categories and priority levels | FR3, FR4 | `prototype/index.html` – dropdowns |
| 3. Tracking with unique request ID | FR5, FR6 | `prototype/index.html` – confirmation + "Track a request" |
| 4. Administrator request assignment | FR7 | `prototype/admin.html` – "Assign to" |
| 5. Request status updates | FR8 | `prototype/admin.html` – status selector |
| 6. Dashboard of open / ongoing / completed | FR9 | `prototype/admin.html` – summary cards |

**Coverage: 6 of 6 features.**
