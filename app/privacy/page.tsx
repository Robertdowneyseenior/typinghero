import Shell from '@/components/Shell';
import { SITE } from '@/lib/data';

export const metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Page() {
  return (
    <Shell>
      <section className="seo" style={{ marginTop: 0 }}>
        <h1 style={{ textAlign: 'left' }}>Privacy policy</h1>
        <p>TypingBlitz does not require an account. Your typing results stay in your browser unless you choose to share them.</p>
        <h2>Advertising and cookies</h2>
        <p>We use Google AdSense to show ads. Google and its partners use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at Google Ads Settings (adssettings.google.com). Visitors in regions that require consent are asked before personalised ads are shown.</p>
        <h2>Analytics</h2>
        <p>We may collect anonymous usage data, such as pages visited and country, to improve the site.</p>
        <h2>Contact</h2>
        <p>Questions: {SITE.email}</p>
        <p>Last updated: 30 November 2026</p>
      </section>
    </Shell>
  );
}
