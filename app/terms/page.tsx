import Legal from '@/components/Legal';

export const metadata = { title: 'Terms of Use', alternates: { canonical: '/terms' } };

export default function Page() {
  return (
    <Legal title="Terms of use">
      <p>TypingHero is provided free of charge for personal practice. You may use it as often as you like, but you may not copy the site, scrape it, or use automated tools to play or submit results.</p>
      <p>Exam practice modes follow published speed and time rules in a simplified form. They are for practice only and do not guarantee any exam result. Always check the official notice for your exam.</p>
      <p>The site is shown with advertising. We are not responsible for the content of third-party ads or the websites they link to.</p>
      <p>We may change these terms or the site at any time. Last updated: 30 November 2026.</p>
    </Legal>
  );
}
