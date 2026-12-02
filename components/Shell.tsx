import Link from 'next/link';
import { EXAMS } from '@/lib/data';
import { TESTS } from '@/lib/tests';
import Nav from './Nav';
import ThemeToggle from './ThemeToggle';

export function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#1d2027" />
      <rect x="4" y="3" width="24" height="23" rx="6" fill="#2c303a" />
      <path d="M18.5 5 9 17.6h6.2L13 27l10-13.2h-6.4z" fill="#F2643D" />
    </svg>
  );
}

export const GLOBAL_NAV = [['/', 'Typing test'], ['/word-shooter', 'Word shooter'], ['/learn-typing', 'Learn typing']];
export const INDIA_NAV = [['/in', 'Typing test'], ['/in/hindi-typing-test', 'Hindi typing'], ['/in/sarkari-exam', 'Sarkari exam'], ['/in/akshar-shooter', 'Akshar shooter']];

export default function Shell({ india, children }: { india?: boolean; children: React.ReactNode }) {
  const links = india ? INDIA_NAV : GLOBAL_NAV;
  return (
    <div className={'wrap' + (india ? ' india' : '')}>
      <header className="top">
        <Link href={india ? '/in' : '/'} className="brand" aria-label="TypingHero home"><Logo /><span>Typing<b>Hero</b></span></Link>
        <Nav links={links} />
        <span className="spacer" />
        {india && <span className="chip-r">India</span>}
        <ThemeToggle />
      </header>
      <main>{children}</main>
      <footer className="foot">
        <span>© 2026 TypingHero</span>
        {links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
        {india && EXAMS.map((e) => <Link key={e.slug} href={`/in/sarkari-exam/${e.slug}`}>{e.name} typing test</Link>)}
        {TESTS.filter((t) => t.scope !== (india ? 'global' : 'india')).map((t) => <Link key={t.slug} href={(india ? '/in/' : '/') + t.slug}>{t.h1.split(' · ')[0]}</Link>)}
        <Link href="/guides">Guides</Link>
        <Link href="/learn-typing">Learn typing</Link>
        <Link href="/tools/keyboard-tester">Keyboard tester</Link>
        <Link href="/tools/wpm-calculator">WPM calculator</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/security">Security</Link>
      </footer>
    </div>
  );
}

export function Seo({ title, paras, faqs }: { title: string; paras: string[]; faqs: [string, string][] }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <section className="seo">
      <h2>{title}</h2>
      {paras.map((p, i) => <p key={i}>{p}</p>)}
      <h2>Questions</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
