import Link from 'next/link';
import Shell from '@/components/Shell';
import { GUIDES } from '@/lib/guides';

export const metadata = { title: 'Typing Guides – Speed, WPM, Exams and Hindi Keyboards', description: 'Free guides on typing faster, WPM, government typing tests and Hindi keyboards like Krutidev and InScript.', alternates: { canonical: '/guides' } };

export default function Page() {
  return (
    <Shell>
      <section className="seo" style={{ marginTop: 0 }}><h1 style={{ textAlign: 'left' }}>Typing guides</h1><p>Short, practical answers to the questions people ask about typing speed, tests and keyboards.</p></section>
      <div className="lessons">
        {GUIDES.map((g) => <Link key={g.slug} href={`/guides/${g.slug}`}><b>{g.scope === 'india' ? 'India' : 'Guide'}</b><span>{g.title.split(':')[0]}</span><small>{g.desc}</small></Link>)}
      </div>
    </Shell>
  );
}
