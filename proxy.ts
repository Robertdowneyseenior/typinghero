import { NextRequest, NextResponse } from 'next/server';
import { TESTS } from './lib/tests';

// Edition routing: visitors from India landing on a global page go to its India twin.
// Crawlers are never redirected, so Google indexes both editions on their own URLs.
const INDIA: Record<string, string> = { '/': '/in', '/word-shooter': '/in/akshar-shooter' };
for (const t of TESTS) if (!t.scope) INDIA['/' + t.slug] = '/in/' + t.slug;
const BOT = /bot|crawl|spider|slurp|mediapartners|adsbot|lighthouse|preview/i;

export function proxy(req: NextRequest) {
  const to = INDIA[req.nextUrl.pathname];
  if (!to) return NextResponse.next();
  if (req.headers.get('x-vercel-ip-country') !== 'IN' || BOT.test(req.headers.get('user-agent') || '')) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = to;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ['/', '/word-shooter', '/30-second-typing-test', '/1-minute-typing-test', '/2-minute-typing-test', '/3-minute-typing-test', '/5-minute-typing-test', '/10-minute-typing-test', '/wpm-test', '/typing-practice'],
};
