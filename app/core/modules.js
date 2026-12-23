// Self-contained pages. Each one registers itself from its own folder; core
// never names them. Must load before the modules and before core/logic.js.
//   page           hash slug, also the id `page-<page>-content`
//   icon, name     nav button
//   html           page markup
//   adminOnly      true → admin menu; false → team section nav
//   build()        called each time the page opens
//   readHash(segments), hashSegments()   the module's own part of the URL
const APP_MODULES = [];
function registerModule(module) { APP_MODULES.push(module); }
