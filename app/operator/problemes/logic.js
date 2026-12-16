// Problèmes page. Spec: app/operator/problemes/user-stories.md

const PROBLEMES_ICONS = {
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  microphone: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
};
const problemesIcon = name =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PROBLEMES_ICONS[name]}</svg>`;
const problemesEscape = text =>
  String(text).replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);

const problemes = {
  backend: null,
  signedIn: false,
  rows: null,
  map: 'serre',
  selectedId: null,
  draft: null,        // { x, y, photo, voice, photoUrl, voiceUrl }
  fixPhoto: null,
  recorder: null,
  busy: false,
  error: '',
};

function problemesHashSegments() {
  return [problemes.map, problemes.selectedId].filter(Boolean);
}

function setProblemesView(map, selectedId) {
  if (!PROBLEMES_MAPS[map]) map = problemes.map;
  if (map === problemes.map && (selectedId || null) === problemes.selectedId) return;
  problemesDiscardDraft();
  problemes.map = map;
  problemes.selectedId = selectedId || null;
  problemes.fixPhoto = null;
  problemes.error = '';
  renderProblemes();
  syncHash();
}

async function buildProblemes() {
  renderProblemes();
  try {
    if (!problemes.backend) {
      problemes.backend = PROBLEMES_CONFIGURED ? await createSupabaseBackend() : createDemoBackend();
    }
    problemes.signedIn = await problemes.backend.isSignedIn();
    if (problemes.signedIn) problemes.rows = await problemes.backend.list();
    problemes.error = '';
  } catch (error) {
    console.error(error);
    problemes.error = 'Connexion impossible. Vérifie le réseau.';
  }
  renderProblemes();
}

function renderProblemes() {
  renderProblemesBody();
  renderProblemesSheet();
}

const openProblemes = () => (problemes.rows || []).filter(row => !row.fixed_at);
const selectedProbleme = () => openProblemes().find(row => row.id === problemes.selectedId);

function renderProblemesBody() {
  const body = document.getElementById('problemes-body');
  if (problemes.backend && !problemes.signedIn && !problemes.error) {
    if (!body.querySelector('form')) body.innerHTML = `
      <form class="problemes-login" onsubmit="problemesSignIn(event)">
        <input name="email" type="email" autocomplete="username" placeholder="Courriel" aria-label="Courriel" required>
        <input name="password" type="password" autocomplete="current-password" placeholder="Mot de passe" aria-label="Mot de passe" required>
        <button class="problemes-primary">Se connecter</button>
        <div class="problemes-error" role="alert"></div>
      </form>`;
    return;
  }
  if (!problemes.rows) {
    body.innerHTML = problemes.error
      ? `<div class="problemes-error">${problemes.error}</div><button class="problemes-link" onclick="buildProblemes()">Réessayer</button>`
      : '<div class="problemes-message">Chargement…</div>';
    return;
  }
  const open = openProblemes();
  const loggedThisWeek = problemes.rows.filter(row => new Date(row.logged_at) >= problemesWeekStart()).length;
  const onMap = open.filter(row => row.map === problemes.map);
  body.innerHTML = `
    <div class="crop-toggle">${Object.entries(PROBLEMES_MAPS).map(([key, map]) =>
      `<button class="crop-btn ${key === problemes.map ? 'active' : ''}" onclick="setProblemesView('${key}')">${map.label}</button>`).join('')}
    </div>
    <div class="problemes-counts"><span><b>${open.length}</b>à régler</span><span><b>${loggedThisWeek}</b>signalés cette semaine</span></div>
    ${problemesMapSvg(onMap)}
    <div>${onMap.map(problemesRow).join('')}</div>`;
}

function problemesMapSvg(rows) {
  const map = PROBLEMES_MAPS[problemes.map];
  const margin = map.width * 0.05;
  const unit = (map.width + 2 * margin) / 100;
  const zones = map.zones.map(zone => `
    <rect class="zone-${zone.kind}" x="${zone.x}" y="${zone.y}" width="${zone.width}" height="${zone.height}"/>${problemesBeds(zone)}
    ${zone.label ? `<text x="${zone.x + zone.width / 2}" y="${zone.y + zone.height / 2}" font-size="${3 * unit}">${zone.label}</text>` : ''}`).join('');
  const bays = (map.bayLines || []).map(y => `<line class="bay-line" x1="0" x2="${map.width}" y1="${y}" y2="${y}"/>`).join('')
    + (map.bayLabels || []).map((y, index) => `<text x="${map.width - 6 * unit}" y="${y}" font-size="${2.6 * unit}">Baie ${index + 1}</text>`).join('');
  const equipment = (map.equipment || []).map(item => {
    const shape = item.kind === 'tank'
      ? `<circle class="item-tank" cx="${item.x + item.width / 2}" cy="${item.y + item.height / 2}" r="${item.width / 2}"/>`
      : `<rect class="item-${item.kind}" x="${item.x}" y="${item.y}" width="${item.width}" height="${item.height}"/>`;
    const label = item.label
      ? `<text class="item-label" x="9.5" y="${item.labelY || item.y + item.height / 2}" font-size="${2.7 * unit}">${item.label}</text>` : '';
    return shape + label;
  }).join('');
  const north = map.north === 'up'
    ? `<text x="${map.width / 2}" y="${-margin / 2}" font-size="${3 * unit}">↑ N</text>`
    : `<text x="${map.width - 5 * unit}" y="${4 * unit}" font-size="${3 * unit}">← N</text>`;
  const pin = (x, y, className, attributes) =>
    `<g class="problemes-pin ${className}" ${attributes}><circle cx="${x}" cy="${y}" r="${5 * unit}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${2.2 * unit}" stroke-width="${0.6 * unit}"/></g>`;
  const pins = rows.map(row => pin(Number(row.x), Number(row.y), row.id === problemes.selectedId ? 'selected' : '',
    `data-id="${problemesEscape(row.id)}"`)).join('');
  const draft = problemes.draft ? pin(problemes.draft.x, problemes.draft.y, 'draft', 'pointer-events="none"') : '';
  return `<svg class="problemes-map" viewBox="${-margin} ${-margin} ${map.width + 2 * margin} ${map.height + 2 * margin}" role="img" aria-label="Carte : ${map.label}" onclick="problemesMapTapped(event)">${zones}${bays}${equipment}${north}${pins}${draft}</svg>`;
}

function problemesBeds(zone) {
  if (!zone.spacing) return '';
  const count = Math.floor(zone.height / zone.spacing);
  const start = zone.y + (zone.height - (count - 1) * zone.spacing) / 2;
  return Array.from({ length: count }, (_, index) =>
    `<line class="bed" x1="${zone.x + 1}" x2="${zone.x + zone.width - 1}" y1="${start + index * zone.spacing}" y2="${start + index * zone.spacing}"/>`).join('');
}

function problemesWho(row) {
  return `<span class="problemes-person">${problemesEscape(row.logged_by)}</span>`;
}
function problemesWhen(row) {
  return new Date(row.logged_at).toLocaleDateString('fr-CA', { weekday: 'short', day: 'numeric', month: 'short' });
}

function problemesRow(row) {
  const media = row.photo ? `<img src="${problemesEscape(row.photo)}" alt="" loading="lazy">` : problemesIcon('microphone');
  return `<button class="problemes-row" data-id="${problemesEscape(row.id)}" onclick="setProblemesView(problemes.map, this.dataset.id)">
    ${media}<span>${problemesWho(row)}<small>${problemesWhen(row)}</small></span></button>`;
}

function renderProblemesSheet() {
  const sheet = document.getElementById('problemes-sheet');
  const selected = selectedProbleme();
  const visible = !!(problemes.draft || selected);
  sheet.innerHTML = problemes.draft ? problemesDraftSheet() : selected ? problemesDetailSheet(selected) : '';
  sheet.hidden = !visible;
  const body = document.getElementById('problemes-body');
  body.style.paddingBottom = visible ? sheet.offsetHeight + 'px' : '';
  const pin = visible && body.querySelector('.problemes-pin.draft, .problemes-pin.selected');
  if (!pin) return;
  const box = pin.getBoundingClientRect();
  const hiddenBy = box.bottom + 16 - (window.innerHeight - sheet.offsetHeight);
  if (hiddenBy > 0) window.scrollBy({ top: hiddenBy, behavior: 'smooth' });
  else if (box.top < 16) window.scrollBy({ top: box.top - 16, behavior: 'smooth' });
}

const problemesSheetHead = content =>
  `<div class="problemes-sheet-head"><span>${content}</span><button class="problemes-close" onclick="problemesCloseSheet()" aria-label="Fermer">${problemesIcon('close')}</button></div>`;
const problemesSheetError = () =>
  problemes.error ? `<div class="problemes-error" role="alert">${problemes.error}</div>` : '';

function problemesDraftSheet() {
  const { photoUrl, voiceUrl } = problemes.draft;
  const recording = !!problemes.recorder;
  const ready = (photoUrl || voiceUrl) && !recording && !problemes.busy;
  return `${problemesSheetHead('Nouveau problème')}
    <div class="problemes-capture">
      <button class="problemes-tool" onclick="problemesPickPhoto()" aria-label="Photo" ${problemes.busy ? 'disabled' : ''}>${photoUrl ? `<img src="${photoUrl}" alt="">` : problemesIcon('camera') + 'Photo'}</button>
      <button class="problemes-tool ${recording ? 'recording' : ''}" onclick="problemesToggleRecording()" ${problemes.busy ? 'disabled' : ''}>${recording
        ? problemesIcon('stop') + '<span id="problemes-timer">0:00</span>'
        : problemesIcon('microphone') + (voiceUrl ? 'Recommencer' : 'Note vocale')}</button>
    </div>
    ${voiceUrl && !recording ? `<audio controls src="${voiceUrl}"></audio>` : ''}
    ${problemesSheetError()}
    <button class="problemes-primary" onclick="problemesSave()" ${ready ? '' : 'disabled'}>${problemes.busy ? 'Envoi…' : 'Enregistrer'}</button>`;
}

function problemesDetailSheet(row) {
  return `${problemesSheetHead(`${problemesWho(row)} · ${problemesWhen(row)}`)}
    ${row.photo ? `<img class="problemes-photo" src="${problemesEscape(row.photo)}" alt="Photo du problème">` : ''}
    ${row.voice ? `<audio controls src="${problemesEscape(row.voice)}"></audio>` : ''}
    ${problemesSheetError()}
    <button class="problemes-primary" onclick="problemesFix()" ${problemes.busy ? 'disabled' : ''}>${problemes.busy ? 'Envoi…' : 'Réglé'}</button>
    <button class="problemes-link" onclick="problemesPickPhoto()" ${problemes.busy ? 'disabled' : ''}>${problemes.fixPhoto ? 'Photo de la réparation ajoutée ✓' : 'Ajouter une photo de la réparation'}</button>`;
}

async function problemesSignIn(event) {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button');
  const message = form.querySelector('.problemes-error');
  button.disabled = true;
  message.textContent = '';
  try {
    await problemes.backend.signIn(form.email.value.trim(), form.password.value);
    await buildProblemes();
  } catch (error) {
    console.error(error);
    message.textContent = 'Connexion refusée. Vérifie le courriel et le mot de passe.';
    button.disabled = false;
  }
}

function problemesMapTapped(event) {
  if (problemes.busy) return;
  const pin = event.target.closest('.problemes-pin');
  if (pin && !problemes.draft) { setProblemesView(problemes.map, pin.dataset.id); return; }
  const svg = event.currentTarget;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const position = { x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 };
  problemes.selectedId = null;
  problemes.fixPhoto = null;
  problemes.error = '';
  if (problemes.draft) {
    // Only the pin moves: redrawing the sheet would reset a running recording's timer.
    Object.assign(problemes.draft, position);
    renderProblemesBody();
    document.getElementById('problemes-body').style.paddingBottom = document.getElementById('problemes-sheet').offsetHeight + 'px';
  } else {
    problemes.draft = position;
    renderProblemes();
  }
  syncHash();
}

function problemesDiscardDraft() {
  if (problemes.recorder) {
    problemes.recorder.onstop = null;
    problemesStopRecorder();
  }
  if (problemes.draft) [problemes.draft.photoUrl, problemes.draft.voiceUrl].filter(Boolean).forEach(url => URL.revokeObjectURL(url));
  problemes.draft = null;
}

function problemesCloseSheet() {
  if (problemes.busy) return;
  problemesDiscardDraft();
  problemes.selectedId = null;
  problemes.fixPhoto = null;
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
  const selectedId = problemes.selectedId;
  try {
    const photo = await problemesShrinkPhoto(file);
    if (target && target === problemes.draft) {
      if (target.photoUrl) URL.revokeObjectURL(target.photoUrl);
      target.photo = photo;
      target.photoUrl = URL.createObjectURL(photo);
    } else if (selectedId && selectedId === problemes.selectedId) {
      problemes.fixPhoto = photo;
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
  recorder.stream.getTracks().forEach(track => track.stop());
}

async function problemesToggleRecording() {
  if (problemes.recorder) { problemesStopRecorder(); return; }
  const draft = problemes.draft;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    console.error(error);
    problemes.error = 'Micro bloqué. Autorise le micro pour ce site.';
    renderProblemesSheet();
    return;
  }
  if (draft !== problemes.draft || problemes.recorder) { stream.getTracks().forEach(track => track.stop()); return; }
  // mp4 first: plays on every phone; webm doesn't on older iPhones.
  const mimeType = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm'].find(type => MediaRecorder.isTypeSupported(type));
  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];
  recorder.ondataavailable = event => chunks.push(event.data);
  recorder.onstop = () => {
    if (draft.voiceUrl) URL.revokeObjectURL(draft.voiceUrl);
    draft.voice = new Blob(chunks, { type: recorder.mimeType.split(';')[0] });
    draft.voiceUrl = URL.createObjectURL(draft.voice);
    renderProblemesSheet();
  };
  recorder.start();
  problemes.recorder = recorder;
  problemes.error = '';
  renderProblemesSheet();
  const startedAt = Date.now();
  recorder.timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    const timer = document.getElementById('problemes-timer');
    if (timer) timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }, 250);
}

// Runs a write, then refreshes. On failure the sheet stays open with its content.
async function problemesSubmit(write) {
  problemes.busy = true;
  problemes.error = '';
  renderProblemesSheet();
  try {
    await write();
  } catch (error) {
    console.error(error);
    problemes.busy = false;
    problemes.error = "L'envoi a échoué. Réessaie.";
    renderProblemesSheet();
    return;
  }
  problemes.busy = false;
  problemesCloseSheet();
  await buildProblemes();
}

function problemesSave() {
  const { x, y, photo, voice } = problemes.draft;
  const map = problemes.map;
  return problemesSubmit(() => problemes.backend.create({ map, x, y, photo, voice }));
}

function problemesFix() {
  const { selectedId, fixPhoto } = problemes;
  return problemesSubmit(() => problemes.backend.fix(selectedId, fixPhoto));
}
