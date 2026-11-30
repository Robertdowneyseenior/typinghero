import Legal from '@/components/Legal';
import { SITE } from '@/lib/data';

export const metadata = { title: 'Security', description: 'How TypingHero keeps the site safe and how to report a security issue.', alternates: { canonical: '/security' } };

export default function Page() {
  return (
    <Legal title="Security">
      <p>TypingHero runs entirely in your browser and does not ask for passwords, payments or personal details. Your typing results are not linked to your identity.</p>
      <h2>How the site is protected</h2>
      <ul>
        <li>All traffic is encrypted with HTTPS, and browsers are told to always use it.</li>
        <li>The site cannot be embedded in other websites, which blocks click-jacking.</li>
        <li>Pasting into exam mode is disabled and no text you type is sent to our servers.</li>
        <li>Hosting is on Vercel, with automatic security updates.</li>
      </ul>
      <h2>Report a security issue</h2>
      <p>If you find a vulnerability, please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject "Security" and steps to reproduce it. Please give us reasonable time to fix it before sharing it publicly. We do not take legal action against good-faith research.</p>
      <p>Last updated: 30 November 2026.</p>
    </Legal>
  );
}
