// Arya's natural voice: turns text into speech with Sarvam AI (Bulbul), an Indian text-to-speech service.
// The Sarvam key stays here on the server (Vercel env var SARVAM_API_KEY) and never reaches the browser.
// If the key is missing or Sarvam fails, the site falls back to the phone's built-in voice.
export const config = { runtime: "edge" };

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async function handler(req) {
  if (req.method !== "POST") return json(405, { error: "post_only" });
  const key = process.env.SARVAM_API_KEY;
  if (!key) return json(501, { error: "no_voice_key" });
  const code = process.env.ARYA_CODE;
  if (code && req.headers.get("x-arya-code") !== code) return json(401, { error: "wrong_code" });
  let body; try { body = await req.json(); } catch { return json(400, { error: "bad_json" }); }
  const text = String(body.text || "").replace(/\s+/g, " ").trim().slice(0, 1500);
  if (!text) return json(400, { error: "no_text" });
  const lang = /[\u0900-\u097F]/.test(text) ? "hi-IN" : "en-IN";
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 15000);
  try {
    const r = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST", signal: ac.signal,
      headers: { "content-type": "application/json", "api-subscription-key": key },
      body: JSON.stringify({
        text, target_language_code: lang,
        model: process.env.ARYA_TTS_MODEL || "bulbul:v3",
        speaker: process.env.ARYA_TTS_SPEAKER || "ishita",
        pace: Number(process.env.ARYA_TTS_PACE || 1),
      }),
    });
    if (!r.ok) { const e = await r.text(); return json(502, { error: "sarvam_" + r.status, detail: e.slice(0, 300) }); }
    const d = await r.json();
    const audio = (d.audios || [])[0];
    if (!audio) return json(502, { error: "no_audio" });
    return json(200, { audio, mime: "audio/wav" });
  } catch (e) { return json(504, { error: "voice_timeout" }); }
  finally { clearTimeout(t); }
}
