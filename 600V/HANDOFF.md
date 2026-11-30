# 600V Project: handoff

Self-contained handoff so another agent can take over Guillaume Lambert's farm three-phase (600 V) electrical project. Written 30 November 2026 (America/Toronto). The plan Page is the current source of truth for loads and service sizing. Conversation memory at `/bot/workstream/600v-project` still holds the pre–23 November LED figures (150 kW, demand about 700 kVA / 675 A, design target about 980 kVA) and should be updated to the numbers in this document and on the Page.

---

## Purpose and role

This bot, named **600V Project**, acts as Guillaume Lambert's project engineer for adding three-phase ("tri-phasé") electrical service at his farm in the Quebec City area. Guillaume also works in marketing at Orisha and runs 40hr Farmer (grower consulting and greenhouse tomato production).

The deliverable is a **rough plan he can give his electrician** to prepare — not a stamped design. A CMEQ-licensed master electrician (and an engineer if required) must design, calculate loads, and sign the permit under the *Code de construction du Québec*, chapitre V, Électricité.

Working preferences he stated on 19 November 2026:

- Keep the plan rough, simple, and to the point; refine it together iteratively.
- Plan everything for the ideal and be generous, including LED and electric heat, because grants are available and now is the time to invest.
- Size the service so it never has to be redone. That is why the recommendation moved from 600 A to 800 A and then to the 1,200 A maximum the electrician said the site can take.
- For the transformer supplier, assume the worst (the farm pays for every transformer) until Hydro-Québec confirms otherwise.

---

## Site facts

All of the following were confirmed by Guillaume unless marked otherwise.

- **Location:** Farm in the Quebec City area. Year-round tomato production is the planned use of the greenhouse.
- **Existing service:** 200 A, 120/240 V single-phase panel, already in the barn, no free slots, about 500 A of breakers connected. Guillaume's outdated sheet ("Calcul Électricité 2026") totals 447 A connected. Conservative demand today is about 84 kW, or 350 A at 240 V — past the panel rating at peak, workable only because of diversity, with no room to add anything.
- **Hydro-Québec:** A three-phase line is already at the property line (no line extension). HQ quoted about $14k to connect the three-phase panel (about $7k after the Triphasé 50% connection subsidy). That quote likely assumes a smaller service than 1,200 A and needs a requote. Who supplies the pad-mount transformer is unknown; the plan assumes the farm pays until HQ answers.
- **Greenhouse:** 120 × 108 ft (≈ 1,204 m²), double poly, 11 ft under gutter, no energy curtain yet, about 50 ft from the main switchboard. Current greenhouse LEDs are 100–277 V (about 11.7–12 kW in the inventory; originally described as "50 amp of LED"). New fixtures should be 347–480 V drivers, wired at 347 V line-to-neutral.
- **Greenhouse propane:** 5 × 400k BTU/h (two with blowers to build pressure for a duct). Kept as emergency backup and for HQ peak periods, not as the primary heat once electric heat is installed.
- **Nursery / prop house:** 17 × 27 ft, 16 mm polycarbonate lean-to. Propane heater about 200k BTU/h (59 kW); the plan's estimated loss is 12 kW, so that heater looks oversized and still needs confirmation. Electric heat is planned at a generous 20 kW.
- **Grow racks:** 120 V fixtures (confirmed). 20 racks now at 10 A each (24 kW); Guillaume planned to go to at least 30, and the plan sizes generously at 40 racks × 10 A = 48 kW, fed from a 75 kVA 600 → 120/208 V transformer.
- **Barn:** 10 × 100 ft insulated water room with a heater and a water heater (4.4 kW). Cold storage with an AC (240 V) plus a CoolBot (nameplate still needed). Two office rooms (nameplates still needed). Other electric heat about 5.8 kW (garage, two grafting-room heaters, water room) — Guillaume originally mentioned two 5 kW electrical heaters. Motors, fans, pumps, AC, and tools about 33.3 kW, including two greenhouse furnace / duct blowers, cold-room AC, spinners, and roof motors.
- **Other lighting:** About 1.5 kW (garage, grafting, packing, water room).

---

## Decision log (chronological)

Dates are America/Toronto. Load and service numbers below are historical snapshots; only the figures in [Full plan](#full-plan) (and on the Page) are current.

### 19 November 2026 — project start and first plan

Guillaume created this bot and asked for a rough plan for three-phase service, with spare capacity, because everything is heavily subsidized. He pointed to an outdated Google Sheet equipment list and described the barn water room, cold storage, offices, racks, nursery, and greenhouse loads.

The first recommendation was **600 A at 347/600 V** (about 466 kVA continuous), with roughly 100 kW of greenhouse LED and 150 kW of electric heat. Deliverables were kept rough and simple, as he asked.

He then said steps 1–3 were already done: Hydro-Québec had been contacted about Triphasé, the Triphasé and ÉcoPerformance files were opened, and the electrician had visited the site. HQ's connection quote was about $14k, with the three-phase line already at the property line.

He added site voltages and equipment details (racks 120 V; current greenhouse LED 100–277 V, with intent to buy three-phase LED if better; cold-room AC 240 V; propane sizes; greenhouse envelope and 50 ft feeder; transformer supplier unknown — assume the worst).

### 19 November 2026 — "never redo it": 600 A or 800 A

Guillaume asked to go for **600 or 800 A** so the service would never have to be redone. The plan moved to **800 A** (about 400 kW demand / 565 kVA in that draft; 220 kW electric heat with propane as secondary on the coldest nights). An 800 A service requires a Hydro-Québec pad-mount station under the *Livre vert*. Extra cost versus a smaller service was then estimated at about $25k–60k, or worst case $80k–140k if the farm supplies the transformers.

### 19 November 2026 — demand-factor correction

Guillaume asked: he calculated 447 A before the additions, so why did the plan sum demand at 333 A? Earlier drafts had used lighter demand factors (motors and other loads at 60%). The plan was changed to count conservatively, close to connected load: lights, heat, and the water heater at 100%, motors and other loads at 80%. That approach is still in the current plan.

### 19 November 2026 — tomato LED math, then "plan for the ideal"

Guillaume asked how many LED amps the 120 × 108 ft greenhouse needed for tomatoes, how many mol/day the LEDs would deliver, and how much electrical heat to recommend for year-round growing with propane as a secondary heater on the coldest nights. He then said **"plan everything for the ideal"**, **"be generous, we have grants"**, and **"same for electrical heat"**, and asked for a section explaining the main LED and heat assumptions.

LED sizing moved from a placeholder to a tomato DLI calculation. The mid-project figures (still in workstream memory, now superseded) were about **150 kW** at 350 µmol/m²/s, 18 h, 2.9 µmol/J, giving about 22.7 mol/day from the LEDs plus 3–8 mol from the sun, or 26–31 mol/day in December–January.

Electric heat was sized at **440 kW = 100% of estimated peak** heat loss (envelope 357 kW + air leakage 63 kW + ground 20 kW). Propane (5 × 400k BTU/h, about 470 kW output at 80% efficiency) was kept only as emergency backup and for Hydro-Québec peak periods.

He also asked for a section explaining those LED and heat assumptions; that section is on the Page.

### 19 November 2026 — electrician's 1,200 A maximum

Guillaume reported that the electrician said the site can go up to **1,200 A at 600 V**. Combined with the ideal/generous loads (then about 700 kVA / 675 A demand, design target about 980 kVA with 40% headroom), the recommendation became **1,200 A at 347/600 V**, the maximum the electrician said the site can take. 800 A (665 kVA continuous) cannot carry the ideal loads.

### 19 November 2026 — barn panel

Guillaume asked to add a new 200 A panel or replace the current one with a 400 A panel for future barn projects, because the current 200 A is full. He later confirmed **"the 200 A panel is already in the barn."**

Three options were compared. The recommended option is **(c)**: a new 400 A 347/600 V barn panel next to the existing panel, with a 112.5 kVA 600 → 120/240 V transformer feeding the existing 200 A panel (left untouched) plus a new 200 A 120/240 V panel for future 120/240 V circuits. Rough installed estimate $27k–44k. Barn growth comes out of spare service capacity; it does not change the service size.

### 23 November 2026 — voice call: payback, then 25 mol solstice LED target

On a voice call, Guillaume asked for a simple payback on adding supplemental LED lighting together with electrical heating, using the loads, costs, and Hydro-Québec rate context already in the plan. **Payback could not be calculated honestly.** The plan sizes the equipment (then 150 kW LED and 440 kW heat; electrical-side costs for transformers, barn panel, the extra for 1,200 A, and HQ's ~$14k connection) but has no LED fixture or electric heater prices, no Hydro rates in ¢/kWh, no propane price or yearly litres, no annual operating hours, and no tomato yield or price figures. The LEDs also add an electricity cost; their payback has to come from extra yield and winter sales, which the plan does not quantify. He was told what was missing, and that a clearly labelled first estimate could be researched if he wanted typical fixture/heater prices and current HQ rates.

He then asked to update greenhouse LED sizing so the target is **25 mol/m²/day delivered even on the darkest day of the year** (overcast winter solstice in Quebec, sun ≈ 0 through double poly), using about **2.8 µmol/J**, and to update downstream service numbers.

New LED figure: **about 170 kW** (386 µmol/m²/s over 18 h at 2.8 µmol/J ≈ 138 W/m² × ≈ 1,204 m² ≈ 166 kW, rounded to 170 kW with driver and wiring allowance). Connected load about **723 kW**. Demand about **720 kVA**, or about **695 A** at 600 V three-phase. The 40% headroom design target became about **1,010 kVA**. The 1,200 A service is rated about **1,000 kVA continuous**, so it sits **right at that line**, with about **280 kVA** spare above the new demand (a first pass on the call incorrectly cited about 530 kVA of headroom against nameplate rather than the 80% continuous rating; that was corrected). The 1,500 kVA pad-mount, barn setup, and transformer cost ranges did not change. The LED grant grows slightly with more fixtures; ÉcoPerformance heat remains capped at $100k per greenhouse.

The call dropped before a yield question could be fully answered there. The follow-up was sent in chat (see [Q&A](#qa-answered-on-the-23-november-2026-call)). The plan Page was then updated to these LED and demand figures. The Page title block still says "Draft, Nov 19, 2026," and the questions section still says "Status as of Nov 19, 2026," but the load table, assumption tables, demand, and recommended-service numbers reflect the 23 November update.

---

## Q&A answered on the 23 November 2026 call

### Can you calculate the payback for supplemental LED plus electric heat?

**Not with the information in the plan.** Estimated capital cost for LED fixtures and electric heaters is missing (no fixture quote, model, or unit prices; no heater quote). The electrical-side costs that *are* in the plan (transformers, barn panel option (c), incremental 1,200 A switchgear/conductors/pad, HQ ~$14k connection) are not a complete project capital cost.

Estimated annual energy cost savings or operating-cost delta versus the current setup also cannot be computed: the plan has no Hydro-Québec energy or demand rates in ¢/kWh or $/kW, no last-12-months bills, no propane price or yearly litres, and no hours-per-year for lights or heat. LEDs will add electricity cost; payback depends on extra tomato yield and winter sales, and the plan has no yield (kg/m²) or price-per-pound figures.

To get a real number, the next agent needs the last 12 months of Hydro and propane bills, a fixture quote or model, heater pricing, and expected extra yield and price. Alternatively, the owner can authorize a clearly labelled first estimate based on researched typical fixture and heater prices and current Hydro-Québec rates.

### If we go to 25 mol/m²/day from the LEDs, how much more yield can we expect?

Rule-of-thumb only, **not a forecast for this farm**: roughly **5–8% more tomatoes during the dark months**, but only about **2–4% over the full year**. The research rule of thumb used was that each 1% more light gives about 0.7–1% more tomato yield. The 25 mol target is about 10% more LED light than the previous 22.7 mol from the LEDs. Returns get smaller above about 25–30 mol/day, and from spring to fall the sun covers most of what the plants need. Guillaume's own yields per square metre would make this sharper.

---

## Open items / next steps

### Still needed from Guillaume or the electrician

- **Hydro-Québec requote at 1,200 A** and confirmation of who supplies the pad-mount transformer. Until HQ answers, assume the farm pays (worst-case transformer budget $125k–205k installed for the 1,500 kVA pad-mount plus two step-downs; likely case if HQ owns the pad-mount is pad and civil only, $15k–40k). The existing ~$14k connection quote likely assumes a smaller service.
- **Last 12 months of Hydro-Québec bills**, with peak kW if shown. Also needed for any payback or rate-class check (the plan expects a business rate with demand charges, likely Rate M, plus the additional-electricity option for growing plants).
- **Nameplates** for the offices, the CoolBot, and LED drivers (and any other loads missing from the outdated sheet).
- **Building distances** and where the main switchboard and a pad would go. Greenhouse-to-switchboard is about 50 ft; other runs are not confirmed.
- **Overhead or underground** service — still open.
- **Confirm nursery propane sizing.** Estimated loss is 12 kW; the 200k BTU/h (59 kW) unit looks oversized.

### Payback inputs (requested 23 November, still missing)

- LED fixture quote or model and unit prices.
- Electric heater quote or typical installed $/kW.
- Hydro energy and demand rates, propane price and yearly litres, and annual operating hours for lights and heat.
- Expected extra tomato yield and selling price, if payback is to include revenue.

### Flags to carry forward in the plan itself

- **1,000 vs 1,010 kVA borderline:** 1,200 A at 80% continuous is about 1,000 kVA. The design target with 40% headroom on ~720 kVA demand is about 1,010 kVA. The Page says the service "sits right at the line." This is tight; do not describe 1,200 A as comfortably over the target. An energy curtain (not installed) would cut peak heat 30–40%, to about 265–310 kW, and would widen the margin.
- **12 kW vs 11.7 kW inconsistency:** the load inventory shows today's greenhouse LED as **11.7 kW** in the "Now" column, while the note and the LED-assumption table say the 170 kW figure "includes today's **12 kW**." Minor; pick one figure when cleaning the Page.
- **716 vs 720 kVA:** the load table's "Estimated demand" row is **716**; the demand-estimate and recommended-service prose use **about 720 kVA**. Same order of magnitude; keep them consistent when editing.
- **Page dates:** the Page summary and the questions section still say 19 November 2026, but LED and demand numbers were updated on 23 November 2026.
- **Workstream memory** at `/bot/workstream/600v-project` is stale on LED (150 kW) and demand (700 kVA / 675 A, target 980 kVA). Update it to 170 kW, ~720 kVA / ~695 A, target ~1,010 kVA, 280 kVA spare.

### Next project step (from the Page)

Permit, HQ connection request, and install remain. The electrician declares the work. LED rebates are claimed through OSE after install. Do not treat Triphasé or ÉcoPerformance as still to be filed: those files were opened by 19 November 2026. Remind the owner that costs within 30 days of a Triphasé filing are ineligible, and that the Triphasé program runs to 31 March 2027. MAPAQ ISER claims are due by 15 February 2027.

A Hydro-Québec requote email at 1,200 A was offered earlier as a draft (not sent). It has not been drafted or sent.

---

## Key links

- **Plan Page (source of truth):** [Farm three-phase service: preliminary plan for the electrician](https://cursor.com/canvas/store-29ef4a2b-0458-4b06-bb80-0a9f0a41f828/db7a129f-acef-4839-98ef-c985dc06409f) — canvas_id `db7a129f-acef-4839-98ef-c985dc06409f`, store `store-29ef4a2b-0458-4b06-bb80-0a9f0a41f828`.
- **Outdated equipment list (Guillaume's sheet):** [Calcul Électricité 2026](https://docs.google.com/spreadsheets/d/12Cq3PffXiaNmmCrnEDeEbQ4DxL8aS2a4cRKuefguV_A) (`gid=0`). Use only as background; the Page inventory supersedes it.
- **Hydro-Québec *Livre vert*** (pad-mount rules, section 4.3): https://www.hydroquebec.com/data/documents-donnees/pdf/livre-vert.pdf
- **Triphasé (three-phase grid access):** 75% up to $250k for a line extension, 50% up to $25k for a connection. Apply before spending; costs within 30 days of filing are not eligible. Runs to 31 March 2027. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-acces-reseau-triphase
- **ÉcoPerformance, electric heat for greenhouses:** 75% up to $100k per greenhouse when converting from propane. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-ecoperformance/projets-implantation-simple/installation-systeme-chauffage-electricite-serre
- **MAPAQ ISER:** 50% up to $50k for fixed equipment and modernization. Claim by 15 February 2027. https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/programmes/developpement-serres-grands-tunnels/PG_initiative-ministerielle-dev-serres-grands-tunnels-ISER_MAPAQ.pdf
- **HQ Solutions efficaces, horticultural LED:** up to 75% of cost, approved fixtures only, filed through OSE after install. https://www.hydroquebec.com/affaires/economies-energie-entreprise/solutions-efficaces/entreprises-agricoles/eclairage-DEL.html
- **HQ additional-electricity option for growing plants** (grow lights and heat, 50 kW minimum): https://www.hydroquebec.com/affaires/espace-clients/tarifs/option-electricite-additionnelle-vegetaux.html
- **Transformer price sources cited in the plan:** https://hubstake.io/grid/transformers/500-kva-three-phase-pad ; https://bearpowersolutions.com/product/500-kva-three-phase-pad-mount-transformer/ ; https://www.lumen.ca

Memory paths: `/bot/workstream/600v-project`, `/bot/place/guillaume-s-farm`.

---

## Full plan

Faithful Markdown conversion of the plan Page as read on 30 November 2026. Title on the Page: "Farm three-phase service: preliminary plan for the electrician." Summary: "Rough sizing for the ideal, fully electric, year-round setup: today's load, planned load, the service we recommend, the subsidies to file first, and what is still missing. Draft, Nov 19, 2026."

> **Preliminary planning only.** Figures are estimates from an outdated equipment list and the owner's notes. The design, load calculation and permit must be done and signed by a CMEQ-licensed master electrician (and an engineer if required) under the Code de construction, chapitre V, Électricité.

### Current situation

200 A, 120/240 V single-phase panel, no free slots, about 500 A of breakers connected. Guillaume's sheet totals 447 A connected. Counted conservatively, demand today is about 84 kW, or 350 A at 240 V, so the panel runs well past its rating at peak. That only works because of diversity, and it leaves no room to add anything.

### Load inventory

kW. Source: "Calcul Électricité 2026" sheet (outdated) plus owner's notes. Estimates and allowances are marked.

| Load | Volts | Now | Planned | Note |
| --- | ---: | ---: | ---: | --- |
| Grow racks, prop house | 120 | 24.0 | 48.0 | 20 → 40 racks × 10 A (generous; 30+ planned). 120 V confirmed, fed from a 600 → 120/208 V transformer |
| Greenhouse LED, tomatoes (120×108 ft, ≈ 1,204 m²) | 347 | 11.7 | 170.0 | 386 µmol/m²/s at 2.8 µmol/J = 138 W/m², or 166 kW, rounded to 170 kW with driver and wiring allowance. Includes today's 12 kW. New fixtures: 347–480 V drivers |
| Other lighting | 120 | 1.5 | 1.5 | Garage, grafting, packing, water room |
| Nursery heat (17×27 lean-to) | 240/600 | 10.0 | 20.0 | Full electric. Estimated loss 12 kW, so 20 kW is generous; the 200k BTU/h (59 kW) propane looks oversized |
| Other electric heat | 120/240 | 5.8 | 5.8 | Garage, grafting room (2), water room |
| Greenhouse electric heat | 600 | 0 | 440.0 | **Warning:** 100% of the 440 kW peak. Propane (5 × 400k BTU/h) kept only as emergency backup |
| Water heater, water room | 240 | 4.4 | 4.4 | |
| Motors, fans, pumps, AC, tools | 120/240 | 33.3 | 33.3 | Includes greenhouse furnace blowers (2 duct blowers), cold-room AC (240 V), spinners, roof motors |
| Total connected | | 90.7 | 723.0 | |
| Estimated demand | | 84 | 716 | See below |

Nursery heat assumption: about 91 m² of 16 mm twin-wall polycarbonate (U about 2.4 W/m²·K), 18 °C inside vs −25 °C design for Quebec City, plus 20% for air leakage. The offices and the CoolBot have no lines in the sheet, so they need nameplates.

### Greenhouse assumptions: LED and electric heat

Main inputs behind the two biggest loads. Change any of these and the service size moves.

| LED assumption | Value |
| --- | ---: |
| Growing area | 120 × 108 ft ≈ 1,204 m² |
| Crop target (tomatoes) | 25 mol/m²/day from the LEDs alone, even on the darkest day |
| Design day | Overcast winter solstice in Quebec City, sun ≈ 0 |
| Sunny days | The sun adds a few mol/m²/day on top; a dimmable control can trim the LEDs then |
| Light intensity at canopy | 386 µmol/m²/s |
| Photoperiod | 18 h |
| LED delivered by lights | 25 mol/m²/day (no sun credit on the design day) |
| Fixture efficacy | 2.8 µmol/J |
| Power density | ≈ 138 W/m² |
| Greenhouse LED load | ≈ 166 kW, rounded to 170 kW with driver and wiring allowance, incl. today's 12 kW |
| Voltage | 347 V drivers on the 347/600 V service, no transformer |

$$25\ \mathrm{mol/m^2/day} \div (18\ \mathrm{h} \times 0.0036) = 386\ \mathrm{\mu mol/m^2/s}$$

| Heat assumption | Value |
| --- | ---: |
| Size | 120 × 108 ft, 11 ft to gutter, gutter-connected roof assumed |
| Glazing | Double poly, U ≈ 4 W/m²·K |
| Energy curtain | None (yet) |
| Design temperatures | 18 °C inside, −28 °C outside (ΔT 46 K) |
| Air leakage | 0.75 air changes/h |
| LED heat credit | Not counted (lights may be off on the coldest hour) |
| Electric heat installed | 440 kW = 100% of peak |
| Propane | 5 × 400k BTU/h kept as emergency backup and for HQ peak periods |

| Greenhouse heat loss | kW |
| --- | ---: |
| Walls 466 m² + roof 1,385 m² + gables 90 m² = 1,940 m², × 4 × 46 K | 357 |
| Air leakage, 0.75 air changes/h × 5,500 m³ | 63 |
| Perimeter and ground | 20 |
| Peak heat loss | 440 |
| Check: installed propane 586 kW input × 80% efficiency | 470 |

The installed propane matches the estimate. An energy curtain would cut the peak 30–40%, to about 265–310 kW, which would leave the 440 kW of electric heat with a wide margin.

### Demand estimate

Counted conservatively, close to connected load: lights, heat and the water heater at 100%, motors and other loads at 80% (earlier drafts used 60%). That gives about 720 kVA, or about 695 A at 600 V. Adding 40% headroom brings the design target to about 1,010 kVA. That is generous, because the LEDs also heat the greenhouse.

### Recommended service

- **Recommended:** 347/600 V three-phase wye, 1,200 A, the maximum the electrician says the site can take
- **Why:** 800 A (665 kVA continuous) cannot carry the ideal loads (about 720 kVA, 55 kVA short). 1,200 A carries them with about 280 kVA spare and sits right at the 1,010 kVA target
- **Lights:** Buy 347–480 V LED drivers, wired at 347 V line-to-neutral and balanced across the phases, so lights need no transformer. Heaters run at 600 V
- **Needs:** Two step-downs: 112.5 kVA 600 → 120/240 V in the barn (existing panel plus a new 200 A panel), and 75 kVA 600 → 120/208 V for the 120 V racks
- **Rate impact:** About 720 kW of winter demand puts the farm on a business rate with demand charges (likely M). HQ's additional-electricity option for grow lights and heat cuts the cost, but it needs the loads to drop during peak periods (about 5 h, mostly winter). Keeping the propane working covers those periods

|  | 800 A | 1,200 A |
| --- | ---: | ---: |
| Continuous capacity (80%) | 665 kVA | 1,000 kVA |
| Left after the ideal 720 kVA | **−55 kVA (short)** | **about 280 kVA (39%)** |
| Sits at the 1,010 kVA target | **No** | **Yes, right at the line** |
| HQ supply (Livre vert) | Pad-mount station, 750 kVA class | Pad-mount station, likely 1,500 kVA class |
| Extra cost vs 800 A (rough) |  | Switchgear +$15k–30k, conductors +$5k–15k (short runs), larger pad +$10k–20k |

1,200 A costs roughly $30k–65k more than 800 A if HQ supplies the transformer. Both sizes are over 600 A, so both need an HQ pad-mount station where the farm builds the pad, conduits and civil work. HQ offers these from 600 A up to 6,000 A at 347/600 V on a 25 kV line, or up to 2,000 A on a 12.5 kV line, so 1,200 A stays in the standard low-voltage range with no customer substation. HQ's $14k connection quote likely assumes a smaller service, so ask for a requote at 1,200 A. Source: https://www.hydroquebec.com/data/documents-donnees/pdf/livre-vert.pdf (section 4.3).

### Distribution concept

```
Hydro-Québec 3-ph line
  At property line, ~$14k to connect
  └── Main 600 V switchboard
        1,200 A, metering
        ├── Greenhouse panel 600 V
        │     440 kW heat, 170 kW LED at 347 V. 50 ft feeder
        ├── Prop house / nursery panel
        │     75 kVA → 120/208 V for 40 racks; nursery heat
        ├── Barn panel 347/600 V
        │     400 A, for future 3-ph motors and heaters
        │     └── Transformer 112.5 kVA
        │           600 → 120/240 V
        │           ├── Existing 200 A panel
        │           │     Barn, water room, cold room, offices, garage
        │           └── New 200 A panel 120/240 V
        │                 Future 120/240 V projects
        └── Spare breakers  [dashed]
              Future projects
```

Moving the big loads (racks, heat, greenhouse) onto new panels frees breakers in the existing panel. The greenhouse is only about 50 ft from the main switchboard, so its feeder is short and cheap. The electrician should confirm.

#### Barn panel

Rough installed estimates in CAD, transformer included. Not quotes.

| Option | Transformer | Cost | Verdict |
| --- | ---: | ---: | --- |
| (a) Keep existing 200 A, add new 200 A, both 120/240 V | 400 A × 240 V = 96 kVA → 112.5 kVA, 1-ph | $17k–26k | Simple, no rewiring. 120/240 V only |
| (b) Replace with one 400 A panel at 120/240 V | 112.5 kVA, 1-ph (or 150 kVA at 120/208 V 3-ph) | $22k–35k | Every circuit re-landed, a day without power. 208 V would weaken 240 V heaters and the water heater |
| **(c) 400 A 347/600 V barn panel + (a) behind it** (recommended) | 112.5 kVA, 1-ph | $27k–44k | Recommended |

Recommendation (c): a 400 A 347/600 V barn panel takes future three-phase motors, heaters and lights directly, with no transformer. Behind it, a 112.5 kVA transformer feeds the existing 200 A panel untouched plus a new 200 A 120/240 V panel for future 120 V and 240 V circuits. It costs a little more, but nothing in the barn gets redone later. Barn growth comes out of the 280 kVA of spare capacity, so the service size and the 1,010 kVA target do not change.

### Worst-case transformer costs

Rough estimates in CAD, assuming the farm pays for every transformer. Not quotes.

| Item | Unit | Installed |
| --- | ---: | ---: |
| HQ pad-mount, 1,500 kVA, 25 kV → 347/600 V | $60k–100k | $100k–170k |
| Step-down 112.5 kVA, 600 → 120/240 V (barn) | $8k–12k | $14k–20k |
| Step-down 75 kVA, 600 → 120/208 V (racks) | $5k–8k | $10k–15k |
| Worst case, all three |  | $125k–205k |

Unit prices are scaled from 2026 US utility bids (median about US$24k for 500 kVA, https://hubstake.io/grid/transformers/500-kva-three-phase-pad), a US supplier listing (US$26k–47k for 500 kVA, https://bearpowersolutions.com/product/500-kva-three-phase-pad-mount-transformer/) and Canadian distributor prices for 75 kVA (about $5k, https://www.lumen.ca). Installed figures add the pad, primary cable, terminations and crane. Lead times run 12–20 weeks. HQ's standard has HQ owning pad-mount transformers, so the likely case is pad and civil only ($15k–40k). Triphasé may cover part of the HQ side; the step-down transformer is likely not eligible.

### Subsidies to line up first

- **First — Three-phase grid access program (Triphasé):** 75% up to $250k for a line extension, 50% up to $25k for a connection. Apply before spending: costs within 30 days of filing are not eligible. Runs to Mar 31, 2027. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-acces-reseau-triphase
- **Before — ÉcoPerformance, electric heat for greenhouses:** 75% up to $100k per greenhouse when converting from propane. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-ecoperformance/projets-implantation-simple/installation-systeme-chauffage-electricite-serre
- **Before — MAPAQ greenhouse initiative (ISER):** 50% up to $50k for fixed equipment and modernization. Claim by Feb 15, 2027. https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/programmes/developpement-serres-grands-tunnels/PG_initiative-ministerielle-dev-serres-grands-tunnels-ISER_MAPAQ.pdf
- **After — HQ Solutions efficaces, Agricultural:** horticultural LED up to 75% of cost. Approved fixtures only, filed through OSE after install. https://www.hydroquebec.com/affaires/economies-energie-entreprise/solutions-efficaces/entreprises-agricoles/eclairage-DEL.html
- **Rate — HQ additional-electricity option for growing plants** (grow lights and heat, 50 kW minimum). https://www.hydroquebec.com/affaires/espace-clients/tarifs/option-electricite-additionnelle-vegetaux.html

Triphasé and ÉcoPerformance files are already open (done by owner as of Nov 19, 2026). Effect of the bigger plan: the LED grant (75% of cost) grows slightly with the higher fixture count. The ÉcoPerformance heat grant stays capped at $100k per greenhouse and is based on propane litres displaced, so going to 440 kW does not raise it. Triphasé stays capped at $25k for a connection.

### Questions and info still needed

Status as of Nov 19, 2026.

- [x] Three-phase availability — At the property line; HQ quoted about $14k to connect, about $7k after Triphasé
- [x] Rack fixture voltage — 120 V
- [x] Greenhouse LED voltage — 100–277 V today; 347 V drivers for new fixtures
- [x] Cold-room AC voltage — 240 V
- [x] Propane heaters — Nursery 200k BTU/h; greenhouse 5 × 400k BTU/h, 2 with duct blowers
- [x] Greenhouse envelope — 120×108 ft, double poly, 11 ft gutter, no curtain
- [x] Greenhouse to main switchboard — About 50 ft
- [ ] Last 12 months of Hydro bills, with peak kW if shown
- [ ] Office loads and the CoolBot nameplate
- [ ] Other building distances, and where the main switchboard and a pad would go
- [x] Maximum service size for the site — Electrician: up to 1,200 A at 600 V
- [ ] Hydro-Québec: requote at 1,200 A (pad-mount); confirm HQ supplies the transformer — Assume the farm pays until HQ answers

### Next steps

1. **Done: Email Hydro-Québec Triphasé** — Availability and extension estimate requested, file number obtained
2. **Done: File Triphasé and ÉcoPerformance** — Filed before signing any contract or ordering equipment
3. **Done: Electrician site visit and quote** — Electrician has seen the site
4. **Permit, HQ connection request, install** — Electrician declares the work. LED rebates claimed through OSE after install
