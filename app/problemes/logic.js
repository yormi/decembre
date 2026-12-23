// Problèmes page. Spec: app/problemes/user-stories.md

const PROBLEMES_ICONS = {
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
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

// Computer layout: list and map side by side, sheet as a right-hand panel.
const problemesIsWide = () => window.innerWidth >= 900;
let problemesWasWide = problemesIsWide();
window.addEventListener('resize', () => {
  if (problemesIsWide() === problemesWasWide) return;
  problemesWasWide = problemesIsWide();
  renderProblemesBody();
  if (!problemes.draft) renderProblemesSheet();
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

function renderProblemes() {
  renderProblemesBody();
  renderProblemesSheet();
}

const openProblemes = () => (problemes.rows || []).filter(row => !row.fixed_at);
const selectedProbleme = () => (problemes.rows || []).find(row => row.id === problemes.selectedId);

function renderProblemesBody() {
  const body = document.getElementById('problemes-body');
  const adding = problemes.view === 'signaler';
  const previousView = document.getElementById('problemes-view');
  const scroll = previousView && previousView.dataset.map === problemes.map ? [previousView.scrollLeft, previousView.scrollTop] : [0, 0];
  const count = openProblemes().length;
  body.innerHTML = `
    <div class="problemes-main">
      <div class="problemes-tabs">${Object.entries(PROBLEMES_VIEWS).map(([view, label]) =>
        `<button class="${view === problemes.view ? 'active' : ''}" onclick="setProblemesView('${view}')">${label}${view === 'a-regler' && count ? `<small>${count}</small>` : ''}</button>`).join('')}
      </div>
      ${problemesBodyError()}
      ${adding ? '<p class="problemes-prompt">Touche l’endroit du problème</p>' : problemesReview()}
    </div>
    ${adding || problemesIsWide() ? problemesMapColumn() : ''}`;
  const view = document.getElementById('problemes-view');
  if (!view) return;
  view.style.setProperty('--steady', Math.min(1, 400 / view.clientWidth));
  view.classList.toggle('zoomed', problemes.zoom > 1.5);
  [view.scrollLeft, view.scrollTop] = scroll;
  problemesWirePinch(view);
}

function problemesBodyError() {
  if (!problemes.error || problemes.draft || selectedProbleme()) return '';
  return `<div class="problemes-error" role="alert">${problemes.error}</div>
    ${problemes.rows ? '' : '<button class="problemes-quiet" onclick="buildProblemes()">Réessayer</button>'}`;
}

const problemesLoggedThisWeek = () =>
  problemes.rows.filter(row => new Date(row.logged_at) >= problemesWeekStart()).length;
const problemesSignales = count => `${count} signalé${count > 1 ? 's' : ''} cette semaine`;

// Everything to fix on both maps, by place.
function problemesReview() {
  if (!problemes.rows) return problemes.error ? '' : '<p class="problemes-note">Chargement…</p>';
  const open = openProblemes();
  const fixed = problemes.rows.filter(row => row.fixed_at)
    .sort((first, second) => second.fixed_at.localeCompare(first.fixed_at));
  const groups = Object.entries(PROBLEMES_MAPS).map(([key, map]) => {
    const rows = open.filter(row => row.map === key);
    return rows.length ? `<section class="problemes-group"><h2>${map.label}</h2>${rows.map(problemesRow).join('')}</section>` : '';
  }).join('');
  return `<p class="problemes-note">${problemesSignales(problemesLoggedThisWeek())}</p>
    ${groups || '<p class="problemes-prompt">Rien à régler</p>'}
    ${fixed.length ? `<button class="problemes-quiet" onclick="problemesToggleFixed()" aria-expanded="${problemes.showFixed}">${problemes.showFixed ? 'Masquer les réglés' : `Réglés (${fixed.length})`}</button>` : ''}
    ${problemes.showFixed ? `<div class="problemes-fixed">${fixed.map(problemesRow).join('')}</div>` : ''}`;
}

function problemesMapColumn() {
  const map = PROBLEMES_MAPS[problemes.map];
  const ratio = (map.height / map.width + 0.1) / 1.1;
  const selected = selectedProbleme();
  const rows = openProblemes().filter(row => row.map === problemes.map);
  return `<div class="problemes-map-column">
    <div class="problemes-maps">${Object.entries(PROBLEMES_MAPS).map(([key, { label }]) =>
      `<button class="${key === problemes.map ? 'active' : ''}" onclick="setProblemesView('', '${key}')">${label}</button>`).join('')}
    </div>
    <div class="problemes-stage ${problemes.view === 'signaler' ? 'adding' : ''}" style="--ratio:${ratio}">
      <div id="problemes-view" class="problemes-view" data-map="${problemes.map}" style="--zoom:${problemes.zoom}">${problemesMapSvg(selected?.fixed_at ? [...rows, selected] : rows)}</div>
      <div class="problemes-zoom">
        <button onclick="problemesSetZoom(problemes.zoom * 1.6)" aria-label="Agrandir">${problemesIcon('plus')}</button>
        <button onclick="problemesSetZoom(problemes.zoom / 1.6)" aria-label="Réduire">${problemesIcon('minus')}</button>
      </div>
    </div>
  </div>`;
}

const PROBLEMES_MAX_ZOOM = 5;

// Text and pins keep their screen size while the drawing zooms (--zoom).
// `around` = one problem: a still close-up of its spot.
function problemesMapSvg(rows, around) {
  const map = PROBLEMES_MAPS[around ? around.map : problemes.map];
  const margin = map.width * 0.05;
  const box = { x: -margin, y: -margin, width: map.width + 2 * margin, height: map.height + 2 * margin };
  if (around) {
    const width = Math.min(60, box.width);
    const height = width * 0.45;
    const within = (centre, size, start, length) => Math.min(Math.max(centre - size / 2, start), start + length - size);
    Object.assign(box, { x: within(Number(around.x), width, box.x, box.width), y: within(Number(around.y), height, box.y, box.height), width, height });
  }
  const unit = box.width / 100;
  const atPoint = (x, y, className, attributes, content) =>
    `<g transform="translate(${x} ${y})" class="${className}" ${attributes}><g class="problemes-steady">${content}</g></g>`;
  const label = ({ x, y, text, anchor = 'middle', zoomed }) => atPoint(x, y, zoomed ? 'zoomed-label' : '', '',
    `<text font-size="${2.9 * unit}" text-anchor="${anchor}">${text}</text>`);
  const pin = (x, y, className, attributes) => atPoint(x, y, `problemes-pin ${className}`, attributes,
    `<circle r="${5 * unit}" fill="transparent"/><circle class="dot" r="${1.9 * unit}" stroke-width="${0.5 * unit}"/>`);
  const pinClass = ({ id }) => id === problemes.selectedId ? 'selected' : id === problemes.landedId ? 'landed' : '';
  return `<svg class="problemes-map" viewBox="${box.x} ${box.y} ${box.width} ${box.height}" role="img" aria-label="Carte : ${map.label}" ${around ? '' : 'onclick="problemesMapTapped(event)"'}>
    <defs>${PROBLEMES_PATTERNS}</defs>
    <g class="problemes-drawing">${map.drawing}</g>${map.labels.map(label).join('')}
    ${rows.map(row => pin(Number(row.x), Number(row.y), pinClass(row), `data-id="${problemesEscape(row.id)}"`)).join('')}
    ${problemes.draft && !around ? pin(problemes.draft.x, problemes.draft.y, 'draft', 'pointer-events="none"') : ''}</svg>`;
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

function problemesRow(row) {
  const id = problemesEscape(row.id);
  const when = row.fixed_at ? `réglé ${problemesDate(row.fixed_at)}` : problemesDate(row.logged_at);
  const place = problemesPlace(row, !!row.fixed_at);
  return `<div class="problemes-row ${row.id === problemes.selectedId ? 'selected' : ''}">
    <button class="problemes-open" data-id="${id}" onclick="setProblemesView('', '${row.map}', this.dataset.id)">
      <span><b>${problemesTitle(row)}</b><small>${[place, when].filter(Boolean).join(' · ')}</small></span>${row.photo ? `<img src="${problemesEscape(row.photo)}" alt="" loading="lazy">` : ''}</button>
    ${row.fixed_at
      ? `<button class="problemes-quiet" data-id="${id}" onclick="problemesReopen(this.dataset.id)">Rouvrir</button>`
      : `<button class="problemes-check" data-id="${id}" onclick="problemesFix(this.dataset.id)" aria-label="Marquer réglé">${problemesIcon('check')}</button>`}</div>`;
}

function problemesToggleFixed() {
  problemes.showFixed = !problemes.showFixed;
  renderProblemesBody();
}

function renderProblemesSheet() {
  const sheet = document.getElementById('problemes-sheet');
  const selected = selectedProbleme();
  const visible = !!(problemes.draft || selected);
  sheet.innerHTML = problemes.draft ? problemesDraftSheet() : selected ? problemesDetailSheet(selected) : '';
  sheet.hidden = !visible;
  const body = document.getElementById('problemes-body');
  body.classList.toggle('with-panel', visible);
  body.style.paddingBottom = visible && !problemesIsWide() ? sheet.offsetHeight + 'px' : '';
  const pin = visible && body.querySelector('.problemes-pin.draft, .problemes-pin.selected');
  if (!pin) return;
  const view = document.getElementById('problemes-view');
  const viewBox = view.getBoundingClientRect();
  const before = pin.getBoundingClientRect();
  if (before.left < viewBox.left || before.right > viewBox.right || before.top < viewBox.top || before.bottom > viewBox.bottom) {
    view.scrollLeft += before.left - viewBox.left - viewBox.width / 2;
    view.scrollTop += before.top - viewBox.top - viewBox.height / 2;
  }
  if (problemesIsWide()) return;
  const box = pin.getBoundingClientRect();
  const hiddenBy = box.bottom + 16 - (window.innerHeight - sheet.offsetHeight);
  if (hiddenBy > 0) window.scrollBy({ top: hiddenBy, behavior: 'smooth' });
  else if (box.top < 16) window.scrollBy({ top: box.top - 16, behavior: 'smooth' });
}

const problemesSheetHead = content =>
  `<div class="problemes-sheet-head"><span>${content}</span><button class="problemes-close" onclick="problemesCloseSheet()" aria-label="Fermer">${problemesIcon('close')}</button></div>`;
const problemesSheetError = () =>
  problemes.error ? `<div class="problemes-error" role="alert">${problemes.error}</div>` : '';

// Voice note first, then its text with an optional photo.
function problemesDraftSheet() {
  const { photoUrl, voiceUrl } = problemes.draft;
  if (problemes.recorder || !voiceUrl) return problemesVoiceStep();
  const disabled = problemes.busy ? 'disabled' : '';
  return `${problemesSheetHead('')}
    ${problemesLiveText()}
    <div class="problemes-voice">${problemesPlayer(voiceUrl)}<button class="problemes-quiet" onclick="problemesToggleRecording()" ${disabled}>Refaire</button></div>
    ${photoUrl ? `<img class="problemes-photo" src="${photoUrl}" alt="Photo du problème">` : ''}
    <button class="problemes-add-photo" onclick="problemesPickPhoto()" ${disabled}>${problemesIcon('camera')}<span>${photoUrl ? 'Reprendre la photo' : 'Ajouter une photo<small>Un doigt qui pointe le problème</small>'}</span></button>
    ${problemesSheetError()}
    <button class="problemes-primary" onclick="problemesSave()" ${disabled}>${problemes.busy ? 'Envoi…' : 'Enregistrer'}</button>`;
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
  return `<div class="problemes-live" id="problemes-live">${problemesEscape(liveText || (liveFailed ? 'Le texte apparaîtra après l’enregistrement.' : ''))}</div>`;
}

function problemesVoiceStep() {
  const recording = !!problemes.recorder;
  return `${problemesSheetHead('')}
    ${recording ? problemesLiveText() : '<div class="problemes-ask">Décris le problème</div>'}
    <button class="problemes-round ${recording ? 'recording' : ''}" onclick="problemesToggleRecording()" aria-label="${recording ? 'Arrêter' : 'Enregistrer la note vocale'}">${problemesIcon(recording ? 'stop' : 'microphone')}</button>
    <div class="problemes-timer" id="problemes-timer">${recording ? '0:00' : ''}</div>
    ${problemesSheetError()}`;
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

function problemesDetailSheet(row) {
  return `${problemesSheetHead(`${problemesPlace(row, true)} · ${problemesDate(row.logged_at)}`)}
    <div class="problemes-title">${problemesTitle(row)}</div>
    ${problemesSummary(row)}
    ${row.photo ? `<img class="problemes-photo" src="${problemesEscape(row.photo)}" alt="Photo du problème">` : ''}
    ${problemesIsWide() ? '' : `<div class="problemes-close-up zoomed">${problemesMapSvg([row], row)}</div>`}
    ${row.voice ? `<div class="problemes-voice">${problemesPlayer(row.voice)}</div>` : ''}
    ${row.summary?.length ? `<details class="problemes-full"><summary>Transcription complète</summary>${problemesEscape(row.transcript)}</details>` : ''}
    <div class="problemes-sheet-foot">${problemesSheetError()}
      <button class="problemes-primary" data-id="${problemesEscape(row.id)}" onclick="${row.fixed_at ? 'problemesReopen' : 'problemesFix'}(this.dataset.id)" ${problemes.busy ? 'disabled' : ''}>${problemes.busy ? 'Envoi…' : row.fixed_at ? 'Rouvrir' : 'Marquer réglé'}</button>
    </div>`;
}

// Summarizes every problem still without a summary; also catches up after a failure, once
// per visit. Redraws only the page body, so an open sheet isn't interrupted.
async function problemesDescribePending() {
  const pending = openProblemes().filter(row => !row.summary && !problemes.describeTried.has(row.id));
  await Promise.all(pending.map(async ({ id }) => {
    problemes.describeTried.add(id);
    problemes.describing.add(id);
    renderProblemesBody();
    try {
      await problemes.backend.describe(id);
      problemes.rows = await problemes.backend.list();
    } catch (error) {
      console.error(error);
    }
    problemes.describing.delete(id);
    renderProblemesBody();
  }));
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
    // Only the pin moves: redrawing the sheet would reset a running recording's timer.
    Object.assign(problemes.draft, position);
    renderProblemesBody();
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

function problemesCloseSheet() {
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
  renderProblemesSheet();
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
    renderProblemesSheet();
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
    if (draft === problemes.draft) renderProblemesSheet();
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
  renderProblemesSheet();
  const startedAt = Date.now();
  recorder.timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    const timer = document.getElementById('problemes-timer');
    if (timer) timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    if (seconds >= PROBLEMES_VOICE_SECONDS) problemesStopRecorder();
  }, 250);
}

// Runs a write, then refreshes. On failure the sheet stays open with its content.
async function problemesSubmit(write, done) {
  problemes.busy = true;
  problemes.error = '';
  renderProblemesSheet();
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
    renderProblemesBody();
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
