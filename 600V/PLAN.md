# Farm three-phase service: preliminary plan for the electrician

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
