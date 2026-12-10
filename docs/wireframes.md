# Initial Wireframes (low fidelity)

## W1 – Student: submit a request
```
+--------------------------------------------------+
| CampusHelp                       [Track request] |
+--------------------------------------------------+
| Submit a service request                         |
| Student ID*      [ U2026____ ]                   |
| Category*        [ IT Support            v ]     |
| Priority*        ( ) High (•) Medium ( ) Low     |
| Location         [ Building / room        ]      |
| Description*     [                         ]     |
|                  [                         ]     |
|                              [ Submit request ]  |
+--------------------------------------------------+
```

## W2 – Student: confirmation
```
+--------------------------------------------------+
|  ✓ Request submitted                             |
|  Your request ID:  CH-2026-0007                  |
|  Status: Open      Priority: Medium              |
|  Save this ID to track your request.             |
|        [ Track this request ]  [ New request ]   |
+--------------------------------------------------+
```

## W3 – Student: track a request
```
+--------------------------------------------------+
| Track a request   [ CH-2026-0007 ]   [ Search ]  |
| IT Support · Medium · Assigned to: IT Desk       |
| Status timeline:  Open ──> In Progress ──> ...   |
+--------------------------------------------------+
```

## W4 – Administrator dashboard
```
+--------------------------------------------------+
| CampusHelp Admin                                 |
| [ Open: 3 ] [ In Progress: 2 ] [ Completed: 1 ]  |
| Filter: [All statuses v] [All categories v]      |
| ID          Category   Priority Assigned  Status |
| CH-2026-0007 IT        Medium  [IT Desk v][Open v]|
| CH-2026-0006 Library   Low     [Library v][Done v]|
+--------------------------------------------------+
```

Design decisions: one column on phones, five fields only (NFR2), priority as radio buttons so it is visible without opening a menu, request ID shown in large type on the confirmation screen.
