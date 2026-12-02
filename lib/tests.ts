// Keyword landing pages. Each has its own preset and its own useful text (no thin or duplicate pages).
export type TestPage = { slug: string; h1: string; title: string; desc: string; mode: 'time' | 'words'; n: number; paras: string[]; faqs: [string, string][]; lang?: string; scope?: 'both' | 'global' | 'india' };

export const TESTS: TestPage[] = [
  {
    slug: '30-second-typing-test', h1: '30 second typing test', mode: 'time', n: 30,
    title: '30 Second Typing Test – Quick WPM Check',
    desc: 'Check your typing speed in just 30 seconds. Free WPM and accuracy test, no sign-up.',
    paras: ['Thirty seconds is enough to see your sprint speed: how fast you type when you are fresh and focused. It is the best length for warming up or for quick daily checks.', 'Short tests usually score a little higher than longer ones, because there is no time for fatigue. Compare like with like when you track progress.'],
    faqs: [['Is a 30 second test accurate?', 'It is a good snapshot, but one result can swing by a few WPM. Take three and look at the average.'], ['Why is my 30 second score higher than my 5 minute score?', 'Speed drops slightly as hands tire and attention drifts. That gap shrinks with regular practice.']],
  },
  {
    slug: '1-minute-typing-test', h1: '1 minute typing test', mode: 'time', n: 60,
    title: '1 Minute Typing Test – Free Online WPM Test',
    desc: 'Free 1 minute typing test. Measure your words per minute and accuracy instantly, then retry to beat your best.',
    paras: ['The one-minute test is the most common way to measure typing speed, and the number most people quote when they say how fast they type.', 'Type the words as they appear and press space to move on. Mistyped words are underlined so you can see where you slip.'],
    faqs: [['What is a good 1 minute typing score?', 'Around 40 WPM is typical. 60 WPM or more is fast, and above 90 WPM puts you among very quick typists.'], ['Should I correct mistakes?', 'Yes. Only correct words count toward WPM, so fixing an error quickly usually pays off.']],
  },
  {
    slug: '2-minute-typing-test', h1: '2 minute typing test', mode: 'time', n: 120,
    title: '2 Minute Typing Test – Measure Steady Typing Speed',
    desc: 'Take a free 2 minute typing test to measure the speed you can hold, with accuracy and raw WPM.',
    paras: ['Two minutes is long enough to show whether you can keep your pace, yet short enough to repeat a few times in one sitting.', 'Watch your accuracy as well as WPM: a steady 97% or better is the base for real speed gains.'],
    faqs: [['Do job typing tests last two minutes?', 'Some do. Many employers use 1 to 5 minute tests, so practising a few lengths prepares you for any of them.']],
  },
  {
    slug: '3-minute-typing-test', h1: '3 minute typing test', mode: 'time', n: 180,
    title: '3 Minute Typing Test – Free Speed and Accuracy Check',
    desc: 'Free 3 minute typing test for job and school practice. See net WPM, raw speed and accuracy.',
    paras: ['Three minutes is a common length for job applications and typing certificates, because it shows consistent speed rather than a lucky burst.', 'Keep a relaxed rhythm instead of rushing. Even pace with few errors beats fast bursts with many corrections.'],
    faqs: [['How do employers check typing speed?', 'Usually with a timed test of a few minutes that reports net WPM and accuracy, similar to this one.']],
  },
  {
    slug: '5-minute-typing-test', h1: '5 minute typing test', mode: 'time', n: 300,
    title: '5 Minute Typing Test – Endurance WPM Test',
    desc: 'Free 5 minute typing test. Measure the typing speed and accuracy you can keep up over a longer passage.',
    paras: ['Five minutes tests endurance. It is the closest to real work, where you type for long stretches without a break.', 'Sit upright, keep wrists loose and breathe normally. Tension is the main reason scores fall in long tests.'],
    faqs: [['Why does my speed drop in long tests?', 'Fatigue and lost focus. Regular long sessions train both, and the drop gets smaller over time.']],
  },
  {
    slug: '10-minute-typing-test', h1: '10 minute typing test', mode: 'time', n: 600,
    title: '10 Minute Typing Test – Long Typing Speed Test',
    desc: 'Free 10 minute typing test for exam and job preparation. Track WPM and accuracy over a long session.',
    paras: ['Many official typing exams run for ten minutes or more. Practising the full length builds the stamina you need on the day.', 'Take a moment before starting to settle your posture. Over ten minutes, comfort matters as much as speed.'],
    faqs: [['Which exams use a 10 minute typing test?', 'Several government recruitment tests use 10 to 15 minutes. Check the official notice for your exam.']],
  },
  {
    slug: 'wpm-test', h1: 'WPM test: words per minute', mode: 'time', n: 60,
    title: 'WPM Test – Check Your Words Per Minute Free',
    desc: 'Free WPM test. Find your words per minute and accuracy in one minute, with raw speed and mistake tracking.',
    paras: ['WPM means words per minute. In typing tests a word is counted as five characters, including spaces, so long and short words are measured fairly.', 'Net WPM counts only correctly typed words. Raw WPM counts everything you typed, including mistakes. The gap between them shows how much errors cost you.'],
    faqs: [['How is WPM calculated?', 'Correct characters typed divided by five, then divided by the minutes taken.'], ['What is the difference between WPM and CPM?', 'CPM is characters per minute. Divide CPM by five to get WPM.']],
  },
  {
    slug: 'typing-practice', h1: 'Typing practice', mode: 'words', n: 50,
    title: 'Typing Practice – Free Words Practice to Type Faster',
    desc: 'Free typing practice with common English words. No timer pressure: finish 50 words, see your speed and improve daily.',
    paras: ['This practice mode gives you a set number of words instead of a clock, so you can focus on clean, accurate typing.', 'A simple routine works: ten minutes a day, eyes on the screen, fingers back to the home row after every word. Most people see clear gains within two to three weeks.'],
    faqs: [['How long until I type faster?', 'With daily practice most people gain 5 to 15 WPM in the first month.'], ['Should I learn touch typing first?', 'Yes, if you still look at the keys. Touch typing is the base for every speed gain after that.']],
  },

  // ---------- India: Hindi layouts and regional languages ----------
  {
    slug: 'krutidev-typing-test', scope: 'india', lang: 'kd', h1: 'Krutidev typing test · कृतिदेव टाइपिंग टेस्ट', mode: 'time', n: 60,
    title: 'Krutidev Typing Test – Free Kruti Dev (Remington) Hindi Typing Practice',
    desc: 'Free Krutidev typing test online. Practise Kruti Dev 010 / Remington Hindi typing on your normal keyboard, with key hints, WPM and accuracy.',
    paras: ['Kruti Dev uses the Remington keyboard layout, the one taught in most typing institutes and used in many state government typing tests. Type on your normal keyboard exactly as you would in Kruti Dev: for example "d" gives क, "k" adds the ा matra, and the short i (ि) is typed before its letter with "f".', 'Below the words you see the keys for the current word, so beginners can learn the layout while practising. Your speed is counted as correct words per minute, the way most Hindi typing exams count it.'],
    faqs: [['Do I need the Kruti Dev font installed?', 'No. The page converts your keystrokes and shows proper Hindi letters, so it works on any computer.'], ['Is Krutidev the same as Remington?', 'Kruti Dev is a font that uses the Remington layout. Remington Gail with Unicode fonts like Mangal uses almost the same keys.'], ['Which exams use Krutidev?', 'Many state recruitment and court typing tests allow Kruti Dev or Remington. Always check the official notice for your exam.']],
  },
  {
    slug: 'remington-typing-test', scope: 'india', lang: 'kd', h1: 'Remington Hindi typing test', mode: 'time', n: 60,
    title: 'Remington Hindi Typing Test – Free Remington Gail Typing Practice',
    desc: 'Free Remington Hindi typing test. Practise the Remington (Gail) layout used with Kruti Dev and Mangal fonts, with live key hints and WPM.',
    paras: ['Remington is the classic Hindi typewriter layout, and most Hindi typists learn on it. Remington Gail brings the same key positions to Unicode fonts like Mangal, so what you practise here carries over to both.', 'Each word shows its keystrokes underneath. Start slowly, follow the hint, and aim for clean words before speed.'],
    faqs: [['Remington Gail or InScript: which is better?', 'Both are accepted in many exams. Remington is common in typing institutes; InScript is the Indian standard built into Windows. Choose the one your exam and practice allow, and stick to it.'], ['How fast should I type in Hindi?', 'Most government typing tests ask for 25 to 30 words per minute in Hindi.']],
  },
  {
    slug: 'mangal-typing-test', scope: 'india', lang: 'hi', h1: 'Mangal typing test (InScript)', mode: 'time', n: 60,
    title: 'Mangal Typing Test – Free Hindi Unicode (InScript) Typing Practice',
    desc: 'Free Mangal font typing test with the InScript Hindi keyboard. Practise Unicode Hindi typing for SSC and other exams, with an on-screen keyboard.',
    paras: ['Mangal is a Unicode Hindi font, which is why exams and offices use it: the text works on every computer. It is usually typed with the InScript keyboard, which this test uses.', 'The on-screen keyboard lights up the next key, including Shift for letters like आ and ख, so you can learn the layout as you go.'],
    faqs: [['Can I type Mangal with the Remington layout?', 'Yes, with Remington Gail. Practise it on our Remington typing test page.'], ['Do I need to install anything?', 'No. Type on your normal keyboard and the page writes Hindi.']],
  },
  {
    slug: 'marathi-typing-test', scope: 'india', lang: 'mr', h1: 'Marathi typing test · मराठी टायपिंग टेस्ट', mode: 'time', n: 60,
    title: 'Marathi Typing Test – Free Online Marathi Typing Practice (InScript)',
    desc: 'Free Marathi typing test online with the InScript keyboard. Practise Marathi typing speed with an on-screen keyboard, WPM and accuracy.',
    paras: ['Marathi is written in Devanagari, so it uses the same InScript keyboard as Hindi. Practise common Marathi words and the on-screen keyboard shows the next key.', 'Speed is counted as correct words per minute. Build accuracy first, then push the pace.'],
    faqs: [['Is the Marathi keyboard the same as Hindi?', 'Yes. InScript Devanagari is shared, with Marathi letters like ळ on Shift + N.'], ['Do I need a Marathi keyboard installed?', 'No. The page converts your normal keys to Marathi.']],
  },
  // ---------- Global: other languages ----------
  ...([
    ['spanish', 'es', 'Spanish', 'español', 'Prueba de mecanografía en español'],
    ['french', 'fr', 'French', 'français', 'Test de dactylographie en français'],
    ['german', 'de', 'German', 'deutsch', 'Tipptest auf Deutsch'],
    ['portuguese', 'pt', 'Portuguese', 'português', 'Teste de digitação em português'],
    ['italian', 'it', 'Italian', 'italiano', 'Test di dattilografia in italiano'],
    ['indonesian', 'id', 'Indonesian', 'bahasa Indonesia', 'Tes mengetik bahasa Indonesia'],
    ['turkish', 'tr', 'Turkish', 'türkçe', 'Türkçe klavye hız testi'],
  ] as const).map(([slug, lang, name, native, local]): TestPage => ({
    slug: `${slug}-typing-test`, scope: 'global', lang, h1: `${name} typing test · ${local}`, mode: 'time', n: 60,
    title: `${name} Typing Test – Free ${name} WPM Test Online`,
    desc: `Free ${name} typing test with the most common ${name} words. Check your WPM and accuracy in ${native}, including accented letters.`,
    paras: [`Practise typing in ${name} with the words people actually use most. Accented letters count, so it is a true test of your ${name} keyboard skills.`, `Use your normal ${name} keyboard layout. If you only have an English keyboard, your system's international layout lets you type the accents.`],
    faqs: [[`How do I type ${name} accents?`, `Switch your computer to a ${name} keyboard layout, or use the US-International layout, where accents are typed with a dead key followed by the letter.`], [`Is ${name} typing slower than English?`, 'Usually a little at first, because of accents and longer words. With practice the gap closes.']],
  })),
];
