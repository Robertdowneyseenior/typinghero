// Requests an H5 Games full-screen ad at a natural break (every game end).
// Google decides whether one actually plays and caps frequency; no-op until AdSense is live.
export function adBreak(name: string) {
  const w = window as any;
  if (typeof w.adBreak === 'function') w.adBreak({ type: 'next', name });
}
export const AD_SLOT = '<div class="ad">Advertisement</div>';
