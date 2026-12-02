import Link from 'next/link';
import Shell, { Seo } from './Shell';
import Game from './Game';
import { TESTS } from '@/lib/tests';

export default function TestLanding({ slug, india }: { slug: string; india?: boolean }) {
  const t = TESTS.find((x) => x.slug === slug)!;
  const base = india ? '/in/' : '/';
  return (
    <Shell india={india}>
      <h1>{t.h1}</h1>
      <Game kind="test" india={india} mode={t.mode} n={t.n} lang={t.lang} />
      <Seo title={`About the ${t.h1.toLowerCase()}`} paras={t.paras} faqs={t.faqs} />
      <nav className="pills" style={{ marginTop: 32 }} aria-label="More typing tests">
        {TESTS.filter((x) => x.slug !== slug && x.scope !== (india ? 'global' : 'india')).map((x) => <Link key={x.slug} href={base + x.slug}>{x.h1}</Link>)}
      </nav>
    </Shell>
  );
}

export function testMeta(slug: string, india?: boolean) {
  const t = TESTS.find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: t.title,
    description: t.desc,
    alternates: { canonical: (india ? '/in/' : '/') + slug, ...(t.scope ? {} : { languages: { en: '/' + slug, 'en-IN': '/in/' + slug, 'x-default': '/' + slug } }) },
  };
}
