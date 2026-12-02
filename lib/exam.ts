import { EXAMS, P_EN, P_HI, hk, esc } from './data';
import { toUnicode } from './krutidev';
import { adBreak, adSlot, fillAds } from './ads';
import { track } from './track';

export function initExam(root: HTMLElement, o: { exam: string; lang?: string }) {
  const ex = EXAMS.find((e) => e.slug === o.exam) || EXAMS[0];
  const X: any = { lang: o.lang || 'en', demo: true, start: 0, iv: 0, done: false, kd: '' };
  root.innerHTML = `<div class="bar" data-r="opts"></div>
  <div class="examhead"><div data-r="info"></div><div class="clock" data-r="clock"></div></div>
  <div class="passage" data-r="pass"></div>
  <textarea data-r="in" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Type the passage here" placeholder="Click here and start typing. The timer starts with your first key."></textarea>
  <div class="row"><button class="btn pri" data-r="sub">Submit</button><button class="btn" data-r="re">Restart</button></div>
  <div class="res" data-r="res" hidden></div>`;
  const r = (n: string) => root.querySelector(`[data-r="${n}"]`) as any;
  const mins = () => (X.demo ? 2 : ex.min), req = () => (X.lang === 'en' ? ex.en : ex.hi);
  const fmt = (s: number) => { s = Math.max(0, Math.ceil(s)); return String((s / 60) | 0).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  function opts() {
    const g = [[['lang', 'en', 'English', X.lang === 'en'], ['lang', 'hi', 'हिन्दी InScript', X.lang === 'hi'], ['lang', 'kd', 'Krutidev / Remington', X.lang === 'kd']], [['demo', '1', '2-min practice', X.demo], ['demo', '0', `Full ${ex.min}-min exam`, !X.demo]]];
    r('opts').innerHTML = g.map((x) => x.map(([k, v, l, on]: any) => `<button data-k="${k}" data-v="${v}" class="${on ? 'on' : ''}">${l}</button>`).join('')).join('<span class="sep"></span>');
  }
  r('opts').onclick = (e: any) => { const b = e.target.closest('button'); if (!b) return; b.blur(); if (b.dataset.k === 'lang') X.lang = b.dataset.v; else X.demo = b.dataset.v === '1'; reset(); };
  function reset() {
    clearInterval(X.iv); Object.assign(X, { start: 0, done: false }); opts();
    const p = X.lang === 'en' ? P_EN : P_HI; r('pass').textContent = p + ' ' + p;
    r('info').textContent = `${ex.name} · needs ${req()} wpm · errors up to 5% (simplified rules)`;
    r('clock').textContent = fmt(mins() * 60);
    const ta = r('in'); ta.value = ''; ta.disabled = false; X.kd = ''; r('res').hidden = true; r('sub').hidden = false;
  }
  r('in').addEventListener('keydown', (e: KeyboardEvent) => {
    if (X.done) return;
    if (!X.start && e.key.length === 1) {
      X.start = Date.now(); track('exam_start', { exam: ex.slug, lang: X.lang, full: !X.demo });
      X.iv = setInterval(() => { const left = mins() * 60 - (Date.now() - X.start) / 1e3; r('clock').textContent = fmt(left); if (left <= 0) submit(); }, 250);
    }
    if (X.lang === 'kd' && !e.ctrlKey && !e.metaKey) {
      // Krutidev: keep the raw keystrokes and show them converted to Hindi.
      if (e.key === 'Backspace') { e.preventDefault(); X.kd = X.kd.slice(0, -1); }
      else if (e.key === 'Enter') { e.preventDefault(); X.kd += ' '; }
      else if (e.key.length === 1) { e.preventDefault(); X.kd += e.key; }
      else return;
      const ta = e.target as HTMLTextAreaElement; ta.value = toUnicode(X.kd); ta.selectionStart = ta.selectionEnd = ta.value.length; return;
    }
    if (X.lang === 'hi' && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      const ch = hk(e.key); e.preventDefault(); if (ch == null) return;
      const ta = e.target as HTMLTextAreaElement; ta.setRangeText(ch, ta.selectionStart, ta.selectionEnd, 'end');
    }
  });
  r('in').addEventListener('paste', (e: Event) => e.preventDefault());
  function submit() {
    if (X.done) return; X.done = true; clearInterval(X.iv);
    const ta = r('in'); ta.disabled = true; r('sub').hidden = true;
    const secs = X.start ? Math.min(mins() * 60, (Date.now() - X.start) / 1e3) : 0, m = Math.max(secs, 1) / 60;
    const typed = ta.value.trim().split(/\s+/).filter(Boolean), target = r('pass').textContent.split(/\s+/);
    const wrong: string[][] = []; typed.forEach((w: string, i: number) => { if (w !== target[i]) wrong.push([w, target[i] || '']); });
    const gross = Math.round(typed.length / m), net = Math.max(0, Math.round((typed.length - wrong.length) / m));
    const ep = typed.length ? (wrong.length / typed.length) * 100 : 0, pass = typed.length > 0 && gross >= req() && ep <= 5;
    const res = r('res'); res.hidden = false;
    res.innerHTML = `<p><span class="badge ${pass ? 'p' : 'f'}">${pass ? 'Qualified' : 'Not yet'}</span></p>
    <div class="stats"><div>gross speed<b>${gross} wpm</b></div><div>net speed<b>${net} wpm</b></div><div>required<b>${req()} wpm</b></div><div>errors<b>${wrong.length} (${ep.toFixed(1)}%)</b></div><div>words typed<b>${typed.length}</b></div><div>time used<b>${fmt(secs)}</b></div></div>
    ${wrong.length ? `<p class="wrong">Mistakes: ${wrong.slice(0, 12).map(([a, b]) => `<s>${esc(a)}</s> → ${esc(b)}`).join(' · ')}</p>` : ''}${adSlot()}`;
    track('exam_submit', { exam: ex.slug, lang: X.lang, full: !X.demo, gross_wpm: gross, net_wpm: net, error_pct: Math.round(ep * 10) / 10, qualified: pass });
    fillAds(res); adBreak('exam-complete');
  }
  r('sub').onclick = submit; r('re').onclick = reset;
  reset();
  return () => clearInterval(X.iv);
}
