// Guides: answer the questions people search before and after a typing test.
export type Guide = { slug: string; title: string; desc: string; scope: 'global' | 'india'; sections: [string, string[]][]; cta: [string, string] };

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-increase-typing-speed', scope: 'global', cta: ['/typing-practice', 'Start typing practice'],
    title: 'How to increase typing speed: a simple plan that works',
    desc: 'A practical plan to type faster: fix your posture, learn touch typing, practise in short daily sessions and track your WPM.',
    sections: [
      ['Start with accuracy, not speed', ['Speed comes from not having to fix mistakes. If you type 60 WPM but make an error every few words, the time spent correcting drags your real speed down. Aim for 95% accuracy or better before you push the pace.']],
      ['Learn touch typing', ['Looking at the keys caps your speed, because your eyes keep jumping between screen and keyboard. Learn the home row (A S D F and J K L ;) and which finger presses each key. Our free lessons walk you through it in five short steps.']],
      ['Practise a little every day', ['Ten to fifteen focused minutes a day beats one long session a week. Your hands learn through repetition, and short sessions keep you fresh enough to type correctly.']],
      ['Use a steady rhythm', ['Fast typists type evenly rather than in bursts. Try to give every key the same beat. When you hit a hard word, slow down slightly instead of rushing and missing.']],
      ['Practise the words you type most', ['A small group of very common words makes up much of everyday text. Drilling them until they are automatic gives a quick, real speed boost.']],
      ['Measure progress', ['Take a one-minute test at the start of each session and note the result. Weekly averages show your real progress better than any single test.']],
    ],
  },
  {
    slug: 'what-is-a-good-typing-speed', scope: 'global', cta: ['/1-minute-typing-test', 'Take a 1 minute test'],
    title: 'What is a good typing speed? WPM explained',
    desc: 'What WPM means, how it is calculated, and what counts as an average, good and fast typing speed for work and exams.',
    sections: [
      ['What WPM means', ['WPM stands for words per minute. In typing tests a word is counted as five characters, including spaces, so long and short words are treated fairly. Net WPM counts only correct work; raw or gross WPM counts everything you typed.']],
      ['Typical speeds', ['Around 40 WPM is a common average for people who type regularly. 60 WPM is comfortably fast for office work, and 80 WPM or more is very fast. Professional typists and competitive players go well beyond 100 WPM.']],
      ['What jobs and exams ask for', ['Many office and government jobs set a minimum between 25 and 40 WPM. In India, for example, SSC CHSL asks for 35 WPM in English or 30 in Hindi. Always check the exact rule for your job or exam.']],
      ['Accuracy matters as much as speed', ['Most tests reduce your score for mistakes or set an error limit. A steady 50 WPM with high accuracy usually beats a messy 65.']],
    ],
  },
  {
    slug: 'ssc-typing-test-rules', scope: 'india', cta: ['/in/sarkari-exam/ssc-chsl', 'Practise the SSC CHSL test'],
    title: 'SSC typing test rules: speed, time and how it is checked',
    desc: 'SSC CHSL and CGL typing test rules explained simply: required speed, time limit, KDPH, Hindi keyboard options and how to prepare.',
    sections: [
      ['Required speed', ['For SSC CHSL (LDC / JSA) the requirement is 35 words per minute in English or 30 words per minute in Hindi, which SSC also expresses as about 10,500 and 9,000 key depressions per hour. The test lasts 10 minutes.']],
      ['English or Hindi', ['You choose the typing language in your application, and it cannot be changed later. Pick the one you type faster and more accurately in.']],
      ['It is a qualifying test', ['The CHSL typing test does not add marks to your merit. You only need to reach the required speed within the error limit, so accuracy is your safety net.']],
      ['How to prepare', ['Practise full 10-minute passages, not just short bursts, so you can hold your speed. Read the latest official notice for the current error rules and Hindi keyboard options, as details can change between years.']],
    ],
  },
  {
    slug: 'krutidev-vs-inscript', scope: 'india', cta: ['/in/krutidev-typing-test', 'Try the Krutidev typing test'],
    title: 'Krutidev vs InScript vs Remington Gail: which Hindi keyboard should you learn?',
    desc: 'The difference between Krutidev (Remington), Remington Gail and InScript Hindi typing, which exams use them, and which one to learn.',
    sections: [
      ['Krutidev (Remington)', ['Kruti Dev 010 is an older, non-Unicode Hindi font typed with the Remington layout, the classic Hindi typewriter arrangement. It is widely taught in typing institutes and still allowed in many state tests.']],
      ['Remington Gail', ['Remington Gail keeps the same Remington key positions but produces Unicode text, usually in the Mangal font. If you already know Krutidev, you can move to Remington Gail with little effort.']],
      ['InScript', ['InScript is the Indian standard keyboard for Unicode Hindi, built into Windows and other systems. Its layout is logical: vowels on the left, consonants on the right.']],
      ['Which one should you learn?', ['Check which layouts your target exam allows, then choose one and stick with it. Switching layouts later costs a lot of practice time. If your exam allows both, learn the one you can get faster at sooner.']],
    ],
  },
  {
    slug: 'wpm-vs-kdph', scope: 'india', cta: ['/tools/wpm-calculator', 'Open the WPM and KDPH calculator'],
    title: 'WPM vs KDPH: how government typing speed is measured',
    desc: 'What KDPH (key depressions per hour) means, how it converts to WPM, and how to calculate your speed for typing exams.',
    sections: [
      ['What KDPH means', ['KDPH means key depressions per hour: how many keys you press in an hour of typing. Government tests often state speed this way because it does not depend on word length.']],
      ['Converting KDPH to WPM', ['Exams usually treat one word as five key depressions. So WPM = KDPH ÷ 5 ÷ 60. For example, 10,500 KDPH ÷ 300 = 35 WPM, and 9,000 KDPH ÷ 300 = 30 WPM.']],
      ['Gross and net speed', ['Gross speed counts all keys you pressed. Net speed subtracts a penalty for mistakes. Each exam has its own penalty rule, so read the official notice carefully.']],
    ],
  },
];
