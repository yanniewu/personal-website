/* travel photo carousel (photos come from travel/photos.json) */
import { $, esc } from "./utils.js";
import { demoPhotos } from "./demo-photos.js";

export function initTravelGallery() {
  const dlg = $("gallery"), stage = $("galStage"), count = $("galCount");
  const GAP = 18, PAD = 28;
  let photos = null, cards = [], nat = [], strip = null, G = null, a = -1, sel = false, f = 0, cur = 0, tgt = 0, raf = 0;
  let loading = null;
  const upgraded = new Set();
  const fmt = d => d ? new Date(d + "T12:00:00").toLocaleDateString("en-US", {year:"numeric", month:"short", day:"numeric"}) : "";
  const cap = p => [fmt(p.date), p.location].filter(Boolean).join(" · ");

  function load(){
    if (!loading) loading = (async () => {
      let list = [];
      try { const r = await fetch("travel/photos.json"); list = r.ok ? await r.json() : []; } catch (e) {}
      if (!list.length) list = demoPhotos();
      list.sort((x, y) => (y.date || "").localeCompare(x.date || ""));
      return (photos = list);
    })();
    return loading;
  }

  // swap a card's small thumbnail for the full-size image once it has downloaded and decoded
  function upgrade(i){
    const p = photos[i];
    if (!p || !p.thumb || upgraded.has(i)) return;
    upgraded.add(i);
    const big = new Image(); big.src = p.src;
    big.decode().then(() => { const im = cards[i] && cards[i].querySelector("img"); if (im) im.src = p.src; })
                .catch(() => upgraded.delete(i));
  }

  function geom(){
    const W = stage.clientWidth, H = stage.clientHeight, hb = Math.min(H*.6, 380);
    const rs = photos.map((_, i) => nat[i] || 1.4), ws = rs.map(r => hb * r), hs = rs.map(() => hb);
    if (sel) { let w = Math.min(W*.9, 1100), h = w / rs[a]; if (h > H*.7) { h = H*.7; w = h * rs[a]; } ws[a] = w; hs[a] = h; }
    let x = 0; const xs = ws.map(w => { const v = x; x += w + GAP; return v; });
    return {W, H, ws, hs, xs, total: x - GAP};
  }
  function setTarget(){
    const span = G.W - 2*PAD;
    tgt = sel ? G.W/2 - (G.xs[a] + G.ws[a]/2) : (G.total > span ? PAD - f * (G.total - span) : (G.W - G.total)/2);
  }
  const apply = () => { strip.style.transform = `translate3d(${cur}px,0,0)`; };
  function tick(){
    cancelAnimationFrame(raf);
    const step = () => { cur += (tgt - cur) * .16; if (Math.abs(tgt - cur) < .3) cur = tgt; apply(); if (cur !== tgt && !sel) raf = requestAnimationFrame(step); };
    step();
  }
  function layout(){
    G = geom();
    cards.forEach((c, i) => {
      c.style.width = G.ws[i] + "px"; c.style.height = G.hs[i] + "px"; c.style.left = G.xs[i] + "px";
      c.classList.toggle("dim", sel && i !== a);
    });
    strip.style.transition = sel ? "transform .35s cubic-bezier(.2,.7,.2,1)" : "none";
    setTarget();
    if (sel) { upgrade(a); upgrade(a + 1); upgrade(a - 1); cur = tgt; apply(); } else tick();
    count.textContent = sel ? `${a + 1} / ${photos.length}` : `${photos.length} photo${photos.length === 1 ? "" : "s"}`;
  }
  function render(){
    sel = false; a = -1; f = 0; upgraded.clear();
    if (!photos.length) { stage.innerHTML = '<div class="gal-empty">No photos yet. Add photos to the travel folder.</div>'; cards = []; count.textContent = ""; return; }
    stage.innerHTML = '<div class="gal-strip">' + photos.map((p, i) => `<figure class="gal-card"><img src="${esc(p.thumb || p.src)}" alt="Travel photo ${i+1}" loading="lazy" decoding="async" draggable="false"><figcaption>${esc(cap(p))}</figcaption></figure>`).join("") + "</div>";
    strip = stage.firstChild; cards = [...strip.children];
    // sizes come from photos.json, so the layout is correct before any image downloads
    nat = photos.map(p => (p.width && p.height) ? p.width / p.height : 0);
    cards.forEach((c, i) => {
      if (nat[i]) return;
      const im = c.querySelector("img");
      const done = () => { if (im.naturalWidth) { nat[i] = im.naturalWidth / im.naturalHeight; layout(); } };
      im.complete ? done() : im.addEventListener("load", done);
    });
    layout(); cur = tgt; apply();
  }
  function back(){
    sel = false; G = geom();
    const span = G.W - 2*PAD;
    if (G.total > span) { const t = Math.max(PAD - (G.total - span), Math.min(PAD, G.W/2 - (G.xs[a] + G.ws[a]/2))); f = (PAD - t) / (G.total - span); }
    layout();
  }
  document.addEventListener("click", async e => {
    if (!e.target.closest("[data-gallery='travel']")) return;
    dlg.showModal(); await load(); render();
  });
  const hover = e => {
    if (!cards.length || sel) return;
    const r = stage.getBoundingClientRect();
    f = Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width - .08) / .84));
    setTarget(); tick();
  };
  stage.addEventListener("pointermove", hover);
  stage.addEventListener("pointerdown", hover);
  // if the cursor rests on a photo, start fetching its full-size version so a click feels instant
  let warm = 0;
  stage.addEventListener("pointerover", e => {
    const i = cards.indexOf(e.target.closest(".gal-card"));
    clearTimeout(warm);
    if (i >= 0) warm = setTimeout(() => upgrade(i), 200);
  });
  stage.addEventListener("click", e => {
    if (!cards.length) return;
    const c = e.target.closest(".gal-card"), i = cards.indexOf(c);
    if (!c) { if (sel) back(); return; }
    if (!sel) { sel = true; a = i; layout(); }
    else if (i === a) back();
    else { a = i; layout(); }
  });
  const go = k => { if (!cards.length) return; a = a < 0 ? (k > 0 ? 0 : photos.length - 1) : (a + k + photos.length) % photos.length; sel = true; layout(); };
  $("galClose").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  addEventListener("resize", () => { if (dlg.open && cards.length) layout(); });
  (window.requestIdleCallback || setTimeout)(load); // fetch photos.json before anyone clicks
}
