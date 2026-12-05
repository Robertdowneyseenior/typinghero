import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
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

const mono = localFont({ variable: '--font-mono', display: 'swap', fallback: ['ui-monospace', 'monospace'], src: [
  { path: './fonts/jetbrains-mono-latin-400-normal.woff2', weight: '400' },
  { path: './fonts/jetbrains-mono-latin-ext-400-normal.woff2', weight: '400' },
  { path: './fonts/jetbrains-mono-latin-600-normal.woff2', weight: '600' },
  { path: './fonts/jetbrains-mono-latin-700-normal.woff2', weight: '700' },
] });
const sans = localFont({ variable: '--font-sans', display: 'swap', fallback: ['system-ui', 'sans-serif'], src: [
  { path: './fonts/outfit-latin-500-normal.woff2', weight: '500' },
  { path: './fonts/outfit-latin-700-normal.woff2', weight: '700' },
] });
const deva = localFont({ variable: '--font-deva', display: 'swap', preload: false, fallback: ['sans-serif'], src: [
  { path: './fonts/noto-sans-devanagari-devanagari-400-normal.woff2', weight: '400' },
  { path: './fonts/noto-sans-devanagari-devanagari-600-normal.woff2', weight: '600' },
  { path: './fonts/noto-sans-devanagari-devanagari-700-normal.woff2', weight: '700' },
] });
const GA = process.env.NEXT_PUBLIC_GA_ID; // G-XXXXXXX
const GTM = process.env.NEXT_PUBLIC_GTM_ID; // GTM-XXXXXXX (Google tag container from GA4 setup)
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID; // Microsoft Clarity project id
const ADS = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // e.g. ca-pub-XXXX, set in Vercel once AdSense approves

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${mono.variable} ${sans.variable} ${deva.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('th-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
        {GTM && !GA && (
          <>
            <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());" }} />
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM}`} />
          </>
        )}
        {GA && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}if(location.hostname==='typinghero.co'){gtag('js',new Date());gtag('config','${GA}');}` }} />
          </>
        )}
        {CLARITY && (
          <Script id="clarity" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: `if(location.hostname==='typinghero.co')(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");` }} />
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
