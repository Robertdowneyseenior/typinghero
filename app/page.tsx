import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';

export const metadata = {
  title: { absolute: 'Typing Speed Test – Check Your WPM Free | TypingBlitz' },
  description: 'Take a free typing speed test. See your words per minute and accuracy in 15, 30, 60 or 120 seconds. Clean, fast, no sign-up.',
  alternates: { canonical: '/', languages: { en: '/', 'en-IN': '/in', 'x-default': '/' } },
};

export default function Page() {
  return (
    <Shell>
      <h1>Typing speed test</h1>
      <Game kind="test" />
      <Seo
        title="How the typing speed test works"
        paras={[
          'Start typing and the timer begins. Your speed is counted in words per minute (WPM), where one word is five characters including the space. Only correctly typed words count toward your WPM; raw speed counts everything you typed.',
          'Pick a time (15 to 120 seconds) or a word count. Short tests show your sprint speed, longer ones show the speed you can hold. Press Tab any time to restart.',
        ]}
        faqs={[
          ['What is a good typing speed?', 'Around 40 WPM is average. 60 WPM is comfortably fast for office work, and 80 WPM or more is very fast.'],
          ['How is accuracy calculated?', 'Accuracy is the share of your keystrokes that matched the text. Mistakes you correct still count against it.'],
          ['How can I type faster?', 'Practise a few minutes daily, keep your fingers on the home row and look at the screen instead of the keyboard. Accuracy first, then speed.'],
        ]}
      />
    </Shell>
  );
}
