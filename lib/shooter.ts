import { EN, HI, hk, pick } from './data';
import { adBreak, adSlot, fillAds } from './ads';
import { track } from './track';

export function initShooter(root: HTMLElement, o: { india: boolean }) {
  root.innerHTML = `<div class="bar" data-r="opts"${o.india ? '' : ' hidden'}></div>
  <div class="stage" data-r="stage"><canvas></canvas><div class="ov" data-r="ov"></div></div>
  <p class="hint">Type a word to lock on, finish it to fire. A wrong key costs 5 points and breaks the lock.</p>`;
  const r = (n: string) => root.querySelector(`[data-r="${n}"]`) as HTMLElement;
  const cv = root.querySelector('canvas') as HTMLCanvasElement, ctx = cv.getContext('2d') as any;
  let W = 0, H = 0, G: any = null, lang = 'en', stars: number[][] = [], raf = 0;
  const title = o.india ? 'Akshar shooter' : 'Word shooter';
  function size() {
    const d = devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: 60 }, () => [Math.random() * W, Math.random() * H, Math.random() * 1.4 + 0.3]);
    if (!G || !G.run) draw();
  }
  const ro = new ResizeObserver(size); ro.observe(r('stage'));
  function opts() {
    if (!o.india) return;
    r('opts').innerHTML = [['en', 'English'], ['hi', 'हिन्दी']].map(([v, l]) => `<button data-v="${v}" class="${lang === v ? 'on' : ''}">${l}</button>`).join('');
  }
  r('opts').onclick = (e: any) => { const b = e.target.closest('button'); if (!b) return; b.blur(); lang = b.dataset.v; opts(); if (G) G.run = false; G = null; idle(); };
  // Resolve theme colours (light-dark() vars) to real rgb values the canvas understands.
  const probe = document.createElement('span'); probe.style.display = 'none'; root.appendChild(probe);
  const css = (v: string) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  const fam = (v: string, f: string) => (getComputedStyle(document.documentElement).getPropertyValue(v).trim() || f);
  const font = () => (lang === 'hi' ? `700 22px ${fam('--font-deva', '"Noto Sans Devanagari"')},sans-serif` : `700 20px ${fam('--font-mono', '"JetBrains Mono"')},monospace`);
  function overlay(html: string) {
    const ov = r('ov'); ov.hidden = !html; ov.innerHTML = html || '';
    const b = ov.querySelector('button') as HTMLElement; if (b) b.onclick = start;
  }
  function idle() { opts(); size(); overlay(`<div><h2>${title}</h2><p>Type the falling words before they land. Three lives.</p><button class="btn pri">Start</button></div>`); }
  function start() {
    G = { words: [], buf: '', tgt: null, score: 0, lives: 3, lvl: 1, kills: 0, next: 0, parts: [], beam: null, flash: 0, run: true, keys: 0, miss: 0, last: performance.now() };
    overlay(''); raf = requestAnimationFrame(loop); track('shooter_start', { lang, edition: o.india ? 'india' : 'global' });
  }
  function spawn() {
    const pool = lang === 'hi' ? HI : EN.filter((w) => w.length > 2 && w.length < 9); let t: string, n = 0;
    do { t = pick(pool); n++; } while (n < 20 && G.words.some((w: any) => w.t[0] === t[0]));
    ctx.font = font(); const tw = ctx.measureText(t).width;
    G.words.push({ t, x: 20 + Math.random() * Math.max(1, W - tw - 40), y: -10, v: 24 + G.lvl * 6 + Math.random() * 10, w: tw });
  }
  function loop(now: number) {
    if (!G || !G.run) return; const dt = Math.min(0.05, (now - G.last) / 1e3); G.last = now;
    G.next -= dt; if (G.next <= 0) { spawn(); G.next = Math.max(0.75, 2.1 - G.lvl * 0.12); }
    for (const w of [...G.words]) { w.y += w.v * dt; if (w.y > H - 54) { G.words.splice(G.words.indexOf(w), 1); G.lives--; G.flash = 0.3; if (G.tgt === w) { G.tgt = null; G.buf = ''; } } }
    G.parts = G.parts.filter((p: any) => (p.l -= dt) > 0); G.parts.forEach((p: any) => { p.x += p.vx * dt; p.y += p.vy * dt; });
    if (G.beam && (G.beam.l -= dt) <= 0) G.beam = null; G.flash = Math.max(0, G.flash - dt);
    draw();
    if (G.lives <= 0) {
      G.run = false;
      const acc = Math.round((100 * (G.keys - G.miss)) / Math.max(1, G.keys));
      overlay(`<div><h2>${G.score}</h2><p>Level ${G.lvl} · ${G.kills} words · ${acc}% accuracy</p><button class="btn pri">Play again</button>${adSlot()}</div>`);
      track('shooter_over', { lang, edition: o.india ? 'india' : 'global', score: G.score, level: G.lvl, words: G.kills, accuracy: acc });
      fillAds(r('ov')); adBreak('shooter-game-over'); return;
    }
    raf = requestAnimationFrame(loop);
  }
  function draw() {
    const ink = css('--ink'), acc = css('--acc'), dim = css('--dim'), err = css('--err'), bg = css('--bg');
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = dim;
    for (const s of stars) { ctx.globalAlpha = 0.5; ctx.fillRect(s[0], (s[1] + (G ? (performance.now() / 40) * s[2] : 0)) % H, s[2], s[2]); }
    ctx.globalAlpha = 1; if (!G) return;
    const sx = W / 2, sy = H - 26;
    if (G.beam) { ctx.strokeStyle = acc; ctx.lineWidth = 2; ctx.globalAlpha = G.beam.l * 5; ctx.beginPath(); ctx.moveTo(sx, sy - 14); ctx.lineTo(G.beam.x, G.beam.y); ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.fillStyle = acc; ctx.beginPath(); ctx.moveTo(sx, sy - 16); ctx.lineTo(sx - 14, sy + 10); ctx.lineTo(sx, sy + 4); ctx.lineTo(sx + 14, sy + 10); ctx.closePath(); ctx.fill();
    ctx.font = font(); ctx.textBaseline = 'middle';
    for (const w of G.words) {
      const on = w === G.tgt;
      if (on) { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(w.x - 8, w.y - 17, w.w + 16, 34, 8); ctx.fill(); ctx.strokeStyle = acc; ctx.lineWidth = 1.5; ctx.stroke(); }
      if (!on) { ctx.fillStyle = bg; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.roundRect(w.x - 6, w.y - 15, w.w + 12, 30, 7); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.fillStyle = ink; ctx.fillText(w.t, w.x, w.y);
      if (on && G.buf) { ctx.fillStyle = acc; ctx.fillRect(w.x, w.y + 12, (w.w * [...G.buf].length) / [...w.t].length, 3); }
    }
    for (const p of G.parts) { ctx.fillStyle = acc; ctx.globalAlpha = p.l * 2; ctx.fillRect(p.x, p.y, 3, 3); }
    ctx.globalAlpha = 1; ctx.font = `600 15px ${fam('--font-mono', '"JetBrains Mono"')},monospace`; ctx.textBaseline = 'top';
    ctx.fillStyle = ink; ctx.fillText(String(G.score), 16, 14); ctx.fillStyle = dim; ctx.fillText(`level ${G.lvl}`, 16, 34);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = i < G.lives ? err : dim; ctx.beginPath(); ctx.arc(W - 22 - i * 18, 22, 5, 0, 7); ctx.fill(); }
    if (G.flash) { ctx.strokeStyle = err; ctx.globalAlpha = G.flash * 2; ctx.lineWidth = 6; ctx.strokeRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }
  function key(e: KeyboardEvent) {
    if (!G || !G.run || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    const ch = lang === 'hi' ? hk(e.key) : e.key; if (ch == null || ch === ' ') return; e.preventDefault();
    G.keys++; const miss = () => { G.miss++; G.flash = 0.2; G.score = Math.max(0, G.score - 5); G.tgt = null; G.buf = ''; };
    if (!G.tgt) { const c = G.words.filter((w: any) => w.t.startsWith(ch)).sort((a: any, b: any) => b.y - a.y)[0]; if (!c) return miss(); G.tgt = c; G.buf = ch; }
    else if (G.tgt.t.startsWith(G.buf + ch)) G.buf += ch; else return miss();
    const w = G.tgt;
    if (G.buf === w.t) {
      G.words.splice(G.words.indexOf(w), 1); G.score += [...w.t].length * 10 * G.lvl; G.kills++; if (G.kills % 8 === 0) G.lvl++;
      G.beam = { x: w.x + w.w / 2, y: w.y, l: 0.2 };
      for (let i = 0; i < 16; i++) G.parts.push({ x: w.x + w.w / 2, y: w.y, vx: (Math.random() - 0.5) * 220, vy: (Math.random() - 0.5) * 220, l: 0.5 });
      G.tgt = null; G.buf = '';
    }
  }
  document.addEventListener('keydown', key);
  idle();
  return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('keydown', key); };
}
