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
  fullscreen: true,
  html: `<div id="problemes-body">
      <div id="problemes-tabs"></div>
      <div id="problemes-panel"></div>
      <div id="problemes-map"></div>
    </div>
    <div id="problemes-toast" class="problemes-toast" role="status" hidden></div>
    <input type="file" id="problemes-photo-input" accept="image/*" capture="environment" hidden onchange="problemesPhotoPicked(this)">`,
  build: buildProblemes,
  readHash: segments => setProblemesView(...segments),
  hashSegments: problemesHashSegments,
});
