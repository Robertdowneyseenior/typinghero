'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav({ links }: { links: string[][] }) {
  const p = usePathname();
  const on = (h: string) => (h === '/' || h === '/in' ? p === h : p.startsWith(h));
  return (
    <nav className="main">
      {links.map(([h, l]) => <Link key={h} href={h} className={on(h) ? 'on' : ''}>{l}</Link>)}
    </nav>
  );
}
