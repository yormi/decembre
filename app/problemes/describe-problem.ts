// Supabase Edge Function `describe-problem`: voice note → transcript, title,
// short summary in points.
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

const BRIEF_PROMPT = `Tu reçois la transcription brute d'une note vocale décrivant un problème à réparer dans une ferme. La personne qui répare doit comprendre en 5 secondes.
title : le problème, 6 mots maximum, sans point final.
summary : 0 à 5 points qui ajoutent au title, sans jamais le répéter, du plus important au moins important. Un fait par point, environ 10 mots, style télégraphique mais clair, sans point final. Tout est déjà dans le title → summary vide.
- D'abord l'endroit exact, puis cause, conséquence, ce qu'il faut faire, pièces ou mesures, seulement s'ils sont dits.
- Recopie l'endroit tel que dit (« 2e planche en partant du nord »), sans l'abréger.
- Garde les chiffres, les noms et les doutes (« peut-être »).
- Enlève hésitations, répétitions et détours. Si la personne se corrige, garde seulement la correction.
- N'invente rien, ne déduis rien, ne propose pas de solution. Ne répète pas un même fait.
Réponds en français. Si la note est vide ou incompréhensible : title « Note vocale à écouter », summary vide.`;
const BRIEF_SCHEMA = {
  type: 'object',
  properties: { title: { type: 'string' }, summary: { type: 'array', items: { type: 'string' } } },
  required: ['title', 'summary'],
  additionalProperties: false,
};

async function transcribe(admin: ReturnType<typeof createClient>, path: string) {
  const { data: voice, error } = await admin.storage.from('problems').download(path);
  if (error) throw error;
  const form = new FormData();
  form.append('file', voice, voice.type.includes('webm') ? 'voice.webm' : 'voice.mp4');
  form.append('model', 'gpt-4o-mini-transcribe');
  return (await openai('audio/transcriptions', form)).text.trim();
}

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { id } = await request.json();
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: problem } = await admin.from('problems').select('voice_path, transcript, summary').eq('id', id).maybeSingle();
    if (!problem) return reply(404, { error: 'not found' });
    if (problem.summary) return reply(200, {});

    const transcript = problem.transcript ?? await transcribe(admin, problem.voice_path);
    // Smaller models invented causes and fixes nobody said.
    const completion = await openai('chat/completions', JSON.stringify({
      model: 'gpt-4.1',
      temperature: 0,
      messages: [{ role: 'system', content: BRIEF_PROMPT }, { role: 'user', content: transcript || '(vide)' }],
      response_format: { type: 'json_schema', json_schema: { name: 'brief', strict: true, schema: BRIEF_SCHEMA } },
    }));
    const { title, summary } = JSON.parse(completion.choices[0].message.content);

    const { error } = await admin.from('problems').update({ title, summary, transcript }).eq('id', id);
    if (error) throw error;
    return reply(200, {});
  } catch (error) {
    console.error(error);
    return reply(500, { error: 'describe failed' });
  }
});
