<!-- @include app/admin/diagnostic/logic.js -->
<!-- @include app/admin/diagnostic/practice-data.js -->
<!-- @include app/admin/diagnostic/practice-logic.js -->

registerModule({
  page: 'diagnostic',
  icon: '🔍',
  name: 'Diagnostic',
  adminOnly: true,
  // Own crop (diagCrop), independent of the shared one; also sets the accent.
  build: () => setDiagCrop(diagCrop),
  readHash([crop]) { if (DIAG_DATA[crop] && crop !== diagCrop) setDiagCrop(crop); },
  hashSegments: () => [diagCrop],
});

registerModule({
  page: 'diagnostic-practice',
  adminOnly: true,
  parent: 'diagnostic',
  build: buildDiagnosticPractice,
});
