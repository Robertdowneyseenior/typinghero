import { notFound } from 'next/navigation';
import TestLanding, { testMeta } from '@/components/TestLanding';
import { TESTS } from '@/lib/tests';

type P = { params: Promise<{ test: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return TESTS.filter((t) => t.scope !== 'global').map((t) => ({ test: t.slug })); }
export async function generateMetadata({ params }: P) { const { test } = await params; return testMeta(test, true); }

export default async function Page({ params }: P) {
  const { test } = await params;
  if (!TESTS.some((t) => t.slug === test && t.scope !== 'global')) notFound();
  return <TestLanding slug={test} india />;
}
