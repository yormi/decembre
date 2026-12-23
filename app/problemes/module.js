// Problèmes: pinned log of things to fix. Everything it needs is in this folder.
// Spec: app/problemes/user-stories.md
<!-- @include app/problemes/config.js -->
<!-- @include app/problemes/maps.js -->
<!-- @include app/problemes/backend.js -->
<!-- @include app/problemes/logic.js -->

if (PROBLEMES_AVAILABLE) registerModule({
  page: 'problemes',
  icon: '📍',
  name: 'Problèmes',
  adminOnly: true,
  html: `<div id="problemes-body"></div>
    <div id="problemes-sheet" class="problemes-sheet" hidden></div>
    <input type="file" id="problemes-photo-input" accept="image/*" capture="environment" hidden onchange="problemesPhotoPicked(this)">`,
  build: buildProblemes,
  readHash: ([map, id]) => setProblemesView(map, id),
  hashSegments: problemesHashSegments,
});
