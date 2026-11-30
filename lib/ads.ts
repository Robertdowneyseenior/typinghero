// AdSense rules followed here:
// - no ads while a test or game is running (only on result / game-over screens and page content)
// - full-screen ads only through the official H5 Games Ad Placement API (adBreak) at natural breaks;
//   Google decides if one plays and caps frequency
// - every unit is labelled "Advertisement" and kept away from buttons to avoid accidental clicks
// - no ads on legal/contact pages
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // ca-pub-XXXXXXXX
const SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT; // display unit id for result screens

export function adBreak(name: string) {
  const w = window as any;
  if (typeof w.adBreak === 'function') w.adBreak({ type: 'next', name });
}

export function adSlot() {
  if (CLIENT && SLOT)
    return `<div class="adwrap"><span class="adlbl">Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-client="${CLIENT}" data-ad-slot="${SLOT}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
  return process.env.NODE_ENV === 'production' ? '' : '<div class="ad">Advertisement (placeholder)</div>';
}

export function fillAds(root: HTMLElement) {
  root.querySelectorAll('ins.adsbygoogle:not([data-adsbygoogle-status])').forEach(() => {
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
  });
}
