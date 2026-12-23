<!-- @include app/operator/nutrition/fertigation/logic.js -->

registerModule({
  page: 'fertigation',
  icon: '🧪',
  name: 'Fertigation',
  group: 'nutriments',
  crops: ['tomato', 'lettuce', 'nursery'],
  cropChanged(crop) {
    markCropButtons('fert', crop);
    showElement('fert-field-content', crop !== 'nursery');
    showElement('fert-nursery-content', crop === 'nursery');
    if (crop === 'nursery') { recalcNursery(); return; }
    showElement('stage-card', crop === 'tomato');
    showElement('lettuce-fert-config', crop === 'lettuce');
    autoStage();
    buildSteps();
  },
  adminChanged(admin) {
    // Yield + tray type.
    showElement('nursery-admin-block', admin);
    // Lettuce fertigation is admin-only.
    if (!admin && currentPage === 'fertigation' && currentCrop === 'lettuce') setCrop('tomato');
  },
});
