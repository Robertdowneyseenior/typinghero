import Shell from '@/components/Shell';
import { SITE } from '@/lib/data';

export const metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Page() {
  return (
    <Shell>
      <section className="seo" style={{ marginTop: 0 }}>
        <h1 style={{ textAlign: 'left' }}>Privacy policy</h1>
        <p>TypingHero does not require an account. Your typing results stay in your browser unless you choose to share them.</p>
        <h2>Advertising and cookies</h2>
        <p>We use Google AdSense to show ads. Google and its partners use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at Google Ads Settings (adssettings.google.com). Visitors in the European Economic Area, the UK and Switzerland are asked for consent through a Google-certified consent message before personalised ads are shown. Learn how Google uses data at policies.google.com/technologies/partner-sites.</p>
        <h2>Analytics</h2>
        <p>We use Google Analytics, Microsoft Clarity and Vercel Web Analytics to understand how the site is used, for example which pages are visited, which tests are taken, typing results, device type and country. Clarity may record anonymised mouse movements and clicks; nothing you type is linked to your identity. These tools may set cookies. See Google's and Microsoft's privacy policies for details.</p>
        <h2>Contact</h2>
        <p>Questions: {SITE.email}</p>
        <p>Last updated: 30 November 2026</p>
      </section>
    </Shell>
  );
}
