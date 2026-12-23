<!-- @include app/admin/rendement/logic.js -->
<!-- @include app/admin/croquis/logic.js -->

registerModule({
  page: 'croquis',
  icon: '📐',
  name: 'Croquis',
  adminOnly: true,
  wide: true,
  build() { buildCroquis(); buildYieldRange(); },
});
