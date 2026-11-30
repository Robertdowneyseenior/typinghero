import { track as vercelTrack } from '@vercel/analytics';

// One call sends the event to every analytics tool that is switched on:
// Google Analytics 4 (gtag), Microsoft Clarity (session tags) and Vercel Web Analytics.
export function track(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined' || location.hostname !== 'typinghero.co') return;
  const w = window as any;
  const path = location.pathname;
  try { if (typeof w.gtag === 'function') w.gtag('event', name, { ...params, page_path: path, transport_type: 'beacon' }); } catch {}
  try { if (typeof w.clarity === 'function') { w.clarity('event', name); for (const [k, v] of Object.entries(params)) w.clarity('set', k, String(v)); } } catch {}
  try { vercelTrack(name, params); } catch {}
}
