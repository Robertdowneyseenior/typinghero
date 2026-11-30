import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'TypingBlitz – typing speed test and typing games';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#1d2027', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, color: '#e8e3d9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <svg width="120" height="120" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="8" fill="#262a33" /><rect x="4" y="3" width="24" height="23" rx="6" fill="#33384a" /><path d="M18.5 5 9 17.6h6.2L13 27l10-13.2h-6.4z" fill="#F2643D" /></svg>
          <div style={{ fontSize: 96, fontWeight: 700, display: 'flex' }}>Typing<span style={{ color: '#F2643D' }}>Blitz</span></div>
        </div>
        <div style={{ fontSize: 44, marginTop: 40, color: '#9aa0ad' }}>Typing speed test · typing games · Hindi & exam practice</div>
      </div>
    ),
    size,
  );
}
