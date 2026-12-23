# Problèmes — admin page

Farm-wide log of things to fix, pinned on a map. Route `#admin/problemes/<carte>[/<id>]`.
French UI. Urgent problems are fixed on the spot, never logged here.


## access

- Admin menu entry, admin mode only

- No login

- `config.js` empty → entry hidden in production; on localhost, demo data in memory


## maps

- **Grange** · **Serre**, to scale in feet (`maps.js`); pins stored in feet from the map's origin

- Barn drawn east up, so the rooms stay readable at phone width

- Edge to edge on a phone; fits the window height on a computer

- Pinch or + / − → zoom up to 5×, drag → move; labels and pins keep their size

- Labels: bay numbers and barn rooms only; equipment names appear past 1.5×

- Pins = small dots


## log

- Tap the map → pin; tap elsewhere → pin moves

- Voice note (required; stops at 20 min), its text shown live from the first word, largest thing on the sheet → optional photo with a finger pointing at the problem → **Enregistrer**

- Live text unavailable → recording goes on, « Le texte apparaîtra après l’enregistrement. »

- After saving: voice note transcribed, title written from it (`describe-problem.ts`); a failure is retried at the next visit

- Time stamped by the database


## follow up

- Tap a pin or a list row → transcript largest, small title, photo if any, voice note as a small **Écouter**, date

- Check on a list row, or **Marquer réglé** in the sheet → pin leaves the map; time stamped by the database

- **Réglés (n)** under the list → solved problems of this map, newest first; **Rouvrir** puts one back

- Counts: open problems on both maps · logged since Monday


## Out of scope

Priority, aging, alerts, drawing on photos, notification when fixed,
repair photo or note.
