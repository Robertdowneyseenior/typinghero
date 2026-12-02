import { ImageResponse } from 'next/og';

const LABEL: Record<string, string> = { en: 'English', hi: 'Hindi (InScript)', kd: 'Hindi (Krutidev)', mr: 'Marathi', es: 'Spanish', fr: 'French', de: 'German', pt: 'Portuguese', it: 'Italian', id: 'Indonesian', tr: 'Turkish' };
const num = (v: string | null, max: number) => Math.max(0, Math.min(max, parseInt(v || '0', 10) || 0));

export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const w = num(q.get('w'), 300), a = num(q.get('a'), 100), t = LABEL[q.get('t') || 'en'] || 'English';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#1d2027', color: '#e8e3d9', display: 'flex', flexDirection: 'column', padding: 80, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700 }}>Typing<span style={{ color: '#F2643D' }}>Hero</span></div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
          <span style={{ fontSize: 220, fontWeight: 700, color: '#F2643D', lineHeight: 1 }}>{w}</span>
          <span style={{ fontSize: 64, color: '#9aa0ad' }}>WPM</span>
        </div>
        <div style={{ display: 'flex', fontSize: 40, color: '#9aa0ad' }}>{`${a}% accuracy · ${t} · Can you beat it? typinghero.co`}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
