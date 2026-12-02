import Link from 'next/link';
import Shell from '@/components/Shell';

type P = { searchParams: Promise<{ w?: string; a?: string; t?: string }> };
const num = (v: string | undefined, max: number) => Math.max(0, Math.min(max, parseInt(v || '0', 10) || 0));

export async function generateMetadata({ searchParams }: P) {
  const q = await searchParams;
  const w = num(q.w, 300), a = num(q.a, 100), t = (q.t || 'en').replace(/[^a-z]/g, '').slice(0, 3);
  const img = `/api/og?w=${w}&a=${a}&t=${t}`;
  return {
    title: `${w} WPM typing score – can you beat it?`,
    description: `Someone typed ${w} words per minute with ${a}% accuracy on TypingHero. Take the free typing test and beat their score.`,
    robots: { index: false, follow: true },
    openGraph: { images: [{ url: img, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: [img] },
  };
}

export default async function Page({ searchParams }: P) {
  const q = await searchParams;
  const w = num(q.w, 300), a = num(q.a, 100);
  const india = ['hi', 'kd', 'mr'].includes(q.t || '');
  return (
    <Shell india={india}>
      <section className="share">
        <h1>A friend's typing score</h1>
        <div className="big"><b>{w}</b><span>wpm</span></div>
        <p style={{ color: 'var(--dim)' }}>{a}% accuracy</p>
        <Link className="btn pri" href={india ? '/in' : '/'}>Beat this score</Link>
      </section>
    </Shell>
  );
}
