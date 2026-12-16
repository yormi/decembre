// Supabase Edge Function `describe-problem`: voice note → transcript + title.
// Deploy: Supabase → Edge Functions → new function, paste this file.
// Secret to set: OPENAI_API_KEY.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

async function openai(path: string, body: FormData | string) {
  const headers: Record<string, string> = { Authorization: `Bearer ${Deno.env.get('OPENAI_API_KEY')}` };
  if (typeof body === 'string') headers['Content-Type'] = 'application/json';
  const response = await fetch(`https://api.openai.com/v1/${path}`, { method: 'POST', headers, body });
  if (!response.ok) throw new Error(`OpenAI ${response.status}: ${await response.text()}`);
  return response.json();
}

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { id } = await request.json();
    const url = Deno.env.get('SUPABASE_URL')!;
    // Read as the caller: row security rejects anyone who isn't signed in.
    const caller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: request.headers.get('Authorization') ?? '' } },
    });
    const { data: problem } = await caller.from('problems').select('voice_path, title').eq('id', id).maybeSingle();
    if (!problem) return reply(404, { error: 'not found' });
    if (problem.title) return reply(200, {});

    const { data: voice, error: downloadError } = await caller.storage.from('problems').download(problem.voice_path);
    if (downloadError) throw downloadError;
    const form = new FormData();
    form.append('file', voice, voice.type.includes('webm') ? 'voice.webm' : 'voice.mp4');
    form.append('model', 'gpt-4o-mini-transcribe');
    const transcript = (await openai('audio/transcriptions', form)).text.trim();

    const completion = await openai('chat/completions', JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: "Tu reçois la transcription d'une note vocale décrivant un problème à réparer dans une ferme. Réponds seulement par un titre en français, 6 mots maximum, sans guillemets ni point final. N'invente rien. Si la note est vide ou incompréhensible : Note vocale à écouter" },
        { role: 'user', content: transcript || '(vide)' },
      ],
    }));
    const title = completion.choices[0].message.content.trim();

    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { error } = await admin.from('problems').update({ title, transcript }).eq('id', id);
    if (error) throw error;
    return reply(200, {});
  } catch (error) {
    console.error(error);
    return reply(500, { error: 'describe failed' });
  }
});
