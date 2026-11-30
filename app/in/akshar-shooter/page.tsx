import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';

export const metadata = {
  title: 'Akshar Shooter – Hindi & English Typing Game',
  description: 'Free typing game in Hindi and English: type the falling words to destroy them. Fun Hindi typing practice with InScript.',
  alternates: { canonical: '/in/akshar-shooter' },
};

export default function Page() {
  return (
    <Shell india>
      <h1>Akshar shooter typing game</h1>
      <Game kind="shooter" india />
      <Seo
        title="Hindi typing practice that feels like a game"
        paras={['Switch to हिन्दी and blast falling Hindi words using the InScript layout, or play in English. Levels speed up every eight words; wrong keys cost points.']}
        faqs={[['Is this good for exam practice?', 'It builds key memory fast. Pair it with the Sarkari exam mode for full passages under time.']]}
      />
    </Shell>
  );
}
