import type { MetadataRoute } from 'next';
import { EXAMS, SITE } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/word-shooter', '/in', '/in/hindi-typing-test', '/in/akshar-shooter', '/in/sarkari-exam', ...EXAMS.map((e) => `/in/sarkari-exam/${e.slug}`), '/privacy'];
  return paths.map((p) => ({ url: SITE.url + p, changeFrequency: 'weekly', priority: p === '/' || p === '/in' ? 1 : 0.7 }));
}
