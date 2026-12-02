import type { MetadataRoute } from 'next';
import { EXAMS, SITE } from '@/lib/data';
import { TESTS } from '@/lib/tests';
import { LESSONS } from '@/lib/lessons';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/word-shooter', ...TESTS.filter((t) => t.scope !== 'india').map((t) => '/' + t.slug),
    '/in', '/in/hindi-typing-test', '/in/akshar-shooter', '/in/sarkari-exam', ...EXAMS.map((e) => `/in/sarkari-exam/${e.slug}`), ...TESTS.filter((t) => t.scope !== 'global').map((t) => '/in/' + t.slug),
    '/learn-typing', ...LESSONS.map((l) => '/learn-typing/' + l.slug),
    '/guides', ...GUIDES.map((g) => '/guides/' + g.slug), '/tools/keyboard-tester', '/tools/wpm-calculator',
    '/about', '/contact', '/privacy', '/terms', '/security',
  ];
  return paths.map((p) => ({ url: SITE.url + p, changeFrequency: 'weekly', priority: p === '/' || p === '/in' ? 1 : 0.7 }));
}
