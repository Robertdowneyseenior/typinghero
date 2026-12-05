import { IN, hk, pick, esc } from './data';
import { LANGS } from './langs';
import { fromUnicode, toUnicode } from './krutidev';
import { adBreak, adSlot, fillAds } from './ads';
import { track } from './track';

const ROWS = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const SHF = '~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?';
const BASE = "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./";

export function initTyping(root: HTMLElement, o: { india: boolean; lang?: string; mode?: string; n?: number; words?: string[] }) {
  root.innerHTML = `<div class="bar" data-r="opts"></div>
  <div data-r="run"><div class="hud"><span data-r="live"></span><span class="lang" data-r="lang"></span></div><div class="words" data-r="words"></div>
  <div data-r="hi" hidden><div class="hbuf" data-r="hbuf"></div><div class="kdhint" data-r="kdhint"></div><div class="kb" data-r="kb"></div></div>
  <button class="restart" data-r="restart" aria-label="Restart test" title="Restart test"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg></button></div>
  <input class="mobin" data-r="mobin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type here" />
  <div class="res" data-r="res" hidden></div>
  <p class="hint"><span class="desk"><kbd>tab</kbd> restart test &nbsp;·&nbsp; just start typing</span><span class="touch">tap the words to open your keyboard</span></p>`;
  const r = (n: string) => root.querySelector(`[data-r="${n}"]`) as HTMLElement;
  const S: any = { lang: o.lang || 'en', mode: o.mode || 'time', n: o.n || 30, punc: false, num: false };
  let T: any, kbDone = false;
  const L = () => LANGS[S.lang] || LANGS.en;
  const wordLevel = () => L().input !== 'latin';
  const W = (i: number) => root.querySelector('#w' + i) as HTMLElement;

  function opts() {
    const g: any[] = [];
    if (o.india) g.push([['lang', 'en', 'english', S.lang === 'en'], ['lang', 'hi', 'हिन्दी inscript', S.lang === 'hi'], ['lang', 'kd', 'krutidev', S.lang === 'kd']]);
    if (S.lang === 'en') g.push([['punc', '1', '@ punctuation', S.punc], ['num', '1', '# numbers', S.num]]);
    g.push([['mode', 'time', '◷ time', S.mode === 'time'], ['mode', 'words', 'A words', S.mode === 'words']]);
    const ns = S.mode === 'time' ? [15, 30, 60, 120] : [10, 25, 50];
    if (!ns.includes(S.n)) { ns.push(S.n); ns.sort((a, b) => a - b); }
    g.push(ns.map((n) => ['n', n, n >= 60 && S.mode === 'time' ? (n % 60 ? n : n / 60 + 'm') : n, S.n == n]));
    r('opts').innerHTML = g.map((x) => x.map(([k, v, l, on]) => `<button data-k="${k}" data-v="${v}" class="${on ? 'on' : ''}">${l}</button>`).join('')).join('<span class="sep"></span>');
  }
  r('opts').onclick = (e) => {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; b.blur();
    const { k, v } = b.dataset;
    if (k === 'mode') { S.mode = v; S.n = v === 'time' ? 30 : 25; } else if (k === 'punc' || k === 'num') S[k] = !S[k]; else S[k] = k === 'n' ? +v : v;
    reset();
  };
  function reset() {
    clearInterval(T && T.iv); opts();
    const list = o.words || L().words(), cnt = S.mode === 'time' ? Math.max(160, S.n * 3) : S.n, w: string[] = [];
    let cap = true;
    while (w.length < cnt) {
      let x = pick(list); if (x === w[w.length - 1]) continue;
      if (S.lang === 'en' && S.num && Math.random() < 0.12) x = String(Math.floor(Math.random() * (Math.random() < 0.5 ? 100 : 10000)));
      else if (S.lang === 'en' && S.punc) {
        if (cap) x = x[0].toUpperCase() + x.slice(1);
        const p = Math.random(); cap = false;
        if (p < 0.1) x += ','; else if (p < 0.17) { x += '.'; cap = true; } else if (p < 0.19) { x += '?'; cap = true; } else if (p < 0.2) { x += '!'; cap = true; }
      }
      w.push(x);
    }
    const kd = L().input === 'krutidev';
    T = { words: w, tg: w.map((x) => (kd ? fromUnicode(x) : x)), typed: [''], wi: 0, start: 0, keys: 0, good: 0, iv: 0, done: false };
    const c = r('words'); c.className = 'words' + (wordLevel() ? ' hi' : '');
    c.innerHTML = w.map((_, i) => `<span class="w" id="w${i}"></span>`).join(''); c.scrollTop = 0; lastTop = -1;
    w.forEach((_, i) => upd(i));
    r('hi').hidden = !wordLevel(); r('kb').hidden = L().input !== 'inscript'; r('kdhint').hidden = !kd;
    r('run').hidden = false; r('res').hidden = true;
    r('lang').textContent = L().label + (S.punc && S.lang === 'en' ? ' · punctuation' : '') + (S.num && S.lang === 'en' ? ' · numbers' : '');
    if (L().input === 'inscript') kbBuild();
    live(); hbuf();
  }
  function wordHTML(i: number) {
    const w = T.words[i], t = T.typed[i] || '', cur = i === T.wi && !T.done; let s = '';
    for (let j = 0; j < w.length; j++) { let c = j < t.length ? (t[j] === w[j] ? 'c' : 'x') : ''; if (cur && j === t.length) c += ' k'; s += `<span class="${c}">${esc(w[j])}</span>`; }
    for (let j = w.length; j < t.length; j++) s += `<span class="x e">${esc(t[j])}</span>`;
    if (cur && t.length >= w.length) s += '<span class="kend"></span>';
    return s;
  }
  function upd(i: number) {
    const el = W(i); if (!el) return; const g = T.tg[i], t = T.typed[i] || '';
    if (wordLevel()) { el.textContent = T.words[i]; el.className = 'w' + (i < T.wi ? (t === g ? ' c' : ' x') : i === T.wi ? ' cur' + (g.startsWith(t) ? '' : ' xcur') : ''); }
    else { el.innerHTML = wordHTML(i); el.className = 'w' + (i < T.wi && t !== g ? ' bad' : ''); }
  }
  let lastTop = -1;
  function scroll() {
    const c = r('words'), el = W(T.wi); if (!el) return;
    if (el.offsetTop === lastTop) return; lastTop = el.offsetTop;
    const gap = parseFloat(getComputedStyle(c).rowGap) || 0;
    c.scrollTop = Math.max(0, el.offsetTop - (c.firstElementChild as HTMLElement).offsetTop - el.offsetHeight - gap);
  }
  function hbuf() {
    if (!wordLevel()) return;
    const t = T.typed[T.wi] || '', g = T.tg[T.wi] || '';
    if (L().input === 'krutidev') {
      r('hbuf').textContent = toUnicode(t);
      const ok = g.startsWith(t);
      r('kdhint').innerHTML = ok
        ? `keys: <span class="c">${esc(t)}</span>${esc(g.slice(t.length))}`
        : `keys: <span class="x">${esc(t)}</span> <span class="dim">→ type ${esc(g)}</span>`;
    } else { r('hbuf').textContent = t; kbHint(); }
  }
  function live() { r('live').textContent = S.mode === 'time' ? String(T.start ? Math.max(0, Math.ceil(S.n - (Date.now() - T.start) / 1e3)) : S.n) : `${Math.min(T.wi, S.n)}/${S.n}`; }
  function begin() { if (T.start) return; T.start = Date.now(); track('test_start', { lang: S.lang, mode: S.mode, length: S.n, edition: o.india ? 'india' : 'global' }); T.iv = setInterval(() => { live(); if (S.mode === 'time' && Date.now() - T.start >= S.n * 1e3) finish(); }, 100); }
  function key(e: KeyboardEvent) {
    if (T.done) return; const k = e.key;
    if (k === 'Backspace') {
      e.preventDefault(); const t = T.typed[T.wi];
      if (t) T.typed[T.wi] = e.ctrlKey ? '' : [...t].slice(0, -1).join('');
      else if (T.wi > 0 && T.typed[T.wi - 1] !== T.tg[T.wi - 1]) { T.wi--; upd(T.wi + 1); scroll(); }
      upd(T.wi); hbuf(); return;
    }
    if (k === ' ') {
      e.preventDefault(); if (!T.typed[T.wi]) return; begin(); T.keys++;
      if (T.typed[T.wi] === T.tg[T.wi]) T.good++;
      T.wi++; T.typed[T.wi] = T.typed[T.wi] || ''; upd(T.wi - 1); upd(T.wi); scroll(); hbuf(); live();
      if (S.mode === 'words' && T.wi >= S.n) finish(); return;
    }
    if (k.length !== 1 || e.ctrlKey) return;
    const ch = L().input === 'inscript' ? hk(k) : k; if (ch == null) return; e.preventDefault(); begin();
    const g = T.tg[T.wi], t = T.typed[T.wi]; T.keys++;
    if (g.slice(t.length, t.length + ch.length) === ch) T.good++;
    T.typed[T.wi] = t + ch; upd(T.wi); hbuf();
    if (S.mode === 'words' && T.wi === S.n - 1 && T.typed[T.wi] === g) { T.wi++; finish(); }
  }
  function finish() {
    if (T.done) return; T.done = true; clearInterval(T.iv);
    const secs = Math.max(1, S.mode === 'time' ? S.n : (Date.now() - T.start) / 1e3), m = secs / 60;
    let ok = 0, chars = 0, done = 0;
    for (let i = 0; i < T.wi; i++) { done++; if (T.typed[i] === T.tg[i]) { ok++; chars += T.words[i].length + 1; } }
    const wl = wordLevel();
    const wpm = Math.round(wl ? ok / m : chars / 5 / m), raw = Math.round(wl ? done / m : T.keys / 5 / m), acc = Math.round((100 * T.good) / Math.max(1, T.keys));
    r('run').hidden = true; const res = r('res'); res.hidden = false;
    res.innerHTML = `<div class="big"><b>${wpm}</b><span>wpm</span></div>
    <div class="stats"><div>accuracy<b>${acc}%</b></div><div>raw<b>${raw}</b></div><div>words<b>${ok}/${done}</b></div><div>time<b>${Math.round(secs)}s</b></div><div>test<b>${esc(L().label)}</b></div></div>
    <div class="row"><button class="btn pri" data-a="again">Next test</button><button class="btn" data-a="share">Share result</button><a class="btn" data-a="wa" target="_blank" rel="noopener">WhatsApp</a></div>${adSlot()}`;
    (res.querySelector('[data-a=again]') as HTMLElement).onclick = reset;
    const url = `${location.origin}/r?w=${wpm}&a=${acc}&t=${encodeURIComponent(S.lang)}`;
    const msg = `I typed ${wpm} WPM with ${acc}% accuracy on TypingHero. Can you beat me?`;
    (res.querySelector('[data-a=wa]') as HTMLAnchorElement).href = 'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + url);
    (res.querySelector('[data-a=wa]') as HTMLElement).onclick = () => track('result_shared', { wpm, via: 'whatsapp' });
    (res.querySelector('[data-a=share]') as HTMLElement).onclick = async (ev) => {
      const b = ev.target as HTMLElement;
      try {
        if (navigator.share) await navigator.share({ title: 'My typing speed', text: msg, url });
        else { await navigator.clipboard.writeText(msg + ' ' + url); b.textContent = 'Link copied'; }
        track('result_shared', { wpm, via: navigator.share ? 'native' : 'copy' });
      } catch { /* user closed the share sheet */ }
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
    const g = T.tg[T.wi], t = T.typed[T.wi] || ''; if (!g || !g.startsWith(t)) return;
    const rest = g.slice(t.length);
    if (!rest) { root.querySelector('#k32')?.classList.add('hl'); return; }
    let best: string = null;
    for (const [k, v] of Object.entries(IN)) if (rest.startsWith(v) && (!best || v.length > IN[best].length)) best = k;
    if (!best) return;
    const i = SHF.indexOf(best), base = i >= 0 ? BASE[i] : best;
    root.querySelector('#k' + base.charCodeAt(0))?.classList.add('hl');
    if (i >= 0) root.querySelector('#kshift')?.classList.add('hl');
  }
  r('restart').onclick = (e) => { (e.currentTarget as HTMLElement).blur(); reset(); };
  // Mobile: a hidden input opens the on-screen keyboard; its input events feed the same handler.
  const mob = r('mobin') as HTMLInputElement;
  const fake = (k: string) => ({ key: k, ctrlKey: false, metaKey: false, altKey: false, preventDefault() {} }) as any;
  r('words').addEventListener('click', () => mob.focus({ preventScroll: true }));
  r('hi').addEventListener('click', () => mob.focus({ preventScroll: true }));
  mob.addEventListener('beforeinput', (e: InputEvent) => {
    if (e.inputType === 'deleteContentBackward') { e.preventDefault(); key(fake('Backspace')); return; }
    if (e.data) { e.preventDefault(); for (const ch of [...e.data]) key(fake(ch)); }
  });
  mob.addEventListener('input', () => { mob.value = ''; });
  const onKey = (e: KeyboardEvent) => {
    const tg = e.target as HTMLElement;
    if (e.metaKey || e.altKey || tg.tagName === 'TEXTAREA' || (tg.tagName === 'INPUT' && tg !== mob)) return;
    if (e.key === 'Tab') { e.preventDefault(); reset(); return; }
    key(e);
  };
  document.addEventListener('keydown', onKey);
  reset();
  return () => { clearInterval(T && T.iv); document.removeEventListener('keydown', onKey); };
}
