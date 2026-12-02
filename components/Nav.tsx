'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const I: Record<string, React.ReactNode> = {
  test: <path d="M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M7 14h10" />,
  shoot: <><circle cx="12" cy="12" r="8" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /><circle cx="12" cy="12" r="1.5" /></>,
  learn: <><path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z" /><path d="M20 5h-6a3 3 0 0 0-3 3" /><path d="M20 5v13h-6" /></>,
  exam: <><path d="M8 4h8v3H8z" /><path d="M6 6H5v15h14V6h-1" /><path d="M9 13l2 2 4-4" /></>,
};
const icon = (h: string) => (h.includes('shooter') ? 'shoot' : h.includes('exam') ? 'exam' : h.includes('learn') ? 'learn' : 'test');

export default function Nav({ links }: { links: string[][] }) {
  const p = usePathname();
  const on = (h: string) => (h === '/' || h === '/in' ? p === h : p.startsWith(h));
  return (
    <nav className="main">
      {links.map(([h, l]) => (
        <Link key={h} href={h} className={on(h) ? 'on' : ''} title={l} aria-label={l}>
          {h.includes('hindi') ? <span className="glyph">अ</span> : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{I[icon(h)]}</svg>
          )}
          {h.includes('shooter') && !on(h) && <span className="try">try this</span>}
          <span className="tip">{l}</span>
        </Link>
      ))}
    </nav>
  );
}
