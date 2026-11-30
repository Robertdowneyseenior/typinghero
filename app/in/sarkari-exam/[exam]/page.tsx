import { notFound } from 'next/navigation';
import ExamPage from '@/components/ExamPage';
import { EXAMS } from '@/lib/data';

type P = { params: Promise<{ exam: string }> };

export function generateStaticParams() {
  return EXAMS.map((e) => ({ exam: e.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P) {
  const { exam } = await params;
  const ex = EXAMS.find((e) => e.slug === exam);
  if (!ex) return {};
  return {
    title: `${ex.name} Typing Test Online – Free Practice (English & Hindi)`,
    description: `Practise the ${ex.name} typing test free: ${ex.en} WPM English / ${ex.hi} WPM Hindi, ${ex.min}-minute timer, gross and net speed, error %.`,
    alternates: { canonical: `/in/sarkari-exam/${ex.slug}` },
  };
}

export default async function Page({ params }: P) {
  const { exam } = await params;
  if (!EXAMS.some((e) => e.slug === exam)) notFound();
  return <ExamPage slug={exam} />;
}
