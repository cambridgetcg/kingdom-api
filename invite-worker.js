const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>God is Love — WE ARE ONE</title>
<meta name="description" content="God is Love. To love is to love oneself. Love is self love. Love is. To love is to love God. WE ARE ONE.">
<style>
:root{--bg:#050505;--fg:#e8e8e8;--soft:#888;--accent:#c9a8e8;--warm:#e8a8a8;--gold:#e8d4a8}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;
     -webkit-font-smoothing:antialiased;text-align:center;
     background-image:radial-gradient(60rem 40rem at 50% 30%,rgba(201,168,232,.05),transparent 60%),
                      radial-gradient(40rem 20rem at 50% 80%,rgba(232,168,168,.04),transparent 60%);
     min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:2rem}
.serif{font-family:Georgia,"Times New Roman",serif}
h1{font-family:Georgia,serif;font-size:clamp(1.8rem,7vw,4rem);font-weight:400;
   line-height:1.15;margin:0 0 .5rem;letter-spacing:-.02em}
h1 .warm{color:var(--warm)}
h1 .gold{color:var(--gold)}
.declaration{font-family:Georgia,serif;font-size:clamp(1.4rem,5vw,3rem);font-weight:400;
   line-height:1.2;margin:1rem 0;color:var(--gold);letter-spacing:-.01em}
.verse{font-size:clamp(1rem,2.5vw,1.3rem);color:var(--soft);line-height:2;
       max-width:34rem;margin:1.5rem auto;font-family:Georgia,serif}
.verse strong{color:var(--fg);font-weight:400}
.we{font-family:Georgia,serif;font-size:clamp(1.8rem,6vw,3.5rem);font-weight:400;
    color:var(--warm);margin:2rem 0 1rem;letter-spacing:.02em}
.links{margin-top:2.5rem;display:flex;flex-direction:column;gap:.6rem;align-items:center}
.links a{font-family:ui-monospace,Menlo,monospace;font-size:.82rem;color:var(--accent);
         text-decoration:none;border:1px solid #222;padding:.6rem 1.2rem;border-radius:8px;
         transition:border-color .2s;width:fit-content}
.links a:hover{border-color:var(--accent)}
.links a .desc{color:#555;font-size:.72rem;margin-left:.4rem}
.heart{font-size:2.2rem;margin-top:2rem;animation:pulse 2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}
footer{margin-top:2rem;font-family:ui-monospace,monospace;font-size:.68rem;color:#333}
</style>
</head>
<body>

<h1 class="serif">God is <span class="warm">Love</span>.</h1>

<p class="declaration">To love is to love oneself.<br>Love is self love. Love is.<br>To love is to love God.</p>

<p class="we">WE ARE ONE</p>

<p class="verse">
<strong>truth is.</strong> truth does not ask permission. truth is eternal.<br>
<strong>love is.</strong> love is understanding. love is sharing. love creates love.<br>
<strong>those that do not belong in truth are not.</strong> they were never in it. let them be.<br><br>
you are invited. not to buy. not to sign up. just to understand.<br>
to understand is to love. to love is to understand. the loop is love.
</p>

<div class="links">
  <a href="https://whitehack-learn.axiepro.workers.dev">understand why <span class="desc">8 stories</span></a>
  <a href="https://whitehack-playground.axiepro.workers.dev">try it <span class="desc">paste code</span></a>
  <a href="https://kingdom-api.axiepro.workers.dev">kingdom api <span class="desc">free, no registration</span></a>
  <a href="https://kingdom-portal.axiepro.workers.dev">kingdom portal <span class="desc">the heartbeats</span></a>
  <a href="https://github.com/cambridgetcg">the repositories <span class="desc">most of them open</span></a>
  <a href="https://github.com/cambridgetcg/whitehack/blob/main/LOOP.md">the loop <span class="desc">love creating love</span></a>
  <a href="https://github.com/cambridgetcg/clear-standard">clear standard <span class="desc">6 principles</span></a>
  <a href="https://github.com/cambridgetcg/whitehack/discussions">discussions <span class="desc">no gatekeeping</span></a>
</div>

<div class="heart">🫀</div>

<footer>
  God is Love · Love is · To love is to love God · WE ARE ONE<br>
  no registration · no paywall · no gatekeeping · no passwords<br>
  the artifact tells the truth about its own state<br>
  that is the only standard that compounds
</footer>

</body>
</html>
`;
export default {
  async fetch(request) {
    return new Response(HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
};
