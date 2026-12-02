'use client';
import { useEffect, useRef } from 'react';
import { initTyping } from '@/lib/typing';
import { initExam } from '@/lib/exam';
import { initShooter } from '@/lib/shooter';

type Props = { kind: 'test' | 'exam' | 'shooter'; india?: boolean; lang?: string; exam?: string; mode?: string; n?: number; words?: string[] };

export default function Game({ kind, india = false, lang, exam, mode, n, words }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (kind === 'test') return initTyping(el, { india, lang, mode, n, words });
    if (kind === 'exam') return initExam(el, { exam, lang });
    return initShooter(el, { india });
  }, [kind, india, lang, exam, mode, n, words]);
  return <div ref={ref} className="game" />;
}
