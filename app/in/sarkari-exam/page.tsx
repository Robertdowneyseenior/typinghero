import ExamPage from '@/components/ExamPage';

export const metadata = {
  title: 'Sarkari Exam Typing Test – SSC CHSL, CGL, RRB NTPC Practice',
  description: 'Free government exam typing test practice in English and Hindi: SSC CHSL, SSC CGL and RRB NTPC with real time limits and pass speeds.',
  alternates: { canonical: '/in/sarkari-exam' },
};

export default function Page() {
  return <ExamPage slug="ssc-chsl" />;
}
