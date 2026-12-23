// Problèmes page. Spec: app/problemes/user-stories.md

const PROBLEMES_ICONS = {
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  microphone: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  minus: '<path d="M5 12h14"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
};
const problemesIcon = name =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PROBLEMES_ICONS[name]}</svg>`;
const problemesEscape = text =>
  String(text).replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);

// Longest note the transcription accepts is 25 minutes.
const PROBLEMES_VOICE_SECONDS = 20 * 60;

const problemes = {
  backend: null,
  rows: null,
  view: 'signaler',
  map: 'serre',
  zoom: 1,
  selectedId: null,
  draft: null,        // { x, y, photo, voice, photoUrl, voiceUrl, liveText, liveFailed }
  recorder: null,
  describing: new Set(),
  describeTried: new Set(),
  showFixed: false,
  toast: null,        // { undo, expire, timer }
  landedId: null,     // pin just saved, drops in
  busy: false,
  error: '',
};

const PROBLEMES_VIEWS = { signaler: 'Signaler', 'a-regler': 'À régler' };

// Computer: panel left, map right. Phone: one thing at a time.
const problemesIsWide = () => window.innerWidth >= 900;
let problemesWasWide = problemesIsWide();
window.addEventListener('resize', () => {
  if (problemesIsWide() !== problemesWasWide) {
    problemesWasWide = problemesIsWide();
    renderProblemesMap();
    if (!problemes.draft) renderProblemesPanel();
  }
  problemesScaleMap();
});

function problemesHashSegments() {
  return [problemes.view, problemes.map, problemes.selectedId].filter(Boolean);
}

function setProblemesView(view, map, selectedId) {
  if (!PROBLEMES_VIEWS[view]) view = problemes.view;
  if (!PROBLEMES_MAPS[map]) map = problemes.map;
  selectedId = view === 'a-regler' && selectedId || null;
  if (problemes.busy || (view === problemes.view && map === problemes.map && selectedId === problemes.selectedId)) return;
  problemesDiscardDraft();
  if (map !== problemes.map) problemes.zoom = 1;
  Object.assign(problemes, { view, map, selectedId, error: '' });
  renderProblemes();
  syncHash();
}

async function buildProblemes() {
  renderProblemes();
  try {
    if (!problemes.backend) {
      problemes.backend = PROBLEMES_CONFIGURED ? await createSupabaseBackend() : createDemoBackend();
    }
    problemes.rows = await problemes.backend.list();
    problemes.error = '';
  } catch (error) {
    console.error(error);
    problemes.error = 'Connexion impossible. Vérifie le réseau.';
  }
  renderProblemes();
  problemesDescribePending();
}

const openProblemes = () => (problemes.rows || []).filter(row => !row.fixed_at);
const selectedProbleme = () => (problemes.rows || []).find(row => row.id === problemes.selectedId);

// place → placed → recording → compose, or list → detail.
function problemesStage() {
  if (problemes.view === 'a-regler') return selectedProbleme() ? 'detail' : 'list';
  if (problemes.recorder) return 'recording';
  if (!problemes.draft) return 'place';
  return problemes.draft.voiceUrl ? 'compose' : 'placed';
}

function renderProblemes() {
  renderProblemesPanel();
  renderProblemesMap();
}

function renderProblemesTabs() {
  const count = openProblemes().length;
  document.getElementById('problemes-tabs').innerHTML = Object.entries(PROBLEMES_VIEWS).map(([view, label]) =>
    `<button class="${view === problemes.view ? 'active' : ''}" onclick="setProblemesView('${view}')">${label}${view === 'a-regler' && count ? `<b>${count}</b>` : ''}</button>`).join('');
}

function renderProblemesPanel() {
  const stage = problemesStage();
  const panel = document.getElementById('problemes-panel');
  const body = document.getElementById('problemes-body');
  renderProblemesTabs();
  panel.innerHTML = PROBLEMES_PANELS[stage]();
  if (body.dataset.stage === stage) return;
  body.dataset.stage = stage;
  panel.scrollTop = 0;
  window.scrollTo(0, 0);
}

function problemesError() {
  if (!problemes.error) return '';
  return `<div class="problemes-error" role="alert">${problemes.error}
    ${problemes.rows || problemes.draft ? '' : '<button class="problemes-quiet" onclick="buildProblemes()">Réessayer</button>'}</div>`;
}

const problemesHead = (icon, name, text) => `<div class="problemes-head">
  <button onclick="problemesClose()" aria-label="${name}">${problemesIcon(icon)}</button><span>${text}</span></div>`;

const PROBLEMES_PANELS = {
  place: () => `<h1>Où est le problème ?</h1><p class="problemes-hint">Touche l’endroit sur la carte</p>${problemesError()}`,

  placed: () => `${problemesHead('close', 'Annuler', problemesPlace({ map: problemes.map, ...problemes.draft }, true))}
    ${problemesError()}
    <button class="problemes-primary record" onclick="problemesToggleRecording()">${problemesIcon('microphone')}Décrire le problème</button>`,

  recording: () => `${problemesHead('close', 'Annuler', problemesPlace({ map: problemes.map, ...problemes.draft }, true))}
    ${problemesLiveText()}
    <div class="problemes-timer" id="problemes-timer">0:00</div>
    <button class="problemes-stop" onclick="problemesToggleRecording()" aria-label="Arrêter">${problemesIcon('stop')}</button>`,

  compose: () => {
    const { photoUrl, voiceUrl } = problemes.draft;
    const disabled = problemes.busy ? 'disabled' : '';
    return `${problemesHead('close', 'Annuler', problemesPlace({ map: problemes.map, ...problemes.draft }, true))}
      ${problemesLiveText()}
      <div class="problemes-voice">${problemesPlayer(voiceUrl)}<button class="problemes-quiet" onclick="problemesToggleRecording()" ${disabled}>Refaire</button></div>
      <button class="problemes-photo-button" onclick="problemesPickPhoto()" ${disabled}>${photoUrl
        ? `<img src="${photoUrl}" alt="Photo du problème"><span>Reprendre la photo</span>`
        : `${problemesIcon('camera')}<span>Ajouter une photo<small>Un doigt qui pointe le problème</small></span>`}</button>
      <div class="problemes-foot">${problemesError()}
        <button class="problemes-primary" onclick="problemesSave()" ${disabled}>${problemes.busy ? 'Envoi…' : 'Enregistrer'}</button></div>`;
  },

  list: problemesReview,

  detail: () => {
    const row = selectedProbleme();
    return `${problemesHead('back', 'Retour', `${problemesPlace(row, true)} · ${problemesDate(row.logged_at)}`)}
      <h1>${problemesTitle(row)}</h1>
      ${problemesSummary(row)}
      ${row.photo ? `<img class="problemes-photo" src="${problemesEscape(row.photo)}" alt="Photo du problème">` : ''}
      ${problemesIsWide() ? '' : `<div class="problemes-close-up">${problemesMapSvg([row], { row, width: 60, ratio: 0.5, pixels: 340 })}</div>`}
      ${row.voice ? `<div class="problemes-voice">${problemesPlayer(row.voice)}</div>` : ''}
      ${row.summary?.length ? `<details><summary>Transcription complète</summary>${problemesEscape(row.transcript)}</details>` : ''}
      <div class="problemes-foot">${problemesError()}
        <button class="problemes-primary ${row.fixed_at ? '' : 'fix'}" data-id="${problemesEscape(row.id)}" onclick="${row.fixed_at ? 'problemesReopen' : 'problemesFix'}(this.dataset.id)" ${problemes.busy ? 'disabled' : ''}>${problemes.busy ? 'Envoi…' : row.fixed_at ? 'Rouvrir' : 'Marquer réglé'}</button></div>`;
  },
};

const problemesLoggedThisWeek = () =>
  problemes.rows.filter(row => new Date(row.logged_at) >= problemesWeekStart()).length;
const problemesSignales = count => `${count} signalé${count > 1 ? 's' : ''} cette semaine`;

// Everything to fix on both maps, by place.
function problemesReview() {
  if (!problemes.rows) return problemesError() || '<p class="problemes-hint">Chargement…</p>';
  const open = openProblemes();
  const fixed = problemes.rows.filter(row => row.fixed_at)
    .sort((first, second) => second.fixed_at.localeCompare(first.fixed_at));
  const groups = Object.entries(PROBLEMES_MAPS).map(([key, map]) => {
    const rows = open.filter(row => row.map === key);
    return rows.length ? `<section><h2>${map.label}</h2>${rows.map(problemesRow).join('')}</section>` : '';
  }).join('');
  return `${problemesError()}${groups || '<h1>Rien à régler</h1>'}
    <p class="problemes-hint">${problemesSignales(problemesLoggedThisWeek())}</p>
    ${fixed.length ? `<button class="problemes-quiet" onclick="problemesToggleFixed()" aria-expanded="${problemes.showFixed}">${problemes.showFixed ? 'Masquer les réglés' : `Réglés (${fixed.length})`}</button>` : ''}
    ${problemes.showFixed ? `<section class="problemes-fixed">${fixed.map(problemesRow).join('')}</section>` : ''}`;
}

// On a phone the map is drawn only while choosing the spot.
function renderProblemesMap() {
  const column = document.getElementById('problemes-map');
  if (!problemesIsWide() && !['place', 'placed'].includes(problemesStage())) { column.innerHTML = ''; return; }
  const previous = document.getElementById('problemes-view');
  const scroll = previous?.dataset.map === problemes.map ? [previous.scrollLeft, previous.scrollTop] : [0, 0];
  const selected = selectedProbleme();
  const rows = openProblemes().filter(row => row.map === problemes.map);
  column.innerHTML = `
    <div id="problemes-view" class="problemes-view ${problemes.view === 'signaler' ? 'adding' : ''}" data-map="${problemes.map}" style="--zoom:${problemes.zoom}">${problemesMapSvg(selected?.fixed_at ? [...rows, selected] : rows)}</div>
    <div class="problemes-maps">${Object.entries(PROBLEMES_MAPS).map(([key, { label }]) =>
      `<button class="${key === problemes.map ? 'active' : ''}" onclick="setProblemesView('', '${key}')">${label}</button>`).join('')}</div>
    <div class="problemes-zoom">
      <button onclick="problemesSetZoom(problemes.zoom * 1.6)" aria-label="Agrandir">${problemesIcon('plus')}</button>
      <button onclick="problemesSetZoom(problemes.zoom / 1.6)" aria-label="Réduire">${problemesIcon('minus')}</button>
    </div>`;
  const view = document.getElementById('problemes-view');
  view.classList.toggle('zoomed', problemes.zoom > 1.5);
  problemesScaleMap();
  [view.scrollLeft, view.scrollTop] = scroll;
  problemesWirePinch(view);
  const pin = view.querySelector('.problemes-pin.selected, .problemes-pin.draft');
  if (!pin || problemes.zoom === 1) return;
  const box = pin.getBoundingClientRect();
  const viewBox = view.getBoundingClientRect();
  if (box.left < viewBox.left || box.right > viewBox.right || box.top < viewBox.top || box.bottom > viewBox.bottom) {
    view.scrollLeft += box.left - viewBox.left - viewBox.width / 2;
    view.scrollTop += box.top - viewBox.top - viewBox.height / 2;
  }
}

// --feet = feet per screen pixel at zoom 1; pins and labels are drawn in pixels.
function problemesScaleMap() {
  const view = document.getElementById('problemes-view');
  if (!view) return;
  const { width, height } = view.firstElementChild.viewBox.baseVal;
  view.style.setProperty('--feet', Math.max(width / view.clientWidth, height / view.clientHeight));
}

const PROBLEMES_MAX_ZOOM = 5;

// `closeUp` = { row, width in feet, ratio, pixels wide }: a still view around one problem.
function problemesMapSvg(rows, closeUp) {
  const map = PROBLEMES_MAPS[closeUp ? closeUp.row.map : problemes.map];
  const margin = map.width * 0.06;
  const box = { x: -margin, y: -margin, width: map.width + 2 * margin, height: map.height + 2 * margin };
  if (closeUp) {
    const width = Math.min(closeUp.width, box.width);
    const height = width * closeUp.ratio;
    const within = (centre, size, start, length) => Math.min(Math.max(centre - size / 2, start), start + length - size);
    Object.assign(box, { x: within(Number(closeUp.row.x), width, box.x, box.width), y: within(Number(closeUp.row.y), height, box.y, box.height), width, height });
  }
  const atPoint = (x, y, className, attributes, content) =>
    `<g transform="translate(${x} ${y})" class="${className}" ${attributes}><g class="problemes-steady">${content}</g></g>`;
  const label = ({ x, y, text, anchor = 'middle', size = 12, zoomed }) => atPoint(x, y, zoomed ? 'zoomed-label' : '', '',
    `<text font-size="${size}" text-anchor="${anchor}">${text}</text>`);
  const pin = (x, y, className, attributes) => atPoint(x, y, `problemes-pin ${className}`, attributes,
    '<circle r="22" fill="transparent"/><circle class="dot" r="9" stroke-width="3"/>');
  const pinClass = ({ id }) => id === problemes.selectedId ? 'selected' : id === problemes.landedId ? 'landed' : '';
  return `<svg viewBox="${box.x} ${box.y} ${box.width} ${box.height}" role="img" aria-label="Carte : ${map.label}" ${closeUp ? `style="--feet:${box.width / closeUp.pixels};--zoom:1"` : 'onclick="problemesMapTapped(event)"'}>
    <defs>${PROBLEMES_PATTERNS}</defs>
    ${map.drawing}${closeUp ? '' : map.labels.map(label).join('')}
    ${rows.map(row => pin(Number(row.x), Number(row.y), pinClass(row), `data-id="${problemesEscape(row.id)}"`)).join('')}
    ${problemes.draft && !closeUp ? pin(problemes.draft.x, problemes.draft.y, 'draft', 'pointer-events="none"') : ''}</svg>`;
}

// Zooms around a screen point (default: centre of the map view).
function problemesSetZoom(zoom, clientX, clientY) {
  const view = document.getElementById('problemes-view');
  const box = view.getBoundingClientRect();
  const offsetX = clientX === undefined ? box.width / 2 : clientX - box.left;
  const offsetY = clientY === undefined ? box.height / 2 : clientY - box.top;
  const next = Math.min(PROBLEMES_MAX_ZOOM, Math.max(1, zoom));
  const ratio = next / problemes.zoom;
  const left = (view.scrollLeft + offsetX) * ratio - offsetX;
  const top = (view.scrollTop + offsetY) * ratio - offsetY;
  problemes.zoom = next;
  view.style.setProperty('--zoom', next);
  view.classList.toggle('zoomed', next > 1.5);
  view.scrollLeft = left;
  view.scrollTop = top;
}

function problemesWirePinch(view) {
  let start = null;
  const distance = ([first, second]) => Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
  view.addEventListener('touchstart', event => {
    start = event.touches.length === 2 ? { distance: distance(event.touches), zoom: problemes.zoom } : null;
  }, { passive: true });
  view.addEventListener('touchmove', event => {
    if (!start || event.touches.length !== 2) return;
    event.preventDefault();
    const [first, second] = event.touches;
    problemesSetZoom(start.zoom * distance(event.touches) / start.distance,
      (first.clientX + second.clientX) / 2, (first.clientY + second.clientY) / 2);
  }, { passive: false });
}

function problemesDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('fr-CA', { weekday: 'short', day: 'numeric', month: 'short' });
}

function problemesPlace(row, withMap) {
  const map = PROBLEMES_MAPS[row.map];
  return [withMap && map.label, map.place(Number(row.x), Number(row.y))].filter(Boolean).join(', ');
}

// Picture = the photo, or the spot on the map.
function problemesRow(row) {
  const id = problemesEscape(row.id);
  const when = row.fixed_at ? `réglé ${problemesDate(row.fixed_at)}` : problemesDate(row.logged_at);
  const picture = row.photo
    ? `<img src="${problemesEscape(row.photo)}" alt="" loading="lazy">`
    : problemesMapSvg([row], { row, width: 26, ratio: 1, pixels: 72 });
  return `<div class="problemes-row ${row.id === problemes.selectedId ? 'selected' : ''}">
    <button class="problemes-open" data-id="${id}" onclick="setProblemesView('', '${row.map}', this.dataset.id)">
      <span class="problemes-picture">${picture}</span>
      <span class="problemes-words"><b>${problemesTitle(row)}</b><small>${[problemesPlace(row, !!row.fixed_at), when].filter(Boolean).join(' · ')}</small></span></button>
    ${row.fixed_at
      ? `<button class="problemes-quiet" data-id="${id}" onclick="problemesReopen(this.dataset.id)">Rouvrir</button>`
      : `<button class="problemes-check" data-id="${id}" onclick="problemesFix(this.dataset.id)" aria-label="Marquer réglé" title="Marquer réglé">${problemesIcon('check')}</button>`}</div>`;
}

function problemesToggleFixed() {
  problemes.showFixed = !problemes.showFixed;
  renderProblemesPanel();
}

function problemesPlayer(url) {
  return `<button class="problemes-quiet" onclick="problemesPlay(this)">Écouter</button><audio src="${problemesEscape(url)}" preload="none"></audio>`;
}

function problemesPlay(button) {
  const audio = button.nextElementSibling;
  audio.onplay = () => { button.textContent = 'Pause'; };
  audio.onpause = () => { button.textContent = 'Écouter'; };
  if (audio.paused) audio.play().catch(console.error);
  else audio.pause();
}

function problemesLiveText() {
  const { liveText, liveFailed } = problemes.draft;
  return `<div class="problemes-live ${liveText ? '' : 'waiting'}" id="problemes-live">${problemesEscape(liveText || (liveFailed ? 'Le texte apparaîtra après l’enregistrement.' : ''))}</div>`;
}

function problemesTitle(row) {
  if (row.title) return problemesEscape(row.title);
  return problemes.describing.has(row.id) ? 'Transcription…' : 'Note vocale';
}

// Points first, the full transcript folded under them. Without points, the
// transcript takes their place. A point repeating the title is skipped.
function problemesSummary({ title, summary, transcript }) {
  if (!summary?.length) return transcript ? `<p class="problemes-transcript">${problemesEscape(transcript)}</p>` : '';
  const points = summary.filter(point => point.toLowerCase() !== title?.toLowerCase());
  return `<ul class="problemes-summary">${points.map(point => `<li>${problemesEscape(point)}</li>`).join('')}</ul>`;
}

// Summarizes every problem still without a summary; also catches up after a failure, once
// per visit. An open problem or a draft isn't redrawn.
async function problemesDescribePending() {
  const pending = openProblemes().filter(row => !row.summary && !problemes.describeTried.has(row.id));
  await Promise.all(pending.map(async ({ id }) => {
    problemes.describeTried.add(id);
    problemes.describing.add(id);
    problemesRefreshRows();
    try {
      await problemes.backend.describe(id);
      problemes.rows = await problemes.backend.list();
    } catch (error) {
      console.error(error);
    }
    problemes.describing.delete(id);
    problemesRefreshRows();
  }));
}

function problemesRefreshRows() {
  if (problemesStage() === 'list') renderProblemesPanel();
  else renderProblemesTabs();
  renderProblemesMap();
}

function problemesMapTapped(event) {
  if (problemes.busy) return;
  if (problemes.view === 'a-regler') {
    setProblemesView('', '', event.target.closest('.problemes-pin')?.dataset.id);
    return;
  }
  const svg = event.currentTarget;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const position = { x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 };
  problemes.selectedId = null;
  problemes.error = '';
  if (problemes.draft) {
    Object.assign(problemes.draft, position);
    // A redrawn panel would reset a running recording's timer.
    if (problemesStage() === 'placed') renderProblemesPanel();
    renderProblemesMap();
  } else {
    problemes.draft = position;
    renderProblemes();
  }
  syncHash();
}

const problemesFreeDraft = draft =>
  [draft.photoUrl, draft.voiceUrl].filter(Boolean).forEach(url => URL.revokeObjectURL(url));

// A draft holding a voice note can be brought back from the toast.
function problemesDiscardDraft() {
  const { draft, map } = problemes;
  if (!draft) return;
  const recorded = !!(problemes.recorder || draft.voice);
  if (problemes.recorder) problemesStopRecorder();
  problemes.draft = null;
  if (!recorded) return;
  problemesToast('Note effacée', {
    undo: () => {
      if (problemes.map !== map) problemes.zoom = 1;
      Object.assign(problemes, { view: 'signaler', map, draft, selectedId: null, error: '' });
      renderProblemes();
      syncHash();
    },
    expire: () => problemesFreeDraft(draft),
  });
}

function problemesToast(text, { undo, expire } = {}) {
  problemesDismissToast();
  problemes.toast = { undo, expire, timer: setTimeout(problemesDismissToast, 7000) };
  const toast = document.getElementById('problemes-toast');
  toast.innerHTML = `<span>${text}</span>${undo ? '<button onclick="problemesUndo()">Annuler</button>' : ''}`;
  toast.hidden = false;
}

function problemesHideToast() {
  const { toast } = problemes;
  clearTimeout(toast?.timer);
  problemes.toast = null;
  document.getElementById('problemes-toast').hidden = true;
  return toast;
}
function problemesDismissToast() { problemesHideToast()?.expire?.(); }
function problemesUndo() {
  if (!problemes.busy) problemesHideToast()?.undo();
}

function problemesClose() {
  if (problemes.busy) return;
  problemesDiscardDraft();
  problemes.selectedId = null;
  problemes.error = '';
  renderProblemes();
  syncHash();
}

function problemesPickPhoto() {
  document.getElementById('problemes-photo-input').click();
}

async function problemesPhotoPicked(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  const target = problemes.draft;
  try {
    const photo = await problemesShrinkPhoto(file);
    if (target && target === problemes.draft) {
      if (target.photoUrl) URL.revokeObjectURL(target.photoUrl);
      target.photo = photo;
      target.photoUrl = URL.createObjectURL(photo);
    }
    problemes.error = '';
  } catch (error) {
    console.error(error);
    problemes.error = 'Photo illisible. Essaie une autre photo.';
  }
  renderProblemesPanel();
}

async function problemesShrinkPhoto(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('toBlob')), 'image/jpeg', 0.8));
}

function problemesStopRecorder() {
  const { recorder } = problemes;
  problemes.recorder = null;
  clearInterval(recorder.timer);
  recorder.stop();
  recorder.stopLive?.();
  recorder.stream.getTracks().forEach(track => track.stop());
}

function problemesShowLive(draft) {
  const element = document.getElementById('problemes-live');
  if (!element || draft !== problemes.draft) return;
  element.outerHTML = problemesLiveText();
  const updated = document.getElementById('problemes-live');
  updated.scrollTop = updated.scrollHeight;
}

// Microphone → 24 kHz 16-bit chunks of 100 ms, the format OpenAI expects.
const PROBLEMES_MICROPHONE_WORKLET = `registerProcessor('problemes-microphone', class extends AudioWorkletProcessor {
  constructor() { super(); this.output = new Int16Array(2400); this.length = 0; this.sum = 0; this.count = 0; this.phase = 0; }
  process([input]) {
    for (const sample of input[0] || []) {
      this.sum += sample; this.count++; this.phase += 24000 / sampleRate;
      if (this.phase < 1) continue;
      this.phase -= 1;
      this.output[this.length++] = Math.max(-1, Math.min(1, this.sum / this.count)) * 32767;
      this.sum = this.count = 0;
      if (this.length === 2400) { this.port.postMessage(this.output.slice()); this.length = 0; }
    }
    return true;
  }
})`;

// On-screen text only: the saved transcript is made from the full recording.
// Audio is queued from the first instant and sent once connected, so the
// opening words aren't lost.
async function problemesStartLive(recorder, draft, audioContext) {
  const queue = [];
  let socket;
  let stopped = false;
  const send = message => {
    if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
    else queue.push(message);
  };
  recorder.stopLive = () => {
    if (stopped) return;
    stopped = true;
    audioContext.close();
    send({ type: 'input_audio_buffer.commit' });
    // Last words still arrive after the stop.
    setTimeout(() => socket?.close(), 10000);
  };
  const keyRequest = problemes.backend.liveKey();
  keyRequest.catch(() => {}); // Reported below, once awaited.
  const workletUrl = URL.createObjectURL(new Blob([PROBLEMES_MICROPHONE_WORKLET], { type: 'text/javascript' }));
  await audioContext.audioWorklet.addModule(workletUrl);
  URL.revokeObjectURL(workletUrl);
  if (!stopped) {
    const microphone = new AudioWorkletNode(audioContext, 'problemes-microphone', { numberOfOutputs: 0 });
    microphone.port.onmessage = ({ data }) => {
      if (stopped) return;
      send({ type: 'input_audio_buffer.append', audio: btoa(String.fromCharCode(...new Uint8Array(data.buffer))) });
    };
    audioContext.createMediaStreamSource(recorder.stream).connect(microphone);
  }
  const key = await keyRequest;
  await new Promise((resolve, reject) => {
    socket = new WebSocket('wss://api.openai.com/v1/realtime', ['realtime', `openai-insecure-api-key.${key}`]);
    socket.onopen = () => { queue.splice(0).forEach(send); resolve(); };
    socket.onerror = () => reject(new Error('live transcription connection'));
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.type === 'error') console.error(message.error);
      if (message.type === 'conversation.item.input_audio_transcription.completed') socket.close();
      // A re-recording has already cleared the text: ignore the old one.
      if (message.type !== 'conversation.item.input_audio_transcription.delta' || draft.liveRecorder !== recorder) return;
      draft.liveText += message.delta;
      problemesShowLive(draft);
    };
  });
}

async function problemesToggleRecording() {
  if (problemes.recorder) { problemesStopRecorder(); return; }
  const draft = problemes.draft;
  // Created inside the tap: iPhone keeps it silent otherwise.
  const audioContext = new AudioContext();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    console.error(error);
    audioContext.close();
    problemes.error = 'Micro bloqué. Autorise le micro pour ce site.';
    renderProblemesPanel();
    return;
  }
  if (draft !== problemes.draft || problemes.recorder) { audioContext.close(); stream.getTracks().forEach(track => track.stop()); return; }
  // mp4 first: plays on every phone; webm doesn't on older iPhones.
  const mimeType = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm'].find(type => MediaRecorder.isTypeSupported(type));
  const recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 64000 });
  const chunks = [];
  recorder.ondataavailable = event => chunks.push(event.data);
  recorder.onstop = () => {
    if (draft.voiceUrl) URL.revokeObjectURL(draft.voiceUrl);
    draft.voice = new Blob(chunks, { type: recorder.mimeType.split(';')[0] });
    draft.voiceUrl = URL.createObjectURL(draft.voice);
    if (draft === problemes.draft) renderProblemes();
  };
  problemesDismissToast();
  recorder.start();
  problemes.recorder = recorder;
  Object.assign(draft, { liveText: '', liveFailed: false, liveRecorder: recorder });
  problemesStartLive(recorder, draft, audioContext).catch(error => {
    console.error(error);
    draft.liveFailed = true;
    problemesShowLive(draft);
  });
  problemes.error = '';
  renderProblemes();
  const startedAt = Date.now();
  recorder.timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    const timer = document.getElementById('problemes-timer');
    if (timer) timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    if (seconds >= PROBLEMES_VOICE_SECONDS) problemesStopRecorder();
  }, 250);
}

// Runs a write, then refreshes. On failure the panel stays as is, with its content.
async function problemesSubmit(write, done) {
  problemes.busy = true;
  problemes.error = '';
  renderProblemesPanel();
  try {
    await write();
  } catch (error) {
    console.error(error);
    problemes.busy = false;
    problemes.error = "L'envoi a échoué. Réessaie.";
    renderProblemes();
    return;
  }
  problemes.busy = false;
  if (problemes.draft) problemesFreeDraft(problemes.draft);
  Object.assign(problemes, { draft: null, selectedId: null });
  renderProblemes();
  syncHash();
  await buildProblemes();
  done?.();
}

function problemesSave() {
  const { x, y, photo, voice } = problemes.draft;
  const map = problemes.map;
  const known = new Set((problemes.rows || []).map(row => row.id));
  return problemesSubmit(() => problemes.backend.create({ map, x, y, photo, voice }), () => {
    problemes.landedId = problemes.rows?.find(row => !known.has(row.id))?.id;
    renderProblemesMap();
    setTimeout(() => { problemes.landedId = null; }, 1000);
    problemesToast(problemes.error || !problemes.rows ? 'Bien vu !' : `Bien vu ! ${problemesSignales(problemesLoggedThisWeek())}`);
  });
}

function problemesFix(id) {
  if (problemes.busy) return;
  return problemesSubmit(() => problemes.backend.fix(id), () => problemesToast('Réglé', { undo: () => problemesReopen(id) }));
}

function problemesReopen(id) {
  if (!problemes.busy) return problemesSubmit(() => problemes.backend.reopen(id));
}
