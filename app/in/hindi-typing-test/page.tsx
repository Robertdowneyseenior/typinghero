import Shell, { Seo } from '@/components/Shell';
import Game from '@/components/Game';

export const metadata = {
  title: 'Hindi Typing Test Online – InScript (Mangal) Free Practice',
  description: 'हिंदी टाइपिंग टेस्ट: free Hindi typing test in InScript (Mangal Unicode) with on-screen keyboard, live WPM and accuracy. No Hindi keyboard install needed.',
  alternates: { canonical: '/in/hindi-typing-test' },
};

export default function Page() {
  return (
    <Shell india>
      <h1>Hindi typing test · हिंदी टाइपिंग टेस्ट</h1>
      <Game kind="test" india lang="hi" />
      <Seo
        title="InScript Hindi typing, right in your browser"
        paras={[
          'Type on your normal English keyboard and the page writes Hindi using the InScript layout. The highlighted key on the keyboard shows what to press next, including Shift for letters like आ and ख.',
          'Your speed is shown as correct words per minute, the way most Hindi typing exams count it.',
        ]}
        faqs={[
          ['क्या मुझे हिंदी कीबोर्ड इंस्टॉल करना होगा?', 'नहीं। यह पेज खुद अंग्रेज़ी कीबोर्ड को InScript हिंदी में बदल देता है।'],
          ['Is Krutidev supported?', 'InScript (Mangal) is live now. Krutidev and Remington Gail are coming next.'],
        ]}
      />
    </Shell>
  );
}
