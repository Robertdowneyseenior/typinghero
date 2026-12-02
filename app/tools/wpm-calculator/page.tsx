import Shell, { Seo } from '@/components/Shell';
import WpmCalculator from '@/components/WpmCalculator';

export const metadata = { title: 'WPM Calculator – Net WPM, Gross WPM and KDPH', description: 'Free typing speed calculator: convert key depressions, time and mistakes into gross WPM, net WPM and KDPH, the way government typing tests do.', alternates: { canonical: '/tools/wpm-calculator' } };

export default function Page() {
  return (
    <Shell>
      <h1>WPM and KDPH calculator</h1>
      <WpmCalculator />
      <Seo title="How typing speed is calculated" paras={['Typing tests count one word as five key depressions. Gross speed is everything you typed divided by five and by the minutes. Net speed subtracts a penalty for each mistake.', 'KDPH (key depressions per hour) is common in Indian government notices: 35 WPM equals 10,500 KDPH and 30 WPM equals 9,000 KDPH.']} faqs={[['How do I convert KDPH to WPM?', 'Divide KDPH by 300 (five keys per word, sixty minutes per hour). For example 9,000 KDPH ÷ 300 = 30 WPM.'], ['What penalty should I use?', 'It depends on the exam. Many use a fixed number of words per full mistake; enter the value from your official notice.']]} />
    </Shell>
  );
}
