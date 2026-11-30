import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/data';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'TypingHero – Free Typing Speed Test & Typing Games', template: '%s | TypingHero' },
  description: 'Test your typing speed in WPM, practise with typing games and track accuracy. Free, fast, no sign-up.',
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: 'website' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#1d2027', width: 'device-width', initialScale: 1 };

const ADS = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // e.g. ca-pub-XXXX, set in Vercel once AdSense approves

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('th-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Outfit:wght@500;700&display=swap" rel="stylesheet" />
        {ADS && (
          <>
            <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`} crossOrigin="anonymous" data-ad-frequency-hint="30s" />
            <script dangerouslySetInnerHTML={{ __html: "window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};adConfig({preloadAdBreaks:'on'});" }} />
          </>
        )}
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url },
          { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE.name, url: SITE.url, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
        ]) }} />
      </body>
    </html>
  );
}
