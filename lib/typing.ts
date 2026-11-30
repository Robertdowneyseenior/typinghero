import { EN, HI, IN, hk, pick } from './data';
import { adBreak, adSlot, fillAds } from './ads';
import { track } from './track';

const ROWS = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const SHF = '~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?';
const BASE = "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./";

export function initTyping(root: HTMLElement, o: { india: boolean; lang?: 'en' | 'hi'; mode?: string; n?: number }) {
  root.innerHTML = `<div class="bar" data-r="opts"></div>
  <div data-r="run"><div class="hud" data-r="live"></div><div class="words" data-r="words"></div>
  <div data-r="hi" hidden><div class="hbuf" data-r="hbuf"></div><div class="kb" data-r="kb"></div></div></div>
  <div class="res" data-r="res" hidden></div>
  <p class="hint">Start typing to begin · <b>Tab</b> to restart</p>`;
  const r = (n: string) => root.querySelector(`[data-r="${n}"]`) as HTMLElement;
  const S = { lang: o.lang || 'en', mode: o.mode || 'time', n: o.n || 30 };
  let T: any, kbDone = false;
  const hi = () => S.lang === 'hi';
  const W = (i: number) => root.querySelector('#w' + i) as HTMLElement;

  function opts() {
    const g: any[] = [];
    if (o.india) g.push([['lang', 'en', 'English', S.lang === 'en'], ['lang', 'hi', 'हिन्दी', S.lang === 'hi']]);
    g.push([['mode', 'time', 'time', S.mode === 'time'], ['mode', 'words', 'words', S.mode === 'words']]);
    const ns = S.mode === 'time' ? [15, 30, 60, 120] : [10, 25, 50]; if (!ns.includes(S.n)) { ns.push(S.n); ns.sort((a, b) => a - b); }
    g.push(ns.map((n) => ['n', n, n >= 60 && S.mode === 'time' ? (n % 60 ? n : n / 60 + 'm') : n, S.n == n]));
    r('opts').innerHTML = g.map((x) => x.map(([k, v, l, on]) => `<button data-k="${k}" data-v="${v}" class="${on ? 'on' : ''}">${l}</button>`).join('')).join('<span class="sep"></span>');
  }
  r('opts').onclick = (e) => {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; b.blur();
    const { k, v } = b.dataset;
    if (k === 'mode') { S.mode = v; S.n = v === 'time' ? 30 : 25; } else (S as any)[k] = k === 'n' ? +v : v;
    reset();
  };
  function reset() {
    clearInterval(T && T.iv); opts();
    const L = hi() ? HI : EN, cnt = S.mode === 'time' ? Math.max(160, S.n * 3) : S.n, w: string[] = [];
    while (w.length < cnt) { const x = pick(L); if (x !== w[w.length - 1]) w.push(x); }
    T = { words: w, typed: [''], wi: 0, start: 0, keys: 0, good: 0, iv: 0, done: false };
    const c = r('words'); c.className = 'words' + (hi() ? ' hi' : '');
    c.innerHTML = w.map((_, i) => `<span class="w" id="w${i}"></span>`).join(''); c.scrollTop = 0;
    w.forEach((_, i) => upd(i));
    r('hi').hidden = !hi(); r('run').hidden = false; r('res').hidden = true;
    if (hi()) kbBuild(); live(); hbuf();
  }
  function wordHTML(i: number) {
    const w = T.words[i], t = T.typed[i] || '', cur = i === T.wi && !T.done; let s = '';
    for (let j = 0; j < w.length; j++) { let c = j < t.length ? (t[j] === w[j] ? 'c' : 'x') : ''; if (cur && j === t.length) c += ' k'; s += `<span class="${c}">${w[j]}</span>`; }
    for (let j = w.length; j < t.length; j++) s += `<span class="x e">${t[j]}</span>`;
    if (cur && t.length >= w.length) s += '<span class="kend"></span>';
    return s;
  }
  function upd(i: number) {
    const el = W(i); if (!el) return; const w = T.words[i], t = T.typed[i] || '';
    if (hi()) { el.textContent = w; el.className = 'w' + (i < T.wi ? (t === w ? ' c' : ' x') : i === T.wi ? ' cur' + (w.startsWith(t) ? '' : ' xcur') : ''); }
    else { el.innerHTML = wordHTML(i); el.className = 'w' + (i < T.wi && t !== w ? ' bad' : ''); }
  }
  function scroll() {
    const c = r('words'), el = W(T.wi); if (!el) return;
    const gap = parseFloat(getComputedStyle(c).rowGap) || 0;
    c.scrollTop = Math.max(0, el.offsetTop - (c.firstElementChild as HTMLElement).offsetTop - el.offsetHeight - gap);
  }
  function hbuf() { if (!hi()) return; r('hbuf').textContent = T.typed[T.wi] || ''; kbHint(); }
  function live() { r('live').textContent = S.mode === 'time' ? String(T.start ? Math.max(0, Math.ceil(S.n - (Date.now() - T.start) / 1e3)) : S.n) : `${Math.min(T.wi, S.n)}/${S.n}`; }
  function begin() { if (T.start) return; T.start = Date.now(); track('test_start', { lang: S.lang, mode: S.mode, length: S.n, edition: o.india ? 'india' : 'global' }); T.iv = setInterval(() => { live(); if (S.mode === 'time' && Date.now() - T.start >= S.n * 1e3) finish(); }, 100); }
  function key(e: KeyboardEvent) {
    if (T.done) return; const k = e.key;
    if (k === 'Backspace') {
      e.preventDefault(); const t = T.typed[T.wi];
      if (t) T.typed[T.wi] = e.ctrlKey ? '' : [...t].slice(0, -1).join('');
      else if (T.wi > 0 && T.typed[T.wi - 1] !== T.words[T.wi - 1]) { T.wi--; upd(T.wi + 1); scroll(); }
      upd(T.wi); hbuf(); return;
    }
    if (k === ' ') {
      e.preventDefault(); if (!T.typed[T.wi]) return; begin(); T.keys++;
      if (T.typed[T.wi] === T.words[T.wi]) T.good++;
      T.wi++; T.typed[T.wi] = T.typed[T.wi] || ''; upd(T.wi - 1); upd(T.wi); scroll(); hbuf(); live();
      if (S.mode === 'words' && T.wi >= S.n) finish(); return;
    }
    if (k.length !== 1 || e.ctrlKey) return;
    const ch = hi() ? hk(k) : k; if (ch == null) return; e.preventDefault(); begin();
    const w = T.words[T.wi], t = T.typed[T.wi]; T.keys++;
    if (w.slice(t.length, t.length + ch.length) === ch) T.good++;
    T.typed[T.wi] = t + ch; upd(T.wi); hbuf();
    if (S.mode === 'words' && T.wi === S.n - 1 && T.typed[T.wi] === w) { T.wi++; finish(); }
  }
  function finish() {
    if (T.done) return; T.done = true; clearInterval(T.iv);
    const secs = Math.max(1, S.mode === 'time' ? S.n : (Date.now() - T.start) / 1e3), m = secs / 60;
    let ok = 0, chars = 0, done = 0;
    for (let i = 0; i < T.wi; i++) { done++; if (T.typed[i] === T.words[i]) { ok++; chars += T.words[i].length + 1; } }
    const wpm = Math.round(hi() ? ok / m : chars / 5 / m), raw = Math.round(hi() ? done / m : T.keys / 5 / m), acc = Math.round((100 * T.good) / Math.max(1, T.keys));
    r('run').hidden = true; const res = r('res'); res.hidden = false;
    res.innerHTML = `<div class="big"><b>${wpm}</b><span>wpm</span></div>
    <div class="stats"><div>accuracy<b>${acc}%</b></div><div>raw<b>${raw}</b></div><div>words<b>${ok}/${done}</b></div><div>time<b>${Math.round(secs)}s</b></div></div>
    <div class="row"><button class="btn pri" data-a="again">Next test</button><button class="btn" data-a="copy">Copy result</button></div>${adSlot()}`;
    (res.querySelector('[data-a=again]') as HTMLElement).onclick = reset;
    (res.querySelector('[data-a=copy]') as HTMLElement).onclick = async (ev) => {
      const b = ev.target as HTMLElement;
      try { await navigator.clipboard.writeText(`I typed ${wpm} wpm with ${acc}% accuracy on TypingHero`); b.textContent = 'Copied'; track('result_copied', { wpm }); } catch { b.textContent = 'Copy blocked'; }
    };
    track('test_complete', { lang: S.lang, mode: S.mode, length: S.n, edition: o.india ? 'india' : 'global', wpm, accuracy: acc, raw });
    fillAds(res); adBreak('typing-test-complete');
  }
  function kbBuild() {
    if (kbDone) return; kbDone = true;
    r('kb').innerHTML = ROWS.map((row, ri) => `<div class="kr">${ri === 3 ? '<span class="key sh" id="kshift">shift</span>' : ''}${[...row].map((c) => { const s = SHF[BASE.indexOf(c)]; return `<span class="key" id="k${c.charCodeAt(0)}"><sup>${IN[s] || ''}</sup>${IN[c] || c}</span>`; }).join('')}</div>`).join('') + '<div class="kr"><span class="key sp" id="k32">space</span></div>';
  }
  function kbHint() {
    root.querySelectorAll('.key.hl').forEach((k) => k.classList.remove('hl'));
    const w = T.words[T.wi], t = T.typed[T.wi] || ''; if (!w || !w.startsWith(t)) return;
    const rest = w.slice(t.length);
    if (!rest) { root.querySelector('#k32')?.classList.add('hl'); return; }
    let best: string = null;
    for (const [k, v] of Object.entries(IN)) if (rest.startsWith(v) && (!best || v.length > IN[best].length)) best = k;
    if (!best) return;
    const i = SHF.indexOf(best), base = i >= 0 ? BASE[i] : best;
    root.querySelector('#k' + base.charCodeAt(0))?.classList.add('hl');
    if (i >= 0) root.querySelector('#kshift')?.classList.add('hl');
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.altKey || (e.target as HTMLElement).tagName === 'TEXTAREA' || (e.target as HTMLElement).tagName === 'INPUT') return;
    if (e.key === 'Tab') { e.preventDefault(); reset(); return; }
    key(e);
  };
  document.addEventListener('keydown', onKey);
  reset();
  return () => { clearInterval(T && T.iv); document.removeEventListener('keydown', onKey); };
}
