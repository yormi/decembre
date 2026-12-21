---
name: update-design
description: Update an existing design (design file, diagram, parts list). Use when changing, adding to, removing from or auditing a design doc or its diagram. Buying parts → purchase-list.
---
## Success
- Design file states the current plan declaratively.
- Diagram, parts list, design file agree.
- Every change traces to the user's request; user reverts nothing.

## Rules
- Unrequested part → propose, wait for yes.
- Justify each change vs stated goal; no scope widening unless very valuable → propose, wait for yes.
- Design file claims a part's role → verify vs actual setup.
- Don't assume a device exists; unsure → ask.
- Component roles or ratings (ports, polarity, limits) → datasheet, not photo or guess.
- In working files, state current design as plain current plan; no history or rejected paths.
- Plan review: audit plan vs source material → add omissions.
- Before done → cross-check parts list vs diagram.
- Render HTML diagram and look before handing over.
