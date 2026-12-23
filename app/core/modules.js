// Self-contained pages. Each one registers itself from its own folder; core
// never names them. Must load before the modules and before core/logic.js.
//   page           hash slug; markup lives in `page-<page>-content`
//   icon, name     menu button
//   html           page markup, when not a page.html partial
//   adminOnly      page needs admin mode
//   navigation     'team' | 'admin' menu; default follows adminOnly
//   group          team pages sharing one button (TEAM_GROUPS) + a second row
//   parent         no button; keeps that page's button active
//   hidden         no button; reachable by URL only
//   wide           full window width instead of the phone column
//   fullscreen     whole window: no header, footer or page gutter
//   crops          shared crops the page accepts, first = fallback;
//                  two or more → crop is in the URL
//   start(segments)      once at boot; segments = own part of the URL
//   build()              each time the page opens
//   cropChanged(crop)    shared crop set, page open or not
//   adminChanged(admin)  admin mode applied, page open or not
//   readHash(segments), hashSegments()   the module's own part of the URL
const APP_MODULES = [];
function registerModule(module) { APP_MODULES.push(module); }
const TEAM_GROUPS = { nutriments: '🧪 Nutriments' };

function setCropBtn(id, isActive, cropType) {
  const element = document.getElementById(id);
  if (element) element.className = isActive ? 'crop-btn active-' + cropType : 'crop-btn';
}
// Crop buttons are `<prefix>-crop-<crop>`.
function markCropButtons(prefix, activeCrop) {
  for (const crop of ['tomato', 'lettuce', 'nursery']) setCropBtn(`${prefix}-crop-${crop}`, crop === activeCrop, crop);
}
function showElement(id, visible) {
  const element = document.getElementById(id);
  if (element) element.style.display = visible ? 'block' : 'none';
}
