// Cloudflare Pages version of src/worker.js (same API). Elena avatar: serves the page and keeps the Anam API key on the server.
// Secrets (set in Cloudflare → Worker → Settings → Variables and Secrets):
//   ANAM_API_KEY  required, your key from lab.anam.ai
//   ACCESS_CODE   optional but recommended, visitors must type it to use the avatar
//   MAX_MINUTES   optional, longest allowed session (default 10)
const ANAM = 'https://api.anam.ai/v1';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function handle(request, env) {
    const url = new URL(request.url);
    const route = url.pathname.slice(4); // e.g. /avatars

    if (route === '/config') return json({ server: true, needsCode: !!env.ACCESS_CODE });
    if (!env.ANAM_API_KEY) return json({ error: 'Λείπει το ANAM_API_KEY στον server.' }, 500);
    if (env.ACCESS_CODE && request.headers.get('X-Access-Code') !== env.ACCESS_CODE)
      return json({ error: 'Λάθος κωδικός πρόσβασης.' }, 401);

    const auth = { Authorization: `Bearer ${env.ANAM_API_KEY}` };
    const pass = (r) => new Response(r.body, { status: r.status, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store' } });

    if (request.method === 'GET' && (route === '/avatars' || route === '/voices')) {
      const q = new URLSearchParams();
      for (const k of ['page', 'perPage', 'gender', 'language', 'search', 'renderStyle']) {
        const v = url.searchParams.get(k);
        if (v) q.set(k, v);
      }
      return pass(await fetch(`${ANAM}${route}?${q}`, { headers: auth }));
    }

    if (request.method === 'POST' && route === '/avatars') {
      const len = +request.headers.get('Content-Length') || 0;
      if (len > 5 * 1024 * 1024) return json({ error: 'Η φωτογραφία είναι πολύ μεγάλη.' }, 413);
      return pass(await fetch(`${ANAM}/avatars`, {
        method: 'POST',
        headers: { ...auth, 'Content-Type': request.headers.get('Content-Type') },
        body: request.body,
      }));
    }

    if (request.method === 'POST' && route === '/session-token') {
      let b;
      try { b = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
      const maxMin = Math.max(1, Number(env.MAX_MINUTES) || 10);
      const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : undefined);
      const personaConfig = {
        name: str(b.name, 60) || 'Ελένη',
        avatarId: str(b.avatarId, 64),
        voiceId: str(b.voiceId, 64),
        llmId: str(b.llmId, 64) || undefined,
        systemPrompt: str(b.systemPrompt, 4000),
        languageCode: 'el',
        maxSessionLengthSeconds: Math.min(Math.max(60, Number(b.maxSessionLengthSeconds) || 300), maxMin * 60),
      };
      const r = await fetch(`${ANAM}/auth/session-token`, {
        method: 'POST',
        headers: { ...auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({ personaConfig }),
      });
      if (!r.ok) return pass(r);
      const { sessionToken } = await r.json();
      return json({ sessionToken });
    }

    return json({ error: 'Not found' }, 404);
}

export const onRequest = ({ request, env }) => handle(request, env);
