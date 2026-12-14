import { json } from './_lib/http.js';

// Renderer B: an image model through Vercel AI Gateway. It repaints one reference as watercolour.
// Auth: AI_GATEWAY_API_KEY if set, otherwise the deployment's own Vercel OIDC token.
// POST { image: dataURL, palette: [hex], keep: [text], avoid: [text], note: text }

const MODEL = process.env.OUTERMIND_IMAGE_MODEL || 'google/gemini-3.1-flash-image-preview';

async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString() || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' });
  const key = process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
  if (!key) return json(res, 501, { error: 'No image model is connected to this deployment.' });
  let input;
  try { input = await body(req); } catch { return json(res, 400, { error: 'Bad request.' }); }
  if (!/^data:image\/(jpeg|png|webp);base64,/.test(input.image || '') || input.image.length > 4_000_000) return json(res, 400, { error: 'Send the reference as a JPEG or PNG data URL under 3 MB.' });
  const list = (a, n) => (Array.isArray(a) ? a : []).slice(0, n).map(s => String(s).slice(0, 160));
  const prompt = [
    'Repaint this reference as a loose watercolour illustration on warm off-white paper.',
    'Keep the subject and composition recognisable. Soft wet edges, visible paper grain, no ink outlines, no text.',
    list(input.palette, 6).length ? `Use only these colours: ${list(input.palette, 6).join(', ')}.` : '',
    list(input.keep, 8).length ? `Keep: ${list(input.keep, 8).join('; ')}.` : '',
    list(input.avoid, 8).length ? `Avoid: ${list(input.avoid, 8).join('; ')}.` : '',
    input.note ? `Also: ${String(input.note).slice(0, 400)}` : '',
    'Return one image only.',
  ].filter(Boolean).join(' ');
  try {
    const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        modalities: ['text', 'image'],
        stream: false,
        messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: input.image } }] }],
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return json(res, r.status === 402 ? 402 : 502, { error: data.error?.message || `The image model answered ${r.status}.` });
    const url = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    if (!url) return json(res, 502, { error: 'The image model returned no image.' });
    return json(res, 200, { image: url, model: MODEL, prompt });
  } catch (err) {
    return json(res, 502, { error: err.message || 'The image model could not be reached.' });
  }
}
