// Routine laitue. The page itself is an Elm island (page.html); it draws the
// slot that the lamp-hours table renders into.
<!-- @include app/operator/lumiere/lettuce/logic.js -->

const LAITUE_DAYS = ['lundi', 'mercredi', 'vendredi'];
// Day shown; null = the island picks (today, or the next task day).
let laitueDay = null;
function setLaitueDay(day) {
  laitueDay = LAITUE_DAYS.includes(day) ? day : null;
  syncHash();
}

registerModule({
  page: 'laitue',
  icon: '🥬',
  name: 'Laitue',
  crops: ['lettuce'],
  // The island reads the URL day only at boot, so there is no readHash.
  start([day]) { laitueDay = LAITUE_DAYS.includes(day) ? day : null; },
  hashSegments: () => laitueDay ? [laitueDay] : [],
});
