---
name: purchase-list
description: Build or edit a parts purchase list or store cart for Décembre builds. Use when listing, pricing, costing or carting parts (plumbing, fittings, flood irrigation).
---
## Success
- List orderable as-is: real price + link per line, one SKU per row, rechecked pre-tax total.
- Cart filled, never checked out.

## Rules
- Ask what a fitting connects to → then pick rating/material.
- Check current hardware + repo docs for existing part names before adding or calling a part new.
- Order the spec the user names. No upgrade pitches.
- Cost every listed part as a purchase unless told it's on hand.
- Look up real prices + links; never leave "~" estimates. Asked to check prices → just do it.
- [2026-12-09] [scope: sourcing] Name only locally stocked parts; missing → redesign, no US SKU. Anchor: SharkBite U374LFA US-only
- One SKU per row; two sizes = two rows.
- Prices pre-tax only.
- Home Depot: price + stock → product page screenshot, not page text/search
- Home Depot cart → `homedepot.ca/en/home/cart.html`
- Check stock with prices, same pass.
- Stock check: no stock/aisle columns. Flag only risk lines ⚠️
  - store qty < 2× order qty
  - online-only / not sold in store
  - out of stock online, store-only
  - all clear → one ✅ line
- Recheck total before reporting.
- Part only served a removed item → drop it.
- On-hand status → `Flood Irrigation/on-hand.md` only.
- Checkout asked → fill every step up to "Place Order" → ask once: items, address, card, total.
  - Home Depot defaults: farm address 2020 rue du Vignoble, Québec, G2L 1R8; Visa ****9015
  - CVV → Guillaume types it
- Order placed → Gmail confirmation → check items, qty, total, address vs list
  - add `- [ ]` lines → `Flood Irrigation/receiving/suppliers/<supplier>.md` only
- Received → tick receiving line → log in `Flood Irrigation/on-hand.md`
- Cart: read every line + cart total before reporting; else say "list estimate". End with "I haven't checked out."
