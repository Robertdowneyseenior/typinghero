'use client';
import { useState } from 'react';

export default function WpmCalculator() {
  const [keys, setKeys] = useState(1850), [mins, setMins] = useState(10), [errs, setErrs] = useState(5), [pen, setPen] = useState(10);
  const m = Math.max(mins, 0.01);
  const gross = keys / 5 / m, net = Math.max(0, (keys / 5 - errs * pen) / m), kdph = (keys / m) * 60;
  const f = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en-IN');
  const field = (label: string, v: number, set: (n: number) => void, hint: string) => (
    <label className="calcf"><span>{label}</span><input type="number" min={0} value={v} onChange={(e) => set(Math.max(0, +e.target.value))} /><small>{hint}</small></label>
  );
  return (
    <div className="calc">
      <div className="calcin">
        {field('Key depressions typed', keys, setKeys, 'all keys pressed, including spaces')}
        {field('Time (minutes)', mins, setMins, 'length of the test')}
        {field('Mistakes (words)', errs, setErrs, 'wrong or missing words')}
        {field('Penalty per mistake (words)', pen, setPen, 'set by your exam, e.g. 10')}
      </div>
      <div className="calcout">
        <div><small>Net speed</small><b>{f(net)}</b><span>WPM</span></div>
        <div><small>Gross speed</small><b>{f(gross)}</b><span>WPM</span></div>
        <div><small>Key depressions per hour</small><b>{f(kdph)}</b><span>KDPH</span></div>
      </div>
      <p className="calcnote">Formula: gross WPM = keys ÷ 5 ÷ minutes. Net WPM = (keys ÷ 5 − mistakes × penalty) ÷ minutes. Penalty rules differ between exams, so check your official notice.</p>
    </div>
  );
}
