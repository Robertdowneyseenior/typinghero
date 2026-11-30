import { NextRequest, NextResponse } from 'next/server';

// Edition routing: visitors from India landing on a global page go to its India twin.
// Crawlers are never redirected, so Google indexes both editions on their own URLs.
const INDIA: Record<string, string> = { '/': '/in', '/word-shooter': '/in/akshar-shooter' };
const BOT = /bot|crawl|spider|slurp|mediapartners|lighthouse|preview/i;

export function proxy(req: NextRequest) {
  const to = INDIA[req.nextUrl.pathname];
  if (!to) return NextResponse.next();
  const country = req.headers.get('x-vercel-ip-country');
  if (country !== 'IN' || BOT.test(req.headers.get('user-agent') || '')) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = to;
  return NextResponse.redirect(url, 307);
}

export const config = { matcher: ['/', '/word-shooter'] };
