// translate-memory: Czech <-> English translation for family "Memories & stories".
// The Gemini key is read server-side from Supabase Vault (never shipped to the browser).
// Callers must present a valid family session token (p_token) belonging to an editor or admin.

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const MODELS = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
const MAX_LEN = 6000;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

async function rpc(fn: string, args: unknown) {
  const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: { apikey: SERVICE_KEY, Authorization: "Bearer " + SERVICE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error("rpc " + fn + " HTTP " + r.status);
  return await r.json();
}

let cachedKey = "";
async function geminiKey(): Promise<string> {
  const env = Deno.env.get("GEMINI_API_KEY");
  if (env) return env;
  if (cachedKey) return cachedKey;
  const k = await rpc("ft_translation_key", {});
  cachedKey = typeof k === "string" ? k : "";
  return cachedKey;
}

function guessLang(t: string): "en" | "cs" {
  if (/[ěščřžýáíéůúťďňĚŠČŘŽÝÁÍÉŮÚŤĎŇ]/.test(t)) return "cs";
  const w = " " + t.toLowerCase().replace(/[^a-zá-ž]+/g, " ") + " ";
  const cs = [" a ", " je ", " jsem ", " jsme ", " byl ", " byla ", " byli ", " na ", " se ", " ze ", " jako ", " kdyz ", " ale ", " taky ", " moc ", " nam ", " jeho ", " jeji "];
  return cs.filter((x) => w.includes(x)).length >= 2 ? "cs" : "en";
}

const PROMPT = `You translate short family memories and stories between Czech and English for a private family tree website.
Detect whether the text is written in Czech or English.
Then give BOTH versions: the English version and the Czech version. The version in the original language must be exactly the original text, unchanged.
Translate faithfully, warmly and naturally, the way a family member would tell the story in the other language. Keep names, nicknames, places, dates and the writer's tone. Keep paragraph breaks.
Return only JSON: {"lang_original":"en" or "cs","body_en":"...","body_cs":"..."}`;

async function translate(text: string) {
  const key = await geminiKey();
  if (!key) throw new Error("translation key unavailable");
  let lastErr = "";
  for (const model of MODELS) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        signal: ctl.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: PROMPT }] },
          contents: [{ role: "user", parts: [{ text }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: { lang_original: { type: "STRING", enum: ["en", "cs"] }, body_en: { type: "STRING" }, body_cs: { type: "STRING" } },
              required: ["lang_original", "body_en", "body_cs"],
            },
          },
        }),
      });
      clearTimeout(timer);
      if (!r.ok) { lastErr = model + " HTTP " + r.status; continue; }
      const d = await r.json();
      const out = d?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") || "";
      const o = JSON.parse(out);
      let lang: "en" | "cs" = o.lang_original === "cs" ? "cs" : o.lang_original === "en" ? "en" : guessLang(text);
      // Trust strong diacritic evidence over the model's label.
      if (/[ěščřžůťďň]/i.test(text)) lang = "cs";
      let en = String(o.body_en || "").trim();
      let cs = String(o.body_cs || "").trim();
      if (lang === "en") en = text; else cs = text;
      if (!en || !cs) { lastErr = model + " empty translation"; continue; }
      return { lang_original: lang, body_en: en, body_cs: cs, model };
    } catch (e) {
      lastErr = model + " " + (e instanceof Error ? e.message : String(e));
    }
  }
  throw new Error(lastErr || "translation failed");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body: { p_token?: string; text?: string; p_text?: string } = {};
  try { body = await req.json(); } catch (_) { return json({ error: "Bad request" }, 400); }
  const token = String(body.p_token || "");
  const text = String(body.text ?? body.p_text ?? "").trim();
  let info: { ok?: boolean; role?: string; must_change?: boolean } = {};
  try { info = token ? await rpc("session_info", { p_token: token }) : {}; } catch (_) { return json({ error: "Could not check login" }, 503); }
  if (!info || !info.ok || info.must_change) return json({ error: "not authorized" }, 401);
  if (info.role !== "admin" && info.role !== "editor") return json({ error: "view-only" }, 403);
  if (!text) return json({ error: "empty text" }, 400);
  if (text.length > MAX_LEN) return json({ error: "text too long" }, 400);
  try {
    return json(await translate(text));
  } catch (e) {
    console.error("translate failed:", e instanceof Error ? e.message : e);
    return json({ error: "translation failed" }, 502);
  }
});
