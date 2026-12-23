// Map drawings. All units are feet; pins share the same frame.
// `zoomed` labels show only once the map is enlarged.
// `place(x, y)` names the spot, '' where nothing is named.

// Fills shared by both maps.
const PROBLEMES_PATTERNS = `
  <pattern id="pm-planks" width="12" height="3" patternUnits="userSpaceOnUse"><rect width="12" height="3" fill="#dcc09a"/><path d="M0 0H12M0 1.5H12M4 0V1.5M10 1.5V3" stroke="#c6a67c" stroke-width=".14"/></pattern>
  <pattern id="pm-tiles" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#dbe9f1"/><path d="M0 0H2M0 0V2" stroke="#c0d5e1" stroke-width=".12"/></pattern>
  <radialGradient id="pm-water" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8cc8e6"/><stop offset="1" stop-color="#3f86b3"/></radialGradient>`;

const PROBLEMES_CROPS = {
  winterTomato: { color: '#eccfc8', depth: 3.6 },
  summerTomato: { color: '#f5e2b3', depth: 3.6 },
  lettuce: { color: '#cfe3c5', depth: 2.5 },
};

// Plain strips. `spacing` = bed centre to centre.
function problemesBeds(crop, x, top, length, count, spacing) {
  const { color, depth } = PROBLEMES_CROPS[crop];
  return Array.from({ length: count }, (_, index) =>
    `<rect x="${x}" y="${top + spacing * (index + 0.5) - depth / 2}" width="${length}" height="${depth}" rx="1" fill="${color}"/>`).join('');
}

// White 3 × 6 ft xTrays end to end, spread over `length`.
function problemesTrays(x, y, length, count) {
  const pitch = length / count;
  return Array.from({ length: count }, (_, index) => {
    const left = x + index * pitch + (pitch - 6) / 2;
    return `<rect x="${left}" y="${y}" width="6" height="3" rx=".35" fill="#fff" stroke="#a9b1b5" stroke-width=".2"/>
      <rect x="${left + 0.4}" y="${y + 0.4}" width="5.2" height="2.2" rx=".25" fill="#f3f5f6" stroke="#d5dade" stroke-width=".12"/>`;
  }).join('');
}

const problemesTank = (x, y) => `<circle cx="${x + 0.5}" cy="${y + 0.6}" r="4" fill="#000" opacity=".12"/>
  <circle cx="${x}" cy="${y}" r="4" fill="#e9eef1"/><circle cx="${x}" cy="${y}" r="3.5" fill="url(#pm-water)"/>
  <path d="M${x - 2} ${y - 0.6}q1-.8 2 0t2 0M${x - 1.4} ${y + 1}q.8-.7 1.6 0t1.6 0" stroke="#fff" stroke-width=".25" fill="none" opacity=".7"/>`;
// Plywood on the wall, `devices` = colours of the boxes fixed on it.
const problemesPlywood = (x, y, devices) => `<rect x="${x}" y="${y}" width="2" height="8" rx=".2" fill="#d3a263" stroke="#a97b41" stroke-width=".2"/>
  ${devices.map((color, index) => `<rect x="${x + 0.45}" y="${y + 0.6 + index * (7.2 / devices.length)}" width="1.1" height="${7.2 / devices.length - 0.6}" rx=".2" fill="${color}"/>`).join('')}`;
const problemesWasher = (x, y) => `<rect x="${x}" y="${y}" width="2.6" height="2.6" rx=".3" fill="#fbfbfa" stroke="#a9b1b5" stroke-width=".2"/>
  <circle cx="${x + 1.3}" cy="${y + 1.4}" r=".9" fill="#b9c6cd"/><circle cx="${x + 1.3}" cy="${y + 1.4}" r=".5" fill="#86bf55"/>`;
const problemesTable = (x, y) => `<rect x="${x}" y="${y}" width="2.5" height="6" rx=".3" fill="#fff" stroke="#b3aca0" stroke-width=".2"/><path d="M${x} ${y + 3}h2.5" stroke="#b3aca0" stroke-width=".15"/>`;
const problemesShelves = (x, y) => `<rect x="${x}" y="${y}" width="1.6" height="4.6" rx=".15" fill="#e9dcc6" stroke="#b39b78" stroke-width=".2"/><path d="M${x} ${y + 1.53}h1.6M${x} ${y + 3.07}h1.6" stroke="#b39b78" stroke-width=".15"/>`;
// Door in a vertical wall at x; `swing` = 1 opens east, -1 west.
const problemesDoor = (x, y, swing) => `<rect x="${x - 0.6}" y="${y}" width="1.2" height="3" fill="#fff"/>
  <path d="M${x} ${y}h${3 * swing}A3 3 0 0 ${swing > 0 ? 1 : 0} ${x} ${y + 3}" fill="#fff" fill-opacity=".5" stroke="#5b4a3a" stroke-width=".25"/>`;

const PROBLEMES_MAPS = {
  // Outline traced from satellite (±2 ft); rooms from domain/barn-rooms.md +
  // domain/nursery-room.md. East is up: x runs north → south, y runs east → west.
  grange: {
    label: 'Grange',
    width: 48,
    height: 118,
    place: (x, y) => {
      if (y < 17 && x < 28) return 'pépinière';
      if (y < 17 || y > 29.8 || x > 29.1) return '';
      return x < 7.75 ? 'greffe' : x < 19.25 ? 'chambre froide' : 'germination';
    },
    drawing: `
      <path d="M.8 18H32V48H49V119H.8Z" fill="#000" opacity=".16"/>
      <path d="M0 17H31V47H48V118H0Z" fill="url(#pm-planks)"/>
      <rect x="1.2" y="17" width="6.4" height="12.8" fill="#f3e6c8"/>
      <rect x="7.9" y="17" width="11.2" height="12.8" fill="url(#pm-tiles)"/>
      <rect x="19.4" y="17" width="9.7" height="12.8" fill="#ecd3e4"/>
      <rect x="1" y=".75" width="27" height="16.25" fill="#e4efdc"/>
      <rect x="20.1" y=".75" width="3" height="16.25" fill="#f1ebe0"/>
      <path d="M1 4.8H28M1 8.8H28M1 12.8H28" stroke="#fff" stroke-width=".2" opacity=".8"/>
      <g transform="rotate(25 3.5 5.2)"><rect x="2.8" y="3.8" width="1.4" height="2.8" rx=".2" fill="#8b9296"/><path d="M3.2 4.3v1.8M3.5 4.3v1.8M3.8 4.3v1.8" stroke="#e2793b" stroke-width=".15"/></g>
      <g fill="none" stroke="#7d5a3c" stroke-width=".7" stroke-linejoin="round">
        <path d="M0 17H31V47H48V118H0Z"/>
        <path d="M1.2 17V29.8H29.1V17M7.75 17V29.8M19.25 17V29.8" stroke-width=".4"/>
      </g>
      <path d="M0 47H31" stroke="#7d5a3c" stroke-width=".3" stroke-dasharray="1 1"/>
      <rect x="1" y=".75" width="27" height="16.25" fill="none" stroke="#7fa58c" stroke-width=".5"/>
      <path d="M20.1 17h3" stroke="#fff" stroke-width=".9"/>`,
    labels: [
      { x: 14.5, y: 9, text: 'Pépinière' },
      { x: 5.6, y: 5.4, text: 'Chauffage', anchor: 'start', zoomed: true },
      { x: 4.4, y: 23.4, text: 'Greffe', size: 8.5 },
      { x: 13.5, y: 23.4, text: 'Ch. froide', size: 8.5 },
      { x: 24.2, y: 23.4, text: 'Germin.', size: 8.5 },
    ],
  },

  // Order of the equipment is known; sizes are nominal except the tanks (8 ft)
  // and the fertigation plywood (4 × 8 ft). Beds leave 8 ft free on the west
  // side, and 9 ft on the east side of bay 1.
  serre: {
    label: 'Serre',
    width: 108,
    height: 120,
    place: (x, y) => `baie ${Math.min(4, Math.max(1, Math.floor(y / 30) + 1))}`,
    drawing: `
      <rect x="1" y="1.4" width="108" height="120" rx="1" fill="#000" opacity=".12"/>
      <rect width="108" height="120" rx="1" fill="#fbf8f3"/>
      ${problemesBeds('winterTomato', 8, 0, 91, 5, 6)}
      ${problemesBeds('winterTomato', 8, 30, 99, 2, 6)}
      ${problemesTrays(8, 42.5, 99, 16)}
      ${problemesBeds('lettuce', 8, 45.75, 99, 4, 3.5)}
      ${problemesBeds('summerTomato', 8, 60, 99, 5, 6)}
      ${problemesBeds('winterTomato', 8, 90, 99, 5, 6)}
      <path d="M0 30H108M0 60H108M0 90H108" stroke="#b9c4ca" stroke-width=".3"/>
      <rect width="108" height="120" rx="1" fill="none" stroke="#8fa3ad" stroke-width=".7"/>
      ${problemesDoor(108, 0.6, -1)}
      ${problemesTank(103.6, 8)}${problemesTank(103.6, 16.4)}
      ${problemesPlywood(105.8, 21.2, ['#3f86b3', '#3f86b3', '#e9eef1', '#5b6770'])}
      ${problemesPlywood(0.4, 31, ['#5b6770', '#5b6770', '#e2793b'])}
      ${problemesTable(1, 46.8)}${problemesTable(1, 53.3)}
      ${problemesShelves(1, 60.1)}
      ${problemesTable(1, 65.5)}${problemesTable(1, 72)}
      ${[79.5, 82.4, 85.3, 88.2].map(y => problemesWasher(1, y)).join('')}
      <g fill="#6f7f88"><rect x="1" y="93" width="1.6" height="1.6" rx=".2"/><rect x="1" y="95" width="1.6" height="1.6" rx=".2"/></g>
      <rect x="1" y="98.4" width="3.4" height="6" rx=".6" fill="#e9eef1" stroke="#a9b1b5" stroke-width=".15"/><rect x="1.4" y="98.8" width="2.6" height="5.2" rx=".4" fill="url(#pm-water)"/>
      <g fill="#fff" opacity=".85"><circle cx="2.2" cy="100" r=".35"/><circle cx="3.2" cy="101.2" r=".45"/><circle cx="2.1" cy="102.4" r=".4"/><circle cx="3.2" cy="103.2" r=".25"/></g>
      ${problemesPlywood(0.4, 106.6, ['#8b9296', '#8b9296', '#e2793b'])}
      ${problemesDoor(0, 116.2, 1)}`,
    // Bay numbers sit in the margin, beside the greenhouse.
    labels: [
      { x: -2.7, y: 15, text: '1' },
      { x: -2.7, y: 45, text: '2' },
      { x: -2.7, y: 75, text: '3' },
      { x: -2.7, y: 105, text: '4' },
      { x: 98.8, y: 12.2, text: 'Réservoirs', anchor: 'end', zoomed: true },
      { x: 105, y: 25.2, text: 'Fertigation', anchor: 'end', zoomed: true },
      { x: 3.4, y: 35, text: 'Contacteurs + Orisha', anchor: 'start', zoomed: true },
      { x: 4.6, y: 53, text: 'Tables', anchor: 'start', zoomed: true },
      { x: 3.8, y: 62.4, text: 'Étagères', anchor: 'start', zoomed: true },
      { x: 4.6, y: 71.8, text: 'Tables', anchor: 'start', zoomed: true },
      { x: 4.6, y: 85.2, text: 'Essoreuses', anchor: 'start', zoomed: true },
      { x: 3.8, y: 94.8, text: 'Bacs à débris', anchor: 'start', zoomed: true },
      { x: 5.2, y: 101.4, text: 'Bulleur', anchor: 'start', zoomed: true },
      { x: 3.4, y: 110.6, text: 'Électricité + Orisha', anchor: 'start', zoomed: true },
    ],
  },
};
