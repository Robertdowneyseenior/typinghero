import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';

export const metadata = {
  title: 'Word Shooter – Free Typing Game',
  description: 'A fast typing game: type the falling words to blast them before they land. Builds speed and accuracy. Free in your browser.',
  alternates: { canonical: '/word-shooter' },
};

export default function Page() {
  return (
    <Shell>
      <h1>Word shooter typing game</h1>
      <Game kind="shooter" />
      <Seo
        title="Play, and get faster without noticing"
        paras={['Words fall from the top. Type one to lock on and finish it to fire. Every eight words the level rises and the words fall faster. Wrong keys cost points, so accuracy wins.']}
        faqs={[
          ['Does a typing game really improve speed?', 'Yes. Short, fun rounds make you practise more often, and the time pressure trains you to find keys without looking.'],
          ['Do I need an account?', 'No. Open the page and press Start.'],
        ]}
      />
    </Shell>
  );
}
