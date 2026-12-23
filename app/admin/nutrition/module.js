<!-- @include app/admin/nutrition/historique/history.js -->
<!-- @include app/admin/nutrition/bilan/tomato.backup/contribution-orchestrator.js -->
<!-- @include app/operator/nutrition/fertigation/drift.js -->
<!-- @include app/admin/nutrition/bilan/tomato.backup/logic.js -->
<!-- @include app/admin/nutrition/bilan/lettuce/logic.js -->
<!-- @include app/admin/nutrition/bilan/nursery/logic.js -->
<!-- @include app/admin/nutrition/historique/logic.js -->
<!-- @include app/admin/nutrition/logic.js -->

registerModule({
  page: 'nutriment',
  icon: '📊',
  name: 'Nutrition',
  adminOnly: true,
  start: () => setNutrCrop(nutrCrop),
  build() { buildNutriment(); buildHistoriqueNutriments(); },
  // Own crop (nutrCrop) + recipe source; 'fp' is the default and stays out of the URL.
  readHash([crop, recipe]) {
    // Mode first: building in FP mode overwrites the FP foliar doses.
    const mode = recipe === 'stored' ? 'stored' : 'fp';
    if (mode !== nutrRecipeMode) setNutrRecipeMode(mode);
    if (NUTR_CROP_UI[crop] && crop !== nutrCrop) setNutrCrop(crop);
  },
  hashSegments: () => nutrRecipeMode === 'fp' ? [nutrCrop] : [nutrCrop, nutrRecipeMode],
});
