# Problèmes — admin page

Farm-wide log of things to fix, pinned on a map. Route `#admin/problemes/<vue>/<carte>[/<id>]`.
French UI. Urgent problems are fixed on the spot, never logged here.


## access

- Admin menu entry, admin mode only

- No login

- `config.js` empty → entry hidden in production; on localhost, demo data in memory


## views

- **Signaler**: add a problem; prompt « Touche l’endroit du problème » + map, no list

- **À régler (n)**: review for the weekly slot; open problems of both maps, grouped by map; row = photo (or a close-up of the spot), title, place, date

- Takes the whole window: admin menu on top, no header or footer

- Phone: one thing at a time → map, recording, note, list or problem fills the screen; an open problem without its map shows a close-up of the spot

- Computer (≥ 900 px): panel left, map right, never resized


## maps

- **Grange** · **Serre**, to scale in feet (`maps.js`); pins stored in feet from the map's origin

- Barn drawn east up, so the rooms stay readable at phone width

- Whole map fits its area; **Grange / Serre** switch under it

- Pinch, or + / − with a mouse → zoom up to 5×, drag → move; labels and pins keep their size

- Labels: bay numbers and barn rooms only; equipment names appear past 1.5×

- Drawing faded, pins dark red


## log

- Tap the map → pin, its place named under the map; tap elsewhere → pin moves; **Décrire le problème** → recording starts at once; already logged problems shown faint, not tappable

- ✕, or leaving with a voice note → « Note effacée · Annuler » for 7 s

- Saved → pin drops in, « Bien vu ! n signalés cette semaine »

- Voice note (required; stops at 20 min), its text shown live from the first word, largest thing on a dark screen → optional photo with a finger pointing at the problem → **Enregistrer**

- Live text unavailable → recording goes on, « Le texte apparaîtra après l’enregistrement. »

- After saving: voice note transcribed, title and 0–5 points written from it, nothing added (`describe-problem.ts`); a failure is retried at the next visit

- Time stamped by the database


## follow up

- Tap a pin (computer) or a list row → place and date, title largest, main points (one repeating the title is skipped), photo if any, small **Écouter**, **Transcription complète** folded (shown in full when there are no points)

- Check on a list row, or **Marquer réglé** on the open problem → problem leaves the list; « Réglé · Annuler » for 7 s; time stamped by the database

- **Réglés (n)** under the list → solved problems of both maps, newest first; **Rouvrir** puts one back

- Counts: open problems on the tab · logged since Monday under the list


## Out of scope

Priority, aging, alerts, drawing on photos, notification when fixed,
repair photo or note.
