import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';

export const metadata = {
  title: { absolute: 'Typing Test in Hindi & English – Free Online Typing Speed Test | TypingBlitz' },
  description: 'Free online typing test in English and Hindi (InScript). Check WPM and accuracy, practise for SSC, RRB and other government typing tests.',
  alternates: { canonical: '/in', languages: { en: '/', 'en-IN': '/in', 'x-default': '/' } },
};

export default function Page() {
  return (
    <Shell india>
      <h1>Typing test in English and Hindi</h1>
      <Game kind="test" india />
      <Seo
        title="Typing practice for jobs and government exams"
        paras={[
          'Choose English or हिन्दी, then a time or word count. Hindi uses the InScript layout, and the on-screen keyboard lights up the next key, so you do not need to install a Hindi keyboard.',
          'Preparing for SSC CHSL, SSC CGL or RRB NTPC? Use the Sarkari exam mode to practise with the real time limit and pass speed.',
        ]}
        faqs={[
          ['How much typing speed is needed for government jobs?', 'Most exams need 25 to 35 WPM. For example, SSC CHSL asks for 35 WPM in English or 30 WPM in Hindi. Always check the official notice for your exam.'],
          ['Which Hindi keyboard should I learn?', 'InScript works with Unicode (Mangal) fonts and is accepted in SSC and CPCT. Remington Gail and Krutidev are used in some state exams.'],
        ]}
      />
    </Shell>
  );
}
