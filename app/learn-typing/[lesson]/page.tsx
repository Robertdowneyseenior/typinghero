import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';
import { LESSONS } from '@/lib/lessons';

type P = { params: Promise<{ lesson: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return LESSONS.map((l) => ({ lesson: l.slug })); }
export async function generateMetadata({ params }: P) {
  const { lesson } = await params;
  const l = LESSONS.find((x) => x.slug === lesson);
  if (!l) return {};
  return { title: `${l.title} – Free Typing Lesson`, description: `${l.title} (${l.keys}): finger positions, a tip and a live typing drill. Free touch typing lesson.`, alternates: { canonical: `/learn-typing/${l.slug}` } };
}

export default async function Page({ params }: P) {
  const { lesson } = await params;
  const i = LESSONS.findIndex((x) => x.slug === lesson);
  if (i < 0) notFound();
  const l = LESSONS[i], next = LESSONS[i + 1];
  return (
    <Shell>
      <h1>{l.title} · {l.keys}</h1>
      <Game kind="test" mode="words" n={25} words={l.words} />
      <Seo title={l.title} paras={[...l.intro, `Tip: ${l.tip}`]} faqs={[['When should I move to the next lesson?', 'When you can finish this drill with at least 95% accuracy without looking at the keys.']]} />
      <nav className="pills" style={{ marginTop: 32 }}>
        <Link href="/learn-typing">All lessons</Link>
        {next && <Link href={`/learn-typing/${next.slug}`}>Next: {next.title.split(': ')[1]}</Link>}
      </nav>
    </Shell>
  );
}
