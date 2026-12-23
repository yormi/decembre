// Both backends expose: list, create, describe, liveKey, fix, reopen.
// describe(id) transcribes the voice note and writes title and summary.
// liveKey() → short-lived OpenAI key for on-screen transcription.
// list() → every problem, fixed ones included, media as playable URLs.

const PROBLEMES_CONFIGURED = !!(PROBLEMES_SUPABASE_URL && PROBLEMES_SUPABASE_KEY);
const PROBLEMES_AVAILABLE = PROBLEMES_CONFIGURED || location.hostname === 'localhost';

function problemesWeekStart() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7);
}

function problemesLoadScript(source) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = source;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error('script')); };
    document.head.appendChild(script);
  });
}

async function createSupabaseBackend() {
  if (!window.supabase) {
    await problemesLoadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
  }
  const client = window.supabase.createClient(PROBLEMES_SUPABASE_URL, PROBLEMES_SUPABASE_KEY, { auth: { persistSession: false } });
  const bucket = client.storage.from('problems');
  const unwrap = ({ data, error }) => { if (error) throw error; return data; };
  const upload = async (path, blob) => {
    unwrap(await bucket.upload(path, blob, { contentType: blob.type.split(';')[0] }));
    return path;
  };
  return {
    list: async () => {
      const rows = unwrap(await client.from('problems').select('id, map, x, y, photo_path, voice_path, title, transcript, summary, logged_at, fixed_at')
        .order('logged_at', { ascending: false }));
      const paths = rows.flatMap(row => [row.photo_path, row.voice_path]).filter(Boolean);
      const signed = paths.length ? unwrap(await bucket.createSignedUrls(paths, 12 * 3600)) : [];
      const urls = Object.fromEntries(signed.map(entry => [entry.path, entry.signedUrl]));
      return rows.map(row => ({ ...row, photo: urls[row.photo_path], voice: urls[row.voice_path] }));
    },
    // A fresh id per attempt: a retry after a failed insert never collides with
    // files already uploaded.
    create: async ({ map, x, y, photo, voice }) => {
      const id = crypto.randomUUID();
      const [photo_path, voice_path] = await Promise.all([
        photo ? upload(`${id}/photo`, photo) : null, upload(`${id}/voice`, voice),
      ]);
      unwrap(await client.from('problems').insert({ id, map, x, y, photo_path, voice_path }));
    },
    liveKey: async () => unwrap(await client.functions.invoke('live-transcription')).key,
    describe: async id => { unwrap(await client.functions.invoke('describe-problem', { body: { id } })); },
    fix: async id => { unwrap(await client.rpc('fix_problem', { problem_id: id })); },
    reopen: async id => { unwrap(await client.rpc('reopen_problem', { problem_id: id })); },
  };
}

// Localhost only, until config.js is filled. Nothing survives a reload.
function createDemoBackend() {
  const hoursAgo = hours => new Date(Date.now() - hours * 3600e3).toISOString();
  const photo = 'apple-touch-icon.png';
  const rows = [
    { id: 'demo-1', map: 'serre', x: 30, y: 52, photo, title: 'Raccord qui fuit', summary: ['Raccord fuit un peu', 'Au bout de la planche', "Quand l'irrigation part"], transcript: "Exemple : le raccord au bout de la planche fuit un peu quand l'irrigation part.", logged_at: hoursAgo(3) },
    { id: 'demo-2', map: 'serre', x: 82, y: 104, photo, title: 'Attache de plant cassée', summary: ['Attache lâchée', 'Plant penche dans l’allée'], transcript: 'Exemple : une attache a lâché, le plant penche dans l’allée.', logged_at: hoursAgo(200) },
    { id: 'demo-3', map: 'grange', x: 14, y: 8, photo, title: 'Porte qui colle', summary: ['Porte colle', 'Il faut pousser fort pour ouvrir'], transcript: 'Exemple : la porte colle, il faut pousser fort pour ouvrir.', logged_at: hoursAgo(50) },
  ];
  return {
    list: async () => rows.map(row => ({ ...row })),
    create: async ({ map, x, y, photo, voice }) => {
      rows.unshift({
        id: crypto.randomUUID(), map, x, y, logged_at: new Date().toISOString(),
        photo: photo && URL.createObjectURL(photo), voice: URL.createObjectURL(voice),
      });
    },
    liveKey: async () => { throw new Error('demo'); },
    describe: async id => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      Object.assign(rows.find(row => row.id === id), { title: 'Titre automatique (démo)', summary: ['Les points importants apparaîtront ici'], transcript: 'La transcription apparaîtra ici.' });
    },
    fix: async id => { rows.find(row => row.id === id).fixed_at = new Date().toISOString(); },
    reopen: async id => { rows.find(row => row.id === id).fixed_at = null; },
  };
}
