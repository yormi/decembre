// Both backends expose: isSignedIn, signIn, list, create, fix.
// list() → open problems + those logged this week, media as playable URLs.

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
  const client = window.supabase.createClient(PROBLEMES_SUPABASE_URL, PROBLEMES_SUPABASE_KEY);
  const bucket = client.storage.from('problems');
  const unwrap = ({ data, error }) => { if (error) throw error; return data; };
  const upload = async (path, blob) => {
    if (!blob) return null;
    unwrap(await bucket.upload(path, blob, { contentType: blob.type.split(';')[0] }));
    return path;
  };
  return {
    isSignedIn: async () => !!unwrap(await client.auth.getSession()).session,
    signIn: async (email, password) => unwrap(await client.auth.signInWithPassword({ email, password })),
    list: async () => {
      const rows = unwrap(await client.from('problems').select('*')
        .or(`fixed_at.is.null,logged_at.gte.${problemesWeekStart().toISOString()}`)
        .order('logged_at', { ascending: false }));
      const paths = rows.filter(row => !row.fixed_at)
        .flatMap(row => [row.photo_path, row.voice_path]).filter(Boolean);
      const signed = paths.length ? unwrap(await bucket.createSignedUrls(paths, 12 * 3600)) : [];
      const urls = Object.fromEntries(signed.map(entry => [entry.path, entry.signedUrl]));
      return rows.map(row => ({ ...row, photo: urls[row.photo_path], voice: urls[row.voice_path] }));
    },
    // A fresh id per attempt: a retry after a failed insert never collides with
    // files already uploaded.
    create: async ({ map, x, y, photo, voice }) => {
      const id = crypto.randomUUID();
      const [photo_path, voice_path] = await Promise.all([
        upload(`${id}/photo`, photo), upload(`${id}/voice`, voice),
      ]);
      unwrap(await client.from('problems').insert({ id, map, x, y, photo_path, voice_path }));
    },
    fix: async (id, photo) => {
      const path = await upload(`${id}/fix-${crypto.randomUUID()}`, photo);
      unwrap(await client.rpc('fix_problem', { problem_id: id, photo_path: path }));
    },
  };
}

// Localhost only, until config.js is filled. Nothing survives a reload.
function createDemoBackend() {
  const hoursAgo = hours => new Date(Date.now() - hours * 3600e3).toISOString();
  const photo = 'apple-touch-icon.png';
  const rows = [
    { id: 'demo-1', map: 'serre', x: 30, y: 52, photo, logged_by: 'exemple', logged_at: hoursAgo(3) },
    { id: 'demo-2', map: 'serre', x: 82, y: 104, photo, logged_by: 'exemple', logged_at: hoursAgo(200) },
    { id: 'demo-3', map: 'grange', x: 14, y: 8, photo, logged_by: 'exemple', logged_at: hoursAgo(50) },
  ];
  return {
    isSignedIn: async () => true,
    signIn: async () => {},
    list: async () => rows.map(row => ({ ...row })),
    create: async ({ map, x, y, photo, voice }) => {
      rows.unshift({
        id: crypto.randomUUID(), map, x, y, logged_by: 'exemple', logged_at: new Date().toISOString(),
        photo: photo && URL.createObjectURL(photo), voice: voice && URL.createObjectURL(voice),
      });
    },
    fix: async id => { rows.find(row => row.id === id).fixed_at = new Date().toISOString(); },
  };
}
