<!-- @include app/admin/irrigation/tomato/logic.js -->

registerModule({
  page: 'irrigation',
  icon: '💧',
  name: 'Irrigation',
  adminOnly: true,
  navigation: 'team',
  crops: ['tomato', 'lettuce', 'nursery'],
  cropChanged(crop) {
    markCropButtons('irr', crop);
    showElement('irr-field-content', crop !== 'nursery');
    showElement('irr-nursery-content', crop === 'nursery');
    if (crop === 'nursery') return;
    showElement('vigor-card', crop === 'tomato');
    // No vigor choice on a 2-week lettuce cycle.
    if (crop === 'lettuce') currentVigor = 'normal';
    buildTensio();
  },
});
