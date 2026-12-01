# Farm three-phase service: design

Meets `requirements.md`. Site facts: `site.md`. Rough estimates, Dec 1, 2026.

### Load inventory

kW. Source: "Calcul Électricité 2026" sheet (outdated) plus owner's notes. Estimates and allowances are marked.

| Load | Volts | Now | Planned | Note |
| --- | ---: | ---: | ---: | --- |
| Grow racks, prop house | 120 | 24.0 | 48.0 | 20 → 40 racks × 10 A (generous; 30+ planned). 120 V confirmed, fed from a 600 → 120/208 V transformer |
| Greenhouse LED, tomatoes (120×108 ft, ≈ 1,204 m²) | 347 | 11.7 | 170.0 | 386 µmol/m²/s at 2.8 µmol/J = 138 W/m², or 166 kW, rounded to 170 kW with driver and wiring allowance. Includes today's 12 kW. New fixtures: 347–480 V drivers |
| Other lighting | 120 | 1.5 | 1.5 | Garage, grafting, packing, water room |
| Nursery heat (17×27 lean-to) | 240/600 | 10.0 | 20.0 | Full electric. Estimated loss 12 kW, so 20 kW is generous; the 200k BTU/h (59 kW) propane looks oversized |
| Other electric heat | 120/240 | 5.8 | 5.8 | Garage, grafting room (2), water room |
| Greenhouse electric heat | 600 | 0 | 175.0 | Sized to fit 600 A. Stage 1 of heating; propane adds on top in stage 2 |
| Water heater, water room | 240 | 4.4 | 4.4 | |
| Motors, fans, pumps, AC, tools | 120/240 | 33.3 | 33.3 | Includes greenhouse furnace blowers (2 duct blowers), cold-room AC (240 V), spinners, roof motors |
| Total connected | | 90.7 | 458.0 | |
| Estimated demand | | 84 | 451 | See below |

Nursery heat assumption: about 91 m² of 16 mm twin-wall polycarbonate (U about 2.4 W/m²·K), 18 °C inside vs −25 °C design for Quebec City, plus 20% for air leakage. The offices and the CoolBot have no lines in the sheet, so they need nameplates.

### Greenhouse assumptions: LED and heat

Main inputs behind the two biggest loads. Change any of these and the service size moves.

| LED assumption | Value |
| --- | ---: |
| Growing area | 120 × 108 ft ≈ 1,204 m² |
| Crop target (tomatoes) | 25 mol/m²/day from the LEDs alone, even on the darkest day |
| Design day | Overcast winter solstice in Quebec City, sun ≈ 0 |
| Sunny days | The sun adds a few mol/m²/day on top; a dimmable control can trim the LEDs then |
| Light intensity at canopy | 386 µmol/m²/s |
| Photoperiod | 18 h, on through the night in winter, off about 10:00–16:00 |
| LED delivered by lights | 25 mol/m²/day (no sun credit on the design day) |
| LED heat | All 170 kW ends up as heat in the greenhouse |
| Fixture efficacy | 2.8 µmol/J |
| Power density | ≈ 138 W/m² |
| Greenhouse LED load | ≈ 166 kW, rounded to 170 kW with driver and wiring allowance, incl. today's 12 kW |
| Voltage | 347 V drivers on the 347/600 V service, no transformer |

$$25\ \mathrm{mol/m^2/day} \div (18\ \mathrm{h} \times 0.0036) = 386\ \mathrm{\mu mol/m^2/s}$$

| Heat assumption | Value |
| --- | ---: |
| Size | 120 × 108 ft, 11 ft to gutter, gutter-connected roof assumed |
| Glazing | Double poly, U ≈ 4 W/m²·K |
| Energy curtain | New, closed at night and on overcast cold days; cuts loss ≈ 35% when closed |
| Design temperatures | 18 °C inside, −28 °C outside (ΔT 46 K) |
| Air leakage | 0.75 air changes/h |
| Heat loss per degree | 9.6 kW/K open, 6.2 kW/K curtain closed |
| Electric heat installed | 175 kW |
| Propane | 5 × 400k BTU/h ≈ 470 kW output, stage 2 |

| Greenhouse heat loss | kW |
| --- | ---: |
| Walls 466 m² + roof 1,385 m² + gables 90 m² = 1,940 m², × 4 × 46 K | 357 |
| Air leakage, 0.75 air changes/h × 5,500 m³ | 63 |
| Perimeter and ground | 20 |
| Peak heat loss, curtain open | 440 |
| Peak heat loss, curtain closed (−35%) | 285 |
| Check: installed propane 586 kW input × 80% efficiency | 470 |


### Heating stages

No amp controller. Each greenhouse thermostat has two setpoints.

| Stage | Runs | Comes on |
| --- | --- | --- |
| 1 | Electric, up to 175 kW | Below 18 °C |
| 2 | Electric stays on + propane adds | Below 17 °C (electric can't hold) |

Curtain closed:

| Outside | Heat needed | Lights on (night) | Lights off (overcast midday) |
| ---: | ---: | --- | --- |
| 0 °C | 112 kW | Lights alone | Stage 1, 112 kW |
| −10 °C | 174 kW | Stage 1, 4 kW | Stage 1, at its limit |
| −18 °C | 223 kW | Stage 1, 53 kW | Stage 2, propane ≈ 50 kW |
| −28 °C | 285 kW | Stage 1, 115 kW | Stage 2, propane ≈ 110 kW |

Lights on = 170 kW of LED heat + electric. Sunny midday: curtain open, sun heats.

### Demand estimate

Worst case, everything on at once: lights, heat and the water heater at 100%, motors and other loads at 80%. No controller limits it.

| Load | kVA | A at 600 V |
| --- | ---: | ---: |
| Everything except greenhouse heat | 276 | 265 |
| Greenhouse electric heat | 175 | 168 |
| Future 200 A, 240 V barn panel (spare) | 48 | 46 |
| **Total** | **499** | **480** |
| 600 A at 80% continuous | 499 | 480 |

Formula: kVA = √3 × 600 V × A ÷ 1,000.

### Recommended service

- **Service:** 347/600 V three-phase wye, 600 A (owner's limit)
- **Fit:** All loads at once + a future 200 A barn panel = 480 A, right at the 80% line. No spare beyond that panel
- **Heat:** 175 kW electric is the most that fits. Propane stays in service as stage 2
- **Lights:** Buy 347–480 V LED drivers, wired at 347 V line-to-neutral and balanced across the phases, so lights need no transformer. Heaters run at 600 V
- **Needs:** Two step-downs: 112.5 kVA 600 → 120/240 V in the barn (existing panel plus a new 200 A panel), and 75 kVA 600 → 120/208 V for the 120 V racks
- **Rate impact:** About 450 kW of winter demand puts the farm on a business rate with demand charges (likely M). HQ's additional-electricity option for grow lights and heat cuts the cost, but it needs the loads to drop during peak periods (about 5 h, mostly winter). Keeping the propane working covers those periods

600 A sits at the bottom of HQ's pad-mount range (600 A up to 6,000 A at 347/600 V on a 25 kV line), so the farm still builds the pad, conduits and civil work. Ask HQ to requote at 600 A. Source: https://www.hydroquebec.com/data/documents-donnees/pdf/livre-vert.pdf (section 4.3).

### Distribution concept

```
Hydro-Québec 3-ph line
  At property line, ~$14k to connect
  └── Main 600 V switchboard
        600 A, metering
        ├── Greenhouse panel 600 V
        │     175 kW heat, 170 kW LED at 347 V. 50 ft feeder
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
```

Moving the big loads (racks, heat, greenhouse) onto new panels frees breakers in the existing panel. The greenhouse is only about 50 ft from the main switchboard, so its feeder is short and cheap. The electrician should confirm.

#### Barn panel

Rough installed estimates in CAD, transformer included. Not quotes.

| Option | Transformer | Cost | Verdict |
| --- | ---: | ---: | --- |
| (a) Keep existing 200 A, add new 200 A, both 120/240 V | 400 A × 240 V = 96 kVA → 112.5 kVA, 1-ph | $17k–26k | Simple, no rewiring. 120/240 V only |
| (b) Replace with one 400 A panel at 120/240 V | 112.5 kVA, 1-ph (or 150 kVA at 120/208 V 3-ph) | $22k–35k | Every circuit re-landed, a day without power. 208 V would weaken 240 V heaters and the water heater |
| **(c) 400 A 347/600 V barn panel + (a) behind it** (recommended) | 112.5 kVA, 1-ph | $27k–44k | Recommended |

Recommendation (c): a 400 A 347/600 V barn panel takes future three-phase motors, heaters and lights directly, with no transformer. Behind it, a 112.5 kVA transformer feeds the existing 200 A panel untouched plus a new 200 A 120/240 V panel for future 120 V and 240 V circuits. It costs a little more, but nothing in the barn gets redone later. Barn growth is limited to the new 200 A panel; the 600 A service has no other spare.

### Worst-case transformer costs

Rough estimates in CAD, assuming the farm pays for every transformer. Not quotes.

| Item | Unit | Installed |
| --- | ---: | ---: |
| HQ pad-mount, 750 kVA, 25 kV → 347/600 V | $35k–60k | $65k–110k |
| Step-down 112.5 kVA, 600 → 120/240 V (barn) | $8k–12k | $14k–20k |
| Step-down 75 kVA, 600 → 120/208 V (racks) | $5k–8k | $10k–15k |
| Worst case, all three |  | $90k–145k |

Unit prices are scaled from 2026 US utility bids (median about US$24k for 500 kVA, https://hubstake.io/grid/transformers/500-kva-three-phase-pad), a US supplier listing (US$26k–47k for 500 kVA, https://bearpowersolutions.com/product/500-kva-three-phase-pad-mount-transformer/) and Canadian distributor prices for 75 kVA (about $5k, https://www.lumen.ca). Installed figures add the pad, primary cable, terminations and crane. Lead times run 12–20 weeks. HQ's standard has HQ owning pad-mount transformers, so the likely case is pad and civil only ($15k–40k). Triphasé may cover part of the HQ side; the step-down transformer is likely not eligible.

### Subsidies to line up first

- **First — Three-phase grid access program (Triphasé):** 75% up to $250k for a line extension, 50% up to $25k for a connection. Apply before spending: costs within 30 days of filing are not eligible. Runs to Mar 31, 2027. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-acces-reseau-triphase
- **Before — ÉcoPerformance, electric heat for greenhouses:** 75% up to $100k per greenhouse when converting from propane. https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/energie/reussir-ses-projets-transition-energetique/aide-financiere/programme-ecoperformance/projets-implantation-simple/installation-systeme-chauffage-electricite-serre
- **Before — MAPAQ greenhouse initiative (ISER):** 50% up to $50k for fixed equipment and modernization. Claim by Feb 15, 2027. https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/programmes/developpement-serres-grands-tunnels/PG_initiative-ministerielle-dev-serres-grands-tunnels-ISER_MAPAQ.pdf
- **After — HQ Solutions efficaces, Agricultural:** horticultural LED up to 75% of cost. Approved fixtures only, filed through OSE after install. https://www.hydroquebec.com/affaires/economies-energie-entreprise/solutions-efficaces/entreprises-agricoles/eclairage-DEL.html
- **Rate — HQ additional-electricity option for growing plants** (grow lights and heat, 50 kW minimum). https://www.hydroquebec.com/affaires/espace-clients/tarifs/option-electricite-additionnelle-vegetaux.html

Triphasé and ÉcoPerformance files are already open (done by owner as of Nov 19, 2026). Effect of the bigger plan: the LED grant (75% of cost) grows slightly with the higher fixture count. The ÉcoPerformance heat grant stays capped at $100k per greenhouse and is based on propane litres displaced, and with the curtain, propane runs only on overcast midday cold snaps, so most propane is displaced. Triphasé stays capped at $25k for a connection.

### Next steps

1. **Done: Email Hydro-Québec Triphasé** — Availability and extension estimate requested, file number obtained
2. **Done: File Triphasé and ÉcoPerformance** — Filed before signing any contract or ordering equipment
3. **Done: Electrician site visit and quote** — Electrician has seen the site
4. **Permit, HQ connection request, install** — Electrician declares the work. LED rebates claimed through OSE after install
