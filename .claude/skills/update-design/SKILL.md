---
name: update-design
description: Update an existing design (design file, diagram, parts list). Use when changing, adding to, removing from or auditing a design doc or its diagram. Buying parts → purchase-list.
---
## Success
- Design file states the current plan declaratively.
- Diagram, parts list, design file agree.
- Every change traces to the user's request; user reverts nothing.

## Rules
- [2026-12-07] [scope: design docs] Unrequested part → propose, wait for yes. Anchor: "I added two check valves, which you didn't ask for"
- [2026-12-04] [scope: design changes] Justify each change vs stated goal; no scope widening unless very valuable → propose, wait for yes. Anchor: "why making changes in this case ?"
- [2026-12-03] [scope: design docs] Design file claims a part's role → verify vs actual setup. Anchor: "no it doesn't feed anything else"
- [2026-12-01] [scope: design docs] Don't assume a device exists; unsure → ask. Anchor: "There is no controller that will monitor how many amps"
- [2026-12-07] [scope: design docs] Component roles or ratings (ports, polarity, limits) → datasheet, not photo or guess. Anchor: "left inlet is hot... check the datasheet"
- [2026-12-07] [scope: working files] State current design as plain current plan; no history or rejected paths.
- [2026-12-01] [scope: plan review] Audit plan vs source material → add omissions. Anchor: "is there a thermal curtain in the plan ? if not add it"
- [2026-12-04] [scope: diagrams] Before done → cross-check parts list vs diagram. Anchor: "hot side is missing a part"
- [2026-12-04] [scope: HTML diagram] Render and look before handing over.
