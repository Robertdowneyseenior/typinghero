'use client';
import { useEffect, useState } from 'react';

const ROWS: [string, string, number?][][] = [
  [['Escape', 'esc'], ['Digit1', '1'], ['Digit2', '2'], ['Digit3', '3'], ['Digit4', '4'], ['Digit5', '5'], ['Digit6', '6'], ['Digit7', '7'], ['Digit8', '8'], ['Digit9', '9'], ['Digit0', '0'], ['Minus', '-'], ['Equal', '='], ['Backspace', '⌫', 2]],
  [['Tab', 'tab', 1.5], ['KeyQ', 'q'], ['KeyW', 'w'], ['KeyE', 'e'], ['KeyR', 'r'], ['KeyT', 't'], ['KeyY', 'y'], ['KeyU', 'u'], ['KeyI', 'i'], ['KeyO', 'o'], ['KeyP', 'p'], ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.5]],
  [['CapsLock', 'caps', 1.8], ['KeyA', 'a'], ['KeyS', 's'], ['KeyD', 'd'], ['KeyF', 'f'], ['KeyG', 'g'], ['KeyH', 'h'], ['KeyJ', 'j'], ['KeyK', 'k'], ['KeyL', 'l'], ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'enter', 2.2]],
  [['ShiftLeft', 'shift', 2.4], ['KeyZ', 'z'], ['KeyX', 'x'], ['KeyC', 'c'], ['KeyV', 'v'], ['KeyB', 'b'], ['KeyN', 'n'], ['KeyM', 'm'], ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'shift', 2.6]],
  [['ControlLeft', 'ctrl', 1.4], ['AltLeft', 'alt', 1.4], ['MetaLeft', 'cmd', 1.4], ['Space', 'space', 6], ['MetaRight', 'cmd', 1.4], ['AltRight', 'alt', 1.4], ['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→']],
];

export default function KeyboardTester() {
  const [down, setDown] = useState<Set<string>>(new Set());
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [last, setLast] = useState('');
  useEffect(() => {
    const kd = (e: KeyboardEvent) => { e.preventDefault(); setDown((s) => new Set(s).add(e.code)); setSeen((s) => new Set(s).add(e.code)); setLast(`${e.key === ' ' ? 'Space' : e.key} · ${e.code}`); };
    const ku = (e: KeyboardEvent) => setDown((s) => { const n = new Set(s); n.delete(e.code); return n; });
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    return () => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, []);
  const total = ROWS.flat().length, ok = ROWS.flat().filter(([c]) => seen.has(c)).length;
  return (
    <div className="kt">
      <p className="ktstat">{last ? <>Last key: <b>{last}</b></> : 'Press any key to start'} · tested {ok}/{total} <button className="btn" onClick={() => { setSeen(new Set()); setLast(''); }}>Reset</button></p>
      {ROWS.map((r, i) => (
        <div className="ktrow" key={i}>
          {r.map(([c, l, w]) => <span key={c} className={'ktk' + (down.has(c) ? ' dn' : seen.has(c) ? ' ok' : '')} style={{ flexGrow: w || 1 }}>{l}</span>)}
        </div>
      ))}
    </div>
  );
}
