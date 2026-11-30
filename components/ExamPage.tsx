import Link from 'next/link';
import Shell, { Seo } from './Shell';
import Game from './Game';
import { EXAMS } from '@/lib/data';

export default function ExamPage({ slug }: { slug: string }) {
  const ex = EXAMS.find((e) => e.slug === slug)!;
  return (
    <Shell india>
      <h1>{ex.full}</h1>
      <div className="pills">
        {EXAMS.map((e) => <Link key={e.slug} href={`/in/sarkari-exam/${e.slug}`} className={e.slug === slug ? 'on' : ''}>{e.name}</Link>)}
      </div>
      <Game kind="exam" exam={slug} />
      <Seo
        title={`${ex.name} typing test pattern`}
        paras={[
          `The ${ex.name} typing test asks for about ${ex.en} WPM in English or ${ex.hi} WPM in Hindi, with a ${ex.min}-minute time limit. It is qualifying in nature, so you only need to clear the speed with few errors.`,
          'This practice mode copies the exam screen: passage above, typing box below, a countdown and a result with gross speed, net speed and error percentage. Rules here are simplified; always read the official notice.',
        ]}
        faqs={[
          [`Can I choose Hindi for ${ex.name}?`, 'Yes, the language is chosen in the application form and cannot be changed later.'],
          ['Is backspace allowed?', 'In most SSC typing tests backspace is allowed. It is allowed here too.'],
        ]}
      />
    </Shell>
  );
}
