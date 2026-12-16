# Problèmes — operator page

Farm-wide log of things to fix, pinned on a map. Route `#problemes/<carte>[/<id>]`.
French UI. Urgent problems are fixed on the spot, never logged here.


## access

- One account per person (email + password), created in Supabase; no self sign-up

- `config.js` empty → tab hidden in production; on localhost, demo data in memory


## maps

- **Grange** · **Serre**, to scale in feet (`maps.js`); pins stored in feet from the map's origin

- Barn drawn east up, so the rooms stay readable at phone width


## log

- Tap the map → pin; tap elsewhere → pin moves

- Photo and voice note, at least one of the two → **Enregistrer**

- Who and when stamped by the database


## follow up

- Tap a pin or a list row → photo, voice note, who, when

- **Réglé**, optional repair photo → pin leaves the map; who and when stamped by the database

- Counts: open problems on both maps · logged since Monday


## Out of scope

Priority, aging, alerts, transcription, drawing on photos, notification when fixed.
