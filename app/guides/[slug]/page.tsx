import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { GUIDES } from '@/lib/guides';
import { SITE } from '@/lib/data';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: P) {
  const { slug } = await params; const g = GUIDES.find((x) => x.slug === slug);
  return g ? { title: g.title, description: g.desc, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: 'article' } } : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params; const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name }, datePublished: '2026-12-02', mainEntityOfPage: `${SITE.url}/guides/${g.slug}` };
  return (
    <Shell india={g.scope === 'india'}>
      <article className="seo" style={{ marginTop: 0 }}>
        <h1 style={{ textAlign: 'left', fontSize: 'clamp(26px,3.4vw,36px)', color: 'var(--ink)', fontFamily: 'Outfit' }}>{g.title}</h1>
        <p>{g.desc}</p>
        {g.sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((p, i) => <p key={i}>{p}</p>)}</section>)}
        <p style={{ marginTop: 32 }}><Link className="btn pri" href={g.cta[0]}>{g.cta[1]}</Link></p>
        <p><Link href="/guides">← All guides</Link></p>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </article>
    </Shell>
  );
}
