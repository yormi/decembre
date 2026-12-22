// Supabase Edge Function `live-transcription`: short-lived OpenAI key, so the
// phone can stream the microphone straight to OpenAI. Secret: OPENAI_API_KEY.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const token = (request.headers.get('Authorization') ?? '').replace('Bearer ', '');
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
    const { data: { user } } = await client.auth.getUser(token);
    if (!user) return reply(401, { error: 'sign in' });

    const response = await fetch('https://api.openai.com/v1/realtime/client_secrets', {
      method: 'POST',
      headers: { Authorization: `Bearer ${Deno.env.get('OPENAI_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session: {
          type: 'transcription',
          audio: { input: { transcription: { model: 'gpt-realtime-whisper', language: 'fr' }, turn_detection: null } },
        },
      }),
    });
    if (!response.ok) throw new Error(`OpenAI ${response.status}: ${await response.text()}`);
    return reply(200, { key: (await response.json()).value });
  } catch (error) {
    console.error(error);
    return reply(500, { error: 'live transcription failed' });
  }
});
