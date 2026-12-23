<!-- @include nutrition/tomato/protocol/amf/data.js -->
<!-- @include app/operator/nutrition/sol/tomato/amf.js -->

registerModule({
  page: 'sol',
  icon: '🌱',
  name: 'Fertilisation',
  group: 'nutriments',
  crops: ['tomato', 'lettuce'],
  cropChanged(crop) {
    markCropButtons('sol', crop);
    showElement('sol-tomato-content', crop === 'tomato');
    showElement('sol-lettuce-content', crop === 'lettuce');
    buildAmf();
  },
});
