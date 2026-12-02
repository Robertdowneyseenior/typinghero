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
          `The ${ex.name} typing test asks for ${ex.en} words per minute in English or ${ex.hi} in Hindi, with a ${ex.min}-minute time limit. ${ex.about}`,
          'This practice mode copies the exam screen: passage above, typing box below, a countdown and a result with gross speed, net speed and error percentage. Rules here are simplified; always read the official notice.',
        ]}
        faqs={[
          [`Which Hindi keyboard can I use for ${ex.name}?`, 'Practise here with InScript (Mangal) or Krutidev / Remington. The layouts allowed differ between exams and years, so check your official notice.'],
          ['Is backspace allowed?', 'It depends on the exam: many allow it, some do not. It is allowed here; practise without it if your exam disables it.'],
        ]}
      />
    </Shell>
  );
}
