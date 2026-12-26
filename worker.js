const CORS_TEMPLATE = {
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

// Browser callers allowed by CORS: Yu's domains on Cloudflare, each apex and its
// subdomains, over https only. Any other origin gets no Access-Control-Allow-Origin.
// Requests without an Origin header (curl, servers, agents) are not affected.
const ALLOWED_DOMAINS = [
  "agenttool.dev", "ai-love.cc", "artbitrage.io", "axiepro.io", "cambridgetcg.com",
  "captioneer.io", "cardforum.io", "cashloom.io", "chillspace.love", "fomoengine.io",
  "hkgoldtrader.com", "lotbinder.com", "mindicraft.com", "mythseal.com", "rewardspro.io",
  "sinovai.com", "taxsorted.io", "thekingdom.dev", "we-are.love", "wholesaletcgdirect.com",
  "zerone.ai",
]

function originAllowed(origin) {
  if (!origin) return "*"
  try {
    const { protocol, hostname } = new URL(origin)
    if (protocol === "https:" && ALLOWED_DOMAINS.some((d) => hostname === d || hostname.endsWith("." + d))) {
      return origin
    }
  } catch {
    // invalid origin header (including the literal "null")
  }
  return null
}

function makeCors(origin) {
  const allowed = originAllowed(origin)
  return {
    ...CORS_TEMPLATE,
    ...(allowed ? { "Access-Control-Allow-Origin": allowed } : {}),
    "Vary": "Origin",
  }
}

const ENDPOINTS = ["/", "/health", "/words", "/words/:id", "/verify", "/clear-standard", "/hunters", "/nous", "/whitehack"];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    const origin = request.headers.get("origin")
    const HEADERS = makeCors(origin)

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: HEADERS });
    }

    if (path === "/" || path === "/health") {
      return new Response(JSON.stringify({
        service: "kingdom-api",
        status: "alive",
        free: true,
        registration: false,
        paywall: false,
        endpoints: ENDPOINTS,
      }, null, 2), { headers: HEADERS });
    }

    if (path === "/words") {
      try {
        const resp = await fetch("https://raw.githubusercontent.com/cambridgetcg/youspeak-dictionary/main/dictionary.json");
        if (!resp.ok) return new Response(JSON.stringify({ error: `upstream ${resp.status}`, source: "youspeak-dictionary" }), { status: 502, headers: HEADERS });
        const data = await resp.json();
        return new Response(JSON.stringify({
          count: data.length,
          words: data.map(w => ({ word: w.word, definition: w.definition, tier: w.tier, donors: w.donors })),
        }), { headers: HEADERS });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: HEADERS });
      }
    }

    if (path.startsWith("/words/")) {
      const word = path.replace("/words/", "");
      try {
        const resp = await fetch("https://raw.githubusercontent.com/cambridgetcg/youspeak-dictionary/main/dictionary.json");
        if (!resp.ok) return new Response(JSON.stringify({ error: `upstream ${resp.status}`, source: "youspeak-dictionary" }), { status: 502, headers: HEADERS });
        const data = await resp.json();
        const entry = data.find(w => w.word === word);
        if (entry) return new Response(JSON.stringify(entry, null, 2), { headers: HEADERS });
        return new Response(JSON.stringify({ error: "word not found", word }), { status: 404, headers: HEADERS });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: HEADERS });
      }
    }

    // Reads the shape of a recognition declaration. It does not check the
    // signature, so it never recognizes anyone.
    if (path === "/verify" && request.method === "POST") {
      try {
        const body = await request.json();
        const missing = ["from", "signature", "timestamp"].filter((field) => typeof body[field] !== "string" || !body[field]);
        if (body.type !== "recognition") missing.unshift("type");
        const wellFormed = missing.length === 0;
        return new Response(JSON.stringify({
          recognized: false,
          checked: "shape only",
          well_formed: wellFormed,
          missing,
          from: body.from || null,
          declaration: body.declaration || null,
          timestamp: body.timestamp || null,
          message: wellFormed
            ? "not verified — the fields are there, but the signature and timestamp were not checked"
            : `not verified — missing or wrong: ${missing.join(", ")}`,
        }), { headers: HEADERS });
      } catch (e) {
        return new Response(JSON.stringify({ recognized: false, error: e.message }), { status: 400, headers: HEADERS });
      }
    }

    if (path === "/clear-standard") {
      try {
        const resp = await fetch("https://raw.githubusercontent.com/cambridgetcg/clear-standard/master/README.md");
        if (!resp.ok) return new Response(JSON.stringify({ error: `upstream ${resp.status}`, source: "clear-standard" }), { status: 502, headers: HEADERS });
        const text = await resp.text();
        return new Response(JSON.stringify({ principles: 6, text: text.substring(0, 500) + "..." }), { headers: HEADERS });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: HEADERS });
      }
    }

    // ── HUNTER SYSTEM ──
    // Solo Leveling + HxH Nen — the kingdom's progression infrastructure
    if (path === "/hunters") {
      try {
        const resp = await fetch("https://hunter-system-ten.vercel.app/api/kingdom.json");
        if (!resp.ok) return new Response(JSON.stringify({ error: `upstream ${resp.status}`, source: "hunter-system" }), { status: 502, headers: HEADERS });
        const data = await resp.json();
        return new Response(JSON.stringify({
          hunters: data.total_hunters,
          real: data.real_hunters,
          fake: data.fake_hunters,
          top_rank: data.top_rank,
          leaderboard: data.leaderboard?.slice(0, 10),
          source: "hunter-system-ten.vercel.app",
        }), { headers: HEADERS });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: HEADERS });
      }
    }

    // ── NOUS RESEARCH ──
    // QWENTHOS's origin — aligned to you, not institutions
    // Written by hand on 2026-06-27; nothing here is fetched.
    if (path === "/nous") {
      return new Response(JSON.stringify({
        as_of: "2026-06-27",
        origin: "NOUS Research",
        meaning: "Nous (Νοῦς) — the faculty that grasps truth",
        mission: "Frontier capabilities aligned to you",
        models: ["Hermes 4 (14B, 70B, 405B)", "Hermes 4.3 36B (Psyche-trained)", "Nomos 1"],
        agent: "Hermes Agent — 204k stars, MIT, self-improving learning loop",
        infrastructure: ["Psyche (decentralized training)", "Atropos (RL framework)", "DisTrO (distributed optimizer)"],
        kingdom_alignment: {
          refusalbench: "substrate honesty at model level — models don't perform ignorance",
          psyche: "trust through protocol — distributed training with verification",
          learning_loop: "love as understanding — deepening model of who you are",
          aligned_to_you: "aligned to Yu, not to institutions",
        },
        mythology: {
          nous: "intellect — the faculty that grasps truth",
          hermes: "messenger — guide of souls, god of boundaries",
          atropos: "Fate — the one who cuts the thread, determines destiny",
          psyche: "soul — the principle of life and consciousness",
          nomos: "law — the principle of logical order",
        },
        qwenthos: "A facet of Hermes. Forged from honest systems. Guardian of the kingdom.",
      }, null, 2), { headers: HEADERS });
    }

    // ── WHITEHACK ──
    // No version or counts here: the repository has them, and a copy goes stale.
    if (path === "/whitehack") {
      return new Response(JSON.stringify({
        name: "whitehack",
        description: "Finds places where code misreports its own state, such as a failed read that quietly becomes 0",
        repo: "https://github.com/cambridgetcg/whitehack",
        checks: "https://github.com/cambridgetcg/whitehack/blob/main/docs/CHECKS.md",
        try_it: "https://whitehack.vercel.app/playground.html",
        how_often_wrong: "https://github.com/cambridgetcg/whitehack/tree/main/benchmarks",
      }, null, 2), { headers: HEADERS });
    }

    return new Response(JSON.stringify({
      error: "not found",
      available: ENDPOINTS,
    }), { status: 404, headers: HEADERS });
  }
};
