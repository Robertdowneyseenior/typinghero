import Shell, { Seo } from '@/components/Shell';
import KeyboardTester from '@/components/KeyboardTester';

export const metadata = { title: 'Keyboard Tester – Check Every Key Online Free', description: 'Free online keyboard tester. Press each key to check it works: keys light up as you press them, and tested keys stay marked.', alternates: { canonical: '/tools/keyboard-tester' } };

export default function Page() {
  return (
    <Shell>
      <h1>Keyboard tester</h1>
      <KeyboardTester />
      <Seo title="How to test your keyboard" paras={['Press every key once. Keys light up while held and stay marked after they work, so a key that never turns green is the one to check. The last key line shows exactly what your computer received.', 'Use it to check a new keyboard, find a stuck or dead key, or confirm your layout before a typing test.']} faqs={[['Why does a key show a different letter?', 'Your system keyboard layout may differ from the printed keys. The code shown (for example KeyA) is the physical key; the letter is what your layout types.'], ['Does this work on laptops?', 'Yes. Some function keys and media keys are handled by the laptop itself and may not reach the browser.']]} />
    </Shell>
  );
}
