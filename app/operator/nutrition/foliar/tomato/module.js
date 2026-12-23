<!-- @include app/operator/nutrition/foliar/tomato/logic.js -->

registerModule({
  page: 'foliar',
  icon: '🍃',
  name: 'Foliaire',
  group: 'nutriments',
  // Both sprays retired 2026-07-11 (soil pH 6.5, micros back in fertigation).
  // Remove this line to bring the button back.
  hidden: true,
  crops: ['tomato'],
  cropChanged(crop) {
    markCropButtons('foliar', crop);
    buildFoliar();
  },
});
