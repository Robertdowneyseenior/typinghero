import Legal from '@/components/Legal';
import { SITE } from '@/lib/data';

export const metadata = { title: 'Contact', alternates: { canonical: '/contact' } };

export default function Page() {
  return (
    <Legal title="Contact us">
      <p>Questions, feedback or a bug to report? Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We usually reply within two working days.</p>
      <p>Trendmint Digital Media Private Limited, Lucknow, Uttar Pradesh, India.</p>
    </Legal>
  );
}
