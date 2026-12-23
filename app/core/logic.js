// Router: menus, shared crop, URL hash, admin mode. Pages plug in through
// registerModule (app/core/modules.js); nothing here names one.

const PAGES = APP_MODULES.map(module => module.page);
const ADMIN_PAGES = APP_MODULES.filter(module => module.adminOnly).map(module => module.page);
const DEFAULT_PAGE = PAGES[0];
const DEFAULT_CROP = 'tomato';
const moduleOf = page => APP_MODULES.find(module => module.page === page);
const isTeamPage = module => !module.parent && (module.navigation || (module.adminOnly ? 'admin' : 'team')) === 'team';

function addAdminButton(page, icon, name) {
  document.getElementById('admin-menu').insertAdjacentHTML('beforeend',
    `<button class="admin-menu-btn" data-page="${page}" onclick="setPage('${page}')" title="${name}" aria-label="${name}">${icon}<span>${name}</span></button>`);
}
addAdminButton(DEFAULT_PAGE, '👥', 'Équipe');
for (const module of APP_MODULES) {
  const { page, icon, name, html, group } = module;
  if (html) {
    document.getElementById('module-pages').insertAdjacentHTML('beforeend',
      `<div id="page-${page}-content" style="display:none;">${html}</div>`);
  }
  if (module.parent) continue;
  if (!isTeamPage(module)) { addAdminButton(page, icon, name); continue; }
  const section = group || page;
  if (!document.getElementById(`section-${section}`)) {
    document.getElementById('section-toggle').insertAdjacentHTML('beforeend',
      `<button class="section-btn" id="section-${section}" onclick="setPage('${page}')">${group ? TEAM_GROUPS[group] : `${icon} ${name}`}</button>`);
  }
  if (group && !module.hidden) {
    document.getElementById('page-toggle').insertAdjacentHTML('beforeend',
      `<button class="page-btn" id="page-${page}" onclick="setPage('${page}')">${icon} ${name}</button>`);
  }
}

// Shared crop: carries across team pages.
function setCrop(crop) {
  currentCrop = crop;
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--accent-active', `var(--accent-${crop})`);
  rootStyle.setProperty('--accent-active-light', `var(--accent-${crop}-light)`);
  rootStyle.setProperty('--accent-active-border', `var(--accent-${crop}-border)`);
  for (const module of APP_MODULES) module.cropChanged?.(crop);
  syncHash();
}

function setPage(page) {
  // Before setCrop, so syncHash sees the new page.
  currentPage = page;
  const module = moduleOf(page);
  if (module.crops && !module.crops.includes(currentCrop)) currentCrop = module.crops[0];

  for (const { page: other } of APP_MODULES) {
    document.getElementById(`page-${other}-content`).style.display = other === page ? 'block' : 'none';
    document.getElementById(`page-${other}`)?.classList.toggle('active', other === page);
  }
  const isTeam = isTeamPage(module);
  const menuPage = isTeam ? DEFAULT_PAGE : module.parent || page;
  for (const button of document.querySelectorAll('.admin-menu-btn')) {
    button.classList.toggle('active', button.dataset.page === menuPage);
  }
  for (const button of document.querySelectorAll('.section-btn')) {
    button.classList.toggle('active', button.id === `section-${module.group || page}`);
  }
  document.getElementById('section-toggle').style.display = isTeam ? 'flex' : 'none';
  document.getElementById('page-toggle').style.display = isTeam && module.group ? 'flex' : 'none';
  document.querySelector('.container').classList.toggle('container-wide', !!module.wide);
  document.querySelector('.container').classList.toggle('container-fullscreen', !!module.fullscreen);

  setCrop(currentCrop);
  // After setCrop: a page may override the accent.
  module.build?.();
  syncHash();
}

// Hash: #[admin/]page[/crop][/module segments], e.g. `#irrigation/tomato`,
// `#admin/diagnostic/lettuce`, `#admin`. Default page + default crop collapse
// to nothing. Lets hot-reload and bookmarks land on the same view.
const cropInHash = module => module.crops?.length > 1;
function parseHash() {
  const segments = location.hash.replace(/^#/, '').split('/').filter(Boolean);
  const admin = segments[0] === 'admin';
  const rest = admin ? segments.slice(1) : segments;
  const page = PAGES.includes(rest[0]) ? rest[0] : DEFAULT_PAGE;
  const module = moduleOf(page);
  const crop = cropInHash(module) && module.crops.includes(rest[1]) ? rest[1] : null;
  return { admin, page, crop, moduleSegments: rest.slice(1) };
}
function writeHash(admin) {
  const module = moduleOf(currentPage);
  const segments = admin ? ['admin'] : [];
  if (currentPage !== DEFAULT_PAGE || currentCrop !== DEFAULT_CROP) {
    segments.push(currentPage);
    if (cropInHash(module)) segments.push(currentCrop);
    if (module.hashSegments) segments.push(...module.hashSegments());
  }
  const newHash = segments.length ? '#' + segments.join('/') : '';
  // replaceState (vs assigning location.hash) avoids firing hashchange,
  // which would re-enter setPage in a loop.
  if ((location.hash || '') !== newHash) {
    history.replaceState(null, '', location.pathname + location.search + newHash);
  }
}
function syncHash() { writeHash(parseHash().admin); }

// Admin mode = hash starts with `admin`. Hides tools, does not protect them.
function isAdmin() { return parseHash().admin; }
function applyAdminMode() {
  const admin = isAdmin();
  document.getElementById('admin-menu').style.display = admin ? '' : 'none';
  for (const module of APP_MODULES) {
    if (module.adminOnly && isTeamPage(module)) {
      document.getElementById(`section-${module.page}`).style.display = admin ? '' : 'none';
    }
  }
  document.getElementById('admin-toggle').classList.toggle('is-admin', admin);
  if (!admin && ADMIN_PAGES.includes(currentPage)) setPage(DEFAULT_PAGE);
  for (const module of APP_MODULES) module.adminChanged?.(admin);
}
function toggleAdmin() {
  writeHash(!isAdmin());
  applyAdminMode();
}

window.addEventListener('hashchange', () => {
  applyAdminMode();
  const { page, crop, moduleSegments } = parseHash();
  if (!ADMIN_PAGES.includes(page) || isAdmin()) {
    if (page !== currentPage) setPage(page);
    moduleOf(page).readHash?.(moduleSegments);
  }
  if (crop && crop !== currentCrop) setCrop(crop);
});

// Boot: the URL is read once, before anything rewrites it.
{
  const { page, crop, moduleSegments } = parseHash();
  currentPage = page;
  if (crop) currentCrop = crop;
  setCrop(currentCrop);
  for (const module of APP_MODULES) module.start?.(module.page === page ? moduleSegments : []);
  moduleOf(page).readHash?.(moduleSegments);
  setPage(page);
  applyAdminMode();
}

window.PAGES = PAGES;
window.ADMIN_PAGES = ADMIN_PAGES;
