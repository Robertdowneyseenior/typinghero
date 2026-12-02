// Touch-typing lessons: each drills one part of the keyboard with real words.
export type Lesson = { slug: string; title: string; keys: string; intro: string[]; tip: string; words: string[] };

export const LESSONS: Lesson[] = [
  { slug: 'home-row', title: 'Lesson 1: the home row', keys: 'a s d f · j k l ;',
    intro: ['Every finger has a resting key. Left hand: little finger on A, then S, D, F. Right hand: index on J, then K, L and the little finger on the semicolon. Feel the small bumps on F and J: they let you find home without looking.', 'Type each word, then return your fingers to the home row. Slow and correct beats fast and wrong.'],
    tip: 'Thumbs rest on the space bar. Never look down at the keys.',
    words: 'a sad dad lad fad add all fall hall lass glass flask ask asks salad falls dash lash flash jade lake desk skill'.split(' ') },
  { slug: 'top-row', title: 'Lesson 2: the top row', keys: 'q w e r t · y u i o p',
    intro: ['Reach up from the home row with the same finger that sits below each key, then come straight back. E and I are the most used letters on this row.', 'These words mix the top row with the home row you already know.'],
    tip: 'Move only the finger that reaches. Keep the others resting on home.',
    words: 'we were tree quiet route power tie your type write rope pour wipe tired yet out pit query other three'.split(' ') },
  { slug: 'bottom-row', title: 'Lesson 3: the bottom row', keys: 'z x c v b · n m , .',
    intro: ['Curl the finger down to reach the bottom row. B is pressed by the left index finger and N by the right index finger, so the two never cross.', 'The bottom row is the hardest to find blind, so go slowly here.'],
    tip: 'Keep your wrists off the desk while reaching down.',
    words: 'zinc van box mix cab bench calm move zoom brave cabin vex mob numb crab lynx bonus comb cave beam'.split(' ') },
  { slug: 'common-words', title: 'Lesson 4: the 100 most common words', keys: 'all letters',
    intro: ['A small set of words makes up a large share of everything we type. Typing them without thinking is the fastest way to raise your speed.', 'Aim for a smooth rhythm: the same steady beat for every key.'],
    tip: 'If you make a mistake, keep the rhythm and fix it calmly.',
    words: 'the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us'.split(' ') },
  { slug: 'numbers', title: 'Lesson 5: the number row', keys: '1 2 3 4 5 · 6 7 8 9 0',
    intro: ['Numbers sit above the top row. Each finger reaches two rows up: left little finger to 1, left index to 4 and 5, right index to 6 and 7, right little finger to 0.', 'Numbers come up in forms, invoices and data entry tests, so they are worth practising.'],
    tip: 'Reach and return. Do not drift your hand up to the number row.',
    words: '10 25 30 47 58 69 100 250 365 404 512 789 1024 2026 31 42 76 88 90 15'.split(' ') },
];
