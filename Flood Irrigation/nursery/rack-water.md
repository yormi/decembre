# Rack water — flooded tiers + downpipe (flood racks)

Add-on to `rack.md`. Flood racks: 14 racks, 63 trays; trays per rack follow the room plan (app
`admin/croquis`), shelves without a tray stay dry. Quantities per tray or per rack. Zone lines: `water-supply.md`. Collector: `waste.md`. Port design:
`../tray-ports.md`. Fill-drop design: `../tray-fill-drop.md`.

## Trays (per tray)

| Item | Qty | Note |
|---|---|---|
| [Botanicare Grow Rack Shallow Rack Tray 45,5 × 25,5 × 4,5 po](https://indoorfarmer.ca/products/grow-rack-shallow-flood-tray-for-wire-shelving) | 1 | |
| Tray port kit (`../tray-ports.md`) | 1 | |

## Tray shims (per rack)

| Item | Qty | Note |
|---|---|---|
| [Néoprène 1/16 po × 2 po × 10 pi](https://www.amazon.ca/Rubber-Sheet-Warehouse-Neoprene-Commercial/dp/B076MGHJNT) | 1 per 6 racks | cut 2 × 2 po pads, ~10/rack |
| [Néoprène 1/8 po × 3 po × 10 pi (Vefhby)](https://www.amazon.ca/dp/B0DQ45VF8K) | 1 per 12 racks | cut 2 × 2 po pads |

Shims take the last 1–2 cm. Pads go under the high tray corners: pour 5 L, shim until it all runs to the drain port.
Shim each tray, not the rack.

## Fill connection (per rack)

- zone line (`water-supply.md`)
  → té insertion ¾ (last rack on a line: run → adaptateur ¾ MPT × insert → valve à bille ¾ FPT, zone-line flush)
  → vinyl ¾ ID
  → cam-lock type C ¾ (shank)
  ⇅ disconnect here, pump off
  → cam-lock type E ¾ (shank), strapped to the rack frame
  → rack sub-header ¾ PE
  → adaptateur ¾ MPT × insert
  → valve à bille ¾ FPT (open to flush)

| Item | Qty | Note |
|---|---|---|
| [Té insertion ¾ po — cédule 40 (II 1401007)](https://duboisag.com/ca_fr/te-insertion.html) | 1 | in the zone line; last rack on a line: + adaptateur ¾ + collier + [Valve à bille PVC ¾ po FPT (IV 0920-07K, Dubois)](https://duboisag.com/ca_fr/valve-a-bille-fpt-pvc.html) on the run |
| [Vinyl ¾ po ID (Active Aqua)](https://indoorfarmer.ca/products/active-aqua-black-vinyl-tubing-3-4-id) | 5 pi | zone line → rack |
| [CamLock polypropylène type C ¾ po (Dubois)](https://duboisag.com/ca_en/polypropylene-camlock-shank-coupler-type-c.html) | 1 | |
| [CamLock polypropylène type E ¾ po (Dubois)](https://www.duboisag.com/ca_en/polypropylene-camlock-shank-adapter-type-e.html) | 1 | shank into the sub-header PE |
| [Adaptateur mâle ¾ po MPT × ¾ po insert](https://duboisag.com/ca_fr/adaptateur-male-mpt-x-insert.html) | 1 | sub-header end; téflon |
| [Valve à bille PVC ¾ po FPT (IV 0920-07K, Dubois)](https://duboisag.com/ca_fr/valve-a-bille-fpt-pvc.html) | 1 | sub-header end; téflon |
| [Boyau PE standard ¾ po × 100 pi, 75 psi (BO CO-075-75-1)](https://duboisag.com/ca_fr/boyau-flexible-standard-en-polyethylene-bobine.html) | 2 pi | sub-header |
| [Collier inox 304 19–29 mm](https://www.amazon.ca/dp/B091GJWGHQ) | 6 | tee ×3, shanks ×2, adapter; last rack +1 (run adapter) |
| [Attaches zip UV 8 po](https://www.homedepot.ca/product/commercial-electric-8-inch-uv-cable-tie-black-100-pack-/1000762529) | ~2 | type E to the frame |

## Fill drops (per tray)

- rack sub-header (§ Fill connection)
  → tray fill drop (`../tray-fill-drop.md`)
  → tray

| Item | Qty | Note |
|---|---|---|
| Tray fill drop (`../tray-fill-drop.md`) | 1 | |
| [Attaches zip UV 8 po](https://www.homedepot.ca/product/commercial-electric-8-inch-uv-cable-tie-black-100-pack-/1000762529) | ~2 | tube strain relief on the shelf |

## Drain drops (per tray)

- **Drain drop:**
    - tray drain port (`../tray-ports.md`)
    → vinyl ¾ ID
    → adaptateur ¾ MPT × insert
    → motorized ball valve
    → adaptateur ¾ MPT × insert
    → vinyl ¾ ID
    → downpipe drain wye (§ Downpipe)
- **Valve wiring:**
    - contactor (`control.md`)
    → fil 18/2, WAGO splices
    → rack valves in parallel
    - 4 wires per rack:
        - 2 × 14 in
        - 1 × 17 in
        - 1 × TBD (camlock → drop column)

| Item | Qty | Note |
|---|---|---|
| [Vinyl ¾ po ID (Active Aqua)](https://indoorfarmer.ca/products/active-aqua-black-vinyl-tubing-3-4-id) | ~0,6 m | |
| [Adaptateur mâle ¾ po MPT × ¾ po insert](https://duboisag.com/ca_fr/adaptateur-male-mpt-x-insert.html) | 2 | |
| [U.S. Solid motorized ball valve ¾ in SS, 3 indicator lights, 9–36 V, 2-wire auto-return, NO](https://ussolid.com/products/3-4-motorized-ball-valve-stainless-steel-electric-ball-valve-with-3-indicator-lights-2-wire-auto-return-normally-open-9-36v-ac-dc-by-u-s-solid-html) | 1 | NPT; ~52 $ with shipping |
| [Collier inox 304 19–29 mm](https://www.amazon.ca/dp/B091GJWGHQ) | 3 | port barb + 2 adapter barbs |
| Fil 18/2 | ~1,6 m | |

## Overflow drops (per tray)

| Item | Qty | Note |
|---|---|---|
| [Vinyl ¾ po ID (Active Aqua)](https://indoorfarmer.ca/products/active-aqua-black-vinyl-tubing-3-4-id) | ~0,4 m | |
| [Collier inox 304 19–29 mm](https://www.amazon.ca/dp/B091GJWGHQ) | 1 | port barb |

## Downpipe

Down a rack corner post, glued ABS, cut from one template once the tier
pitch is fixed on the prototype rack. Wyes only for tiers with a tray.

- **Tier branch (drain wye below, overflow wye above):**
    - wye 45 ABS 1½ po branch
    → bushing 1½ × ¾ po SPG × FPT, glued
    → adaptateur ¾ MPT × insert
    → drain or overflow drop

| Item | Qty | Note |
|---|---|---|
| [IPEX ABS DWV 1½ po × 6 pi (Home Depot)](https://www.homedepot.ca/product/ipex-homerite-products-abs-pipe-1-1-2-inches-x-6-ft-cell-core/1000120770) | 1/rack | ~1,7 m used |
| [Capuchon permanent ABS 1½ po (Canac 110683)](https://www.canac.ca/en/abs-permanent-cap-1-1-2-in-110683) | 1/rack | top of the downpipe, dry-fit; trays vent through the overflow drops |
| [LESSO wye 45 ABS 1½ po, all hub](https://www.homedepot.ca/product/lesso-1-1-2-in-abs-45-degree-wye-all-hub/1000116344) | 2/tray | drain + overflow |
| [LESSO bushing ABS DWV 1½ × ¾ po SPG × FPT (Home Depot)](https://www.homedepot.ca/product/lesso-abs-dwv-11-2x3-4-flush-bushing-spg-x-fpt/1000158543) | 2/tray | |
| [Adaptateur mâle ¾ po MPT × ¾ po insert](https://duboisag.com/ca_fr/adaptateur-male-mpt-x-insert.html) | 2/tray | pâte téflon |
| [Collier inox 304 19–29 mm](https://www.amazon.ca/dp/B091GJWGHQ) | 2/tray | 1/barb |
| [Attaches zip UV 8 po (Home Depot)](https://www.homedepot.ca/product/commercial-electric-8-inch-uv-cable-tie-black-100-pack-/1000762529) | ~4/rack | downpipe to the post |

## Horizontal line (per rack)

- Downpipe foot → collector tee
- under the lowest shelf:
    - elbow
    → stub
    → tier 1 overflow wye
    → stub
    → tier 1 drain wye (branches up)
    → stub to mid-shelf
    → elbow
    → stub
    → flexible coupling
    → spa flex to the back of the rack, supported every ~2 ft
    → flexible coupling
    → stub

| Item | Qty | Note |
|---|---|---|
| [IPEX coude 90 petit rayon ABS 1½ po F×F (RONA 0068098)](https://www.rona.ca/fr/produit/raccord-coude-a-petit-rayon-dwv-ipex-1-1-2-po-de-90-en-abs-f-x-f-evacuation-et-ventilation-027121-0068098) | 2 | |
| [IPEX ABS DWV 1½ po × 3 pi (Home Depot)](https://www.homedepot.ca/product/ipex-cell-core-1-1-2-inch-x-3-feet-abs-dwv-pipe/1000423248) | 1 | 4 stubs ~8 cm + ~50 cm to mid-shelf here, 1 stub in the tie-in |
| [Aqua-Dynamic manchon flexible PVC 1½ × 1½ po, colliers inox (RONA 0173005)](https://www.rona.ca/fr/recherche?q=0173005) | 2 | both 1.90 po OD; ~3,89 $ |
| [HydroMaxx flexible PVC 1½ in Sch 40, white, 25 ft](https://www.amazon.ca/dp/B01C4G5D1I) | ~1,8 ft | 25 ft for 14 racks |
| [Attaches zip UV 8 po (Home Depot)](https://www.homedepot.ca/product/commercial-electric-8-inch-uv-cable-tie-black-100-pack-/1000762529) | ~2 | spa flex supports |

## Collector tie-in (per rack)

- **Rack drop:**
    - horizontal line end
    → elbow
    → ABS stub, glued
    → tee branch (up, sweep to drain)
    → collector (`waste.md`, tee glued in)

| Item | Qty | Note |
|---|---|---|
| [LESSO té sanitaire ABS 3 × 3 × 1½ po (Home Depot)](https://www.homedepot.ca/product/lesso-3-x-3-x-1-1-2-in-abs-sanitary-tee-h-x-h-x-h/1000116374) | 1 | |
| [IPEX coude 90 petit rayon ABS 1½ po F×F (RONA 0068098)](https://www.rona.ca/fr/produit/raccord-coude-a-petit-rayon-dwv-ipex-1-1-2-po-de-90-en-abs-f-x-f-evacuation-et-ventilation-027121-0068098) | 1 | |
| ABS DWV 1½ po stub ~8 cm | 1 | from the 3 pi stick (§ Horizontal line) |

## ABS cement (per rack)

| Item | Qty | Note |
|---|---|---|
| [Oatey colle ABS jaune 473 mL](https://www.homedepot.ca/product/oatey-473-ml-abs-cement-yellow-c-/1000118514) | 1 per 2–3 racks | downpipe, horizontal line, tie-in; ~6 for 14 racks |

## Total

| Block | $ CA / tray | $ CA / rack |
|---|---|---|
| Trays + port kits | ~113 | |
| Fill connection | | ~26 |
| Fill drops | ~3 | |
| Drain drops | ~66 | |
| Overflow drops | ~3 | |
| Downpipe tees + branches | ~24 | ~16 |
| Tray shims | | ~7 |
| Horizontal line | | ~32 |
| Collector tie-in | | ~17 |
| ABS cement | | ~7 |
| **Rack water** | **~209** | **~105** |

Rack = ~209 × trays + ~105 (5 trays: ~1 150).
