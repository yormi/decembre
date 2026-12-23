# Problem log — design

A farm-wide log of things to fix, pinned on a map of Ferme Décembre.
Lives in the Décembre app, "Problèmes" tab, admin mode only. Screen behavior: `user-stories.md`.


## Why it exists

1. **Nothing to remember.** When we build something, the small details go in the log. Nobody has to carry them or feel rushed.
2. **The farm never slowly decays.** The team notes problems as they see them, and the number of open problems stays low and steady. Never perfect, never accumulating.

**Urgent problems are not logged.** They get fixed right away.


## Logging a problem

Anyone on the team, from their phone.

1. **Signaler** → choose the map: **Grange** or **Serre**.
2. Tap the spot → a pin drops.
3. Describe the problem out loud; the words appear on screen while talking.
4. Optional: add a photo with a finger pointing at the problem.
5. Save → stamped with the time.
6. The app transcribes the voice note, then writes a short title and up to 5 main points.

Nothing to type, no priority.


## Closing a problem

- **À régler** → open a problem → title, then main points; photo below, voice note as a small link, full transcript folded
- **Marquer réglé** (or the check in the list) → the problem leaves the list; the time is stamped; « Annuler » for a few seconds
- No photo, no note
- Solved problems stay in a folded **Réglés** list and can be reopened


## Weekly rhythm

One fixed weekly slot to fix what is in the log, instead of fixing things the moment they're spotted.


## Numbers on the screen

| Number | Meaning | Good direction |
|---|---|---|
| À régler | Open problems, both maps | Low |
| Signalés cette semaine | Logged since Monday | High: the team is looking |

Read them together:

| | Few logged | Many logged |
|---|---|---|
| **Few open** | Warning: probably nobody is reporting | Ideal: problems found and fixed |
| **Many open** | Worst case: fix the logging culture first, then the backlog | Fixing can't keep up: more time in the weekly slot |


## Making logging feel like a win

- **Celebrate detection.** Problems logged is a good score, not a bad one.
- **Credit the finder, never blame.** The app shows who spotted a problem, never who caused it.
- **Lead by example.** Guillaume and Jordane log a lot, including their own mistakes.


## Maps

Illustrated top view, beds as plain pale strips, one color per crop (winter and summer tomatoes differ), to scale in feet, as large as the screen allows, with zoom. Drawn in `maps.js`.


### Greenhouse (Serre)

- 108 ft east–west × 120 ft north–south; 4 bays of 30 ft, Bay 1 north → Bay 4 south

| Area | Crop | Bed spacing, centre to centre |
|---|---|---|
| Bay 1 + first 12 ft of Bay 2 | Winter tomatoes | 6 ft |
| Rest of Bay 2 (18 ft) | Lettuce; northernmost bed = 16 white xTrays, 3 × 6 ft, end to end | 42 in |
| Bay 3 | Summer tomatoes | 6 ft |
| Bay 4 | Winter tomatoes | 6 ft |

**East end of Bay 1**, north → south:

1. Door, north-east corner
2. 2 water tanks, 8 ft diameter
3. Fertigation station, on a 4 × 8 ft plywood mounted horizontally

**West side**, 8 ft free in every bay for equipment and walking, north → south:

1. Plywood, Bay 2 north-west corner: light contactors, Orisha controllers
2. 2 folding tables, Bay 2 south-west corner
3. Small shelves
4. 2 folding tables
5. 4 washing machines modified to drain lettuce
6. Small bins catching solids before the drain
7. Bubbler
8. Plywood: electrical panels, Orisha controls
9. Man door, Bay 4 south-west corner


### Barn (Grange)

- Outline traced from Google Maps: about 71 × 48 ft, plus a 30 × 31 ft section at the east end
- Nursery: lean-to on the east wall
- Graft, cold and germination rooms: north → south along the nursery wall, position deduced from the room dimensions
- To place: water room, garage, bathroom, offices, doors


## Access and data

- No login, chosen for least friction: anyone who finds the public address can read, add and close problems
- Tab shown in admin mode only (hides it, doesn't lock it)
- Logs, photos and voice notes in Supabase; no one can delete or overwrite from the app
- Voice notes sent to OpenAI, live for the on-screen text, then in full for the saved transcript, title and main points


## Decisions

| Original idea | Now |
|---|---|
| Priority 1 / 3 / 5 | Dropped for now |
| Aging | Dropped |
| Bar of 10 points, green / yellow / red | Dropped with priority; open problems are counted |
| Alerts to the team | Dropped; urgent problems are never logged |
| Typed title and description | Voice note; transcript, title and main points are automatic |
| Arrows and circles drawn on photos | A finger pointing in the photo |
| One farm map | Two maps: barn and greenhouse |
| Photo and note when closing | Dropped; just marked fixed |


## Later

- First name on each problem
- Notification to the finder: "the leak you flagged is fixed"
- Repair history per spot (closed problems are kept, not shown)
- Average days to fix
- Link to procurement


## Open questions

- Where the missing barn rooms and doors go
- Day and length of the weekly fixing slot
