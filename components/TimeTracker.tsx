'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/track';

// Measures real active time: only counts while the tab is visible.
// Sends `time_on_page` when the user leaves a page / hides the tab,
// and `session_time` with the running total for the whole visit.
export default function TimeTracker() {
  const path = usePathname();
  const st = useRef({ page: 0, total: 0, since: 0 });

  useEffect(() => {
    const s = st.current;
    const now = () => performance.now();
    const tick = () => { if (s.since) { const d = (now() - s.since) / 1000; s.page += d; s.total += d; s.since = now(); } };
    const flush = (reason: string) => {
      tick();
      if (s.page >= 3) {
        track('time_on_page', { page: path, seconds: Math.round(s.page), reason });
        track('session_time', { seconds: Math.round(s.total) });
      }
      s.page = 0;
    };
    s.since = document.visibilityState === 'visible' ? now() : 0;
    const onVis = () => { if (document.visibilityState === 'hidden') { flush('hidden'); s.since = 0; } else s.since = now(); };
    const onHide = () => flush('leave');
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onHide);
    return () => { flush('navigate'); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pagehide', onHide); };
  }, [path]);

  return null;
}
