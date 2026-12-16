// Map geometry in feet. `zones` draw in order; pins share the same frame.
// Barn outline traced from satellite (±2 ft); room sizes from
// domain/barn-rooms.md + domain/nursery-room.md. East is up: x runs north → south,
// y runs east → west.
const PROBLEMES_MAPS = {
  grange: {
    label: 'Grange',
    north: 'left',
    width: 48,
    height: 118,
    zones: [
      { kind: 'building', x: 0, y: 17, width: 31, height: 30 },
      { kind: 'building', x: 0, y: 47, width: 48, height: 71, label: 'Grange' },
      { kind: 'nursery', x: 1, y: 0.75, width: 27, height: 16.25, label: 'Pépinière' },
      { kind: 'room', x: 1.2, y: 17, width: 6.4, height: 12.8, label: 'Greffe' },
      { kind: 'room', x: 7.9, y: 17, width: 11.2, height: 12.8, label: 'Ch. froide' },
      { kind: 'room', x: 19.4, y: 17, width: 9.7, height: 12.8, label: 'Germin.' },
    ],
  },
  serre: {
    label: 'Serre',
    north: 'up',
    width: 108,
    height: 120,
    // Beds run east–west, from the 8 ft equipment strip on the west side.
    // `spacing` = bed centre to centre.
    zones: [
      { kind: 'tomato', x: 8, y: 0, width: 100, height: 42, label: "Tomates d'hiver", spacing: 6 },
      { kind: 'lettuce', x: 8, y: 42, width: 100, height: 18, label: 'Laitue', spacing: 3.5 },
      { kind: 'summer', x: 8, y: 60, width: 100, height: 30, label: "Tomates d'été", spacing: 6 },
      { kind: 'tomato', x: 8, y: 90, width: 100, height: 30, label: "Tomates d'hiver", spacing: 6 },
      { kind: 'building', x: 0, y: 0, width: 8, height: 120 },
    ],
    // Order is known; sizes are nominal except the tanks (8 ft) and the
    // fertigation plywood (4 × 8 ft).
    equipment: [
      { kind: 'door', x: 0, y: 0.5, width: 1, height: 3, label: 'Porte' },
      { kind: 'tank', x: 0, y: 4, width: 8, height: 8 },
      { kind: 'tank', x: 0, y: 12.5, width: 8, height: 8, label: 'Réservoirs', labelY: 12.2 },
      { kind: 'panel', x: 0, y: 21.5, width: 1.5, height: 8, label: 'Fertigation' },
      { kind: 'panel', x: 0, y: 31, width: 1.5, height: 8, label: 'Contacteurs + Orisha' },
      { kind: 'bench', x: 1, y: 66, width: 2.5, height: 6 },
      { kind: 'bench', x: 1, y: 72.5, width: 2.5, height: 6, label: 'Tables', labelY: 72.2 },
      { kind: 'washer', x: 1, y: 80, width: 2.5, height: 2.5 },
      { kind: 'washer', x: 1, y: 83, width: 2.5, height: 2.5 },
      { kind: 'washer', x: 1, y: 86, width: 2.5, height: 2.5 },
      { kind: 'washer', x: 1, y: 89, width: 2.5, height: 2.5, label: 'Essoreuses', labelY: 85.7 },
      { kind: 'bin', x: 1, y: 93.5, width: 2, height: 2, label: 'Bacs à débris' },
      { kind: 'bench', x: 1, y: 98, width: 3, height: 6, label: 'Bulleur' },
      { kind: 'panel', x: 0, y: 106, width: 1.5, height: 8, label: 'Électricité + Orisha' },
      { kind: 'door', x: 0, y: 116, width: 1, height: 3, label: 'Porte' },
    ],
    bayLines: [30, 60, 90],
    bayLabels: [15, 36, 75, 105],
  },
};
