import Link from 'next/link';
import Shell, { Seo } from '@/components/Shell';
import { LESSONS } from '@/lib/lessons';

export const metadata = {
  title: 'Learn Typing – Free Touch Typing Lessons for Beginners',
  description: 'Learn to touch type for free: five short lessons from the home row to numbers, with real practice words and live WPM.',
  alternates: { canonical: '/learn-typing' },
};

export default function Page() {
  return (
    <Shell>
      <section className="seo" style={{ marginTop: 0 }}>
        <h1 style={{ textAlign: 'left' }}>Learn touch typing, free</h1>
        <p>Five short lessons take you from the home row to the number row. Each one has a live drill, so you learn and practise on the same page.</p>
      </section>
      <div className="lessons">
        {LESSONS.map((l, i) => (
          <Link key={l.slug} href={`/learn-typing/${l.slug}`}><b>Lesson {i + 1}</b><span>{l.title.split(': ')[1]}</span><small>{l.keys}</small></Link>
        ))}
      </div>
      <Seo
        title="How to learn touch typing"
        paras={['Touch typing means typing without looking at the keyboard, using all ten fingers. It feels slow for the first week, then becomes much faster than hunt-and-peck typing.', 'Practise 10 to 15 minutes a day. Do each lesson until you can finish it with 95% accuracy, then move on and take a full typing test to see your speed.']}
        faqs={[['How long does it take to learn touch typing?', 'Most people learn the layout in two to three weeks of daily practice, and keep getting faster for months.'], ['Should I learn on a laptop or a desktop keyboard?', 'Either works. The key positions are the same; what matters is practising regularly.']]}
      />
    </Shell>
  );
}
