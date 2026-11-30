import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/data';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import TimeTracker from '@/components/TimeTracker';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'TypingHero – Free Typing Speed Test & Typing Games', template: '%s | TypingHero' },
  description: 'Test your typing speed in WPM, practise with typing games and track accuracy. Free, fast, no sign-up.',
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: 'website' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#1d2027', width: 'device-width', initialScale: 1 };

const GA = process.env.NEXT_PUBLIC_GA_ID; // G-XXXXXXX
const GTM = process.env.NEXT_PUBLIC_GTM_ID; // GTM-XXXXXXX (Google tag container from GA4 setup)
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID; // Microsoft Clarity project id
const ADS = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // e.g. ca-pub-XXXX, set in Vercel once AdSense approves

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('th-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Outfit:wght@500;700&display=swap" rel="stylesheet" />
        {GTM && !GA && (
          <>
            <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());" }} />
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM}`} />
          </>
        )}
        {GA && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}if(location.hostname==='typinghero.co'){gtag('js',new Date());gtag('config','${GA}');}` }} />
          </>
        )}
        {CLARITY && (
          <script dangerouslySetInnerHTML={{ __html: `if(location.hostname==='typinghero.co')(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");` }} />
        )}
        {ADS && (
          <>
            <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`} crossOrigin="anonymous" data-ad-frequency-hint="30s" />
            <script dangerouslySetInnerHTML={{ __html: "window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};adConfig({preloadAdBreaks:'on'});" }} />
          </>
        )}
      </head>
      <body>
        {children}
        <Analytics />
        <TimeTracker />
        <SpeedInsights />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url },
          { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE.name, url: SITE.url, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
        ]) }} />
      </body>
    </html>
  );
}
