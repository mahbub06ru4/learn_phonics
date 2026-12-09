import { useState, type ReactNode } from 'react';
import { RotateCcw, Star } from 'lucide-react';
import type { Q } from '@/engines/activities';
import { SKILLS } from '@/curriculum/types';
import { useStore } from '@/lib/store';
import { QuestionView } from './QuestionView';
import { stopAudio } from '@/engines/audio';

export interface RunResult { score: number; max: number; bySkill: Record<string, [number, number]>; wrong: Q[] }

/** Plays a list of questions one by one, records every answer, and shows a result with suggestions. No time limit. */
export function Runner({ qs, onFinish, record = true, actions }: { qs: Q[]; onFinish?: (r: RunResult) => void; record?: boolean; actions?: (r: RunResult, retry: () => void) => ReactNode }) {
  const { answer, t, bi } = useStore();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [by, setBy] = useState<Record<string, [number, number]>>({});
  const [wrong, setWrong] = useState<Q[]>([]);
  const [fin, setFin] = useState<RunResult | null>(null);
  const [run, setRun] = useState(0);

  const q = qs[i];
  const resolved = (ok: boolean) => {
    if (record) answer(q, ok);
    setScore((s) => s + (ok ? 1 : 0));
    setBy((b) => { const o = b[q.skill] ?? [0, 0]; return { ...b, [q.skill]: [o[0] + (ok ? 1 : 0), o[1] + 1] }; });
    if (!ok) setWrong((w) => [...w, q]);
  };
  const next = () => {
    stopAudio();
    if (i + 1 < qs.length) return setI(i + 1);
    const r: RunResult = { score, max: qs.length, bySkill: by, wrong };
    setFin(r); onFinish?.(r);
  };
  const retry = () => { setI(0); setScore(0); setBy({}); setWrong([]); setFin(null); setRun((x) => x + 1); };

  if (fin) {
    const pct = fin.max ? fin.score / fin.max : 0; const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
    const weak = Object.entries(fin.bySkill).filter(([, [a, b]]) => b >= 2 && a / b < 0.7).map(([k]) => SKILLS.find((s) => s.id === k)).filter(Boolean);
    return (
      <div className="card mx-auto max-w-xl space-y-4 text-center">
        <div className="flex justify-center gap-1" aria-label={`${stars} / 3`}>{[1, 2, 3].map((n) => <Star key={n} className={`h-12 w-12 ${n <= stars ? 'fill-sun text-sun' : 'text-line'}`} aria-hidden />)}</div>
        <h2 className="text-2xl">{pct >= 0.9 ? t('Excellent work!', 'চমৎকার!') : pct >= 0.7 ? t('Good job!', 'ভালো করেছ!') : t('Keep practising. You can try again!', 'অনুশীলন চালিয়ে যাও। আবার চেষ্টা করতে পারো!')}</h2>
        <p className="text-xl font-extrabold text-indigo">{fin.score} / {fin.max}</p>
        {weak.length > 0 && <p className="rounded-2xl bg-sun-soft p-3 font-bold text-sun">{t('Practise more:', 'আরও অনুশীলন করো:')} {weak.map((w) => bi(w!)).join(', ')}</p>}
        {fin.wrong.length > 0 && (
          <details className="rounded-2xl bg-sky-soft p-3 text-left">
            <summary className="cursor-pointer font-bold text-sky">{t(`Review ${fin.wrong.length} to practise`, `${fin.wrong.length}টি আবার দেখো`)}</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm font-semibold">{fin.wrong.map((w) => <li key={w.id}>{bi(w.prompt)} — {bi(w.explain)}</li>)}</ul>
          </details>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-soft" onClick={retry}><RotateCcw className="h-5 w-5" aria-hidden /> {t('Try again', 'আবার করো')}</button>
          {actions?.(fin, retry)}
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center gap-3" aria-label={`${i + 1} / ${qs.length}`}>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={qs.length} aria-valuenow={i}><div className="h-full rounded-full bg-orange transition-all" style={{ width: `${(i / qs.length) * 100}%` }} /></div>
        <span className="text-sm font-extrabold text-mute">{i + 1}/{qs.length}</span>
      </div>
      <div className="card"><QuestionView key={`${run}-${q.id}`} q={q} onResolved={(r) => resolved(r.correct)} onNext={next} last={i + 1 === qs.length} /></div>
    </div>
  );
}
