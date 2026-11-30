import Legal from '@/components/Legal';

export const metadata = { title: 'About TypingHero', description: 'TypingHero is a free typing speed test and typing game site in English and Hindi.', alternates: { canonical: '/about' } };

export default function Page() {
  return (
    <Legal title="About TypingHero">
      <p>TypingHero is a free place to test and improve your typing speed. It offers clean timed tests, typing games, and, for learners in India, Hindi typing and government exam practice.</p>
      <p>Everything works in the browser with no account. We keep the typing screen free of distractions: ads appear only on result screens and between games, never while you type.</p>
      <p>TypingHero is made in Lucknow, India, by Trendmint Digital Media Private Limited.</p>
    </Legal>
  );
}
