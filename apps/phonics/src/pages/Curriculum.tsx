import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { DAYS, PHASES } from '@/curriculum/days';
import { getLesson } from '@/curriculum/lessons';
import { useStore } from '@/lib/store';
import { lessonsDone, nextDay } from '@/engines/progress';
import { cn } from '@/lib/utils';

export default function Curriculum() {
  const { t, bi, state } = useStore();
  const [phase, setPhase] = useState(0);
  const done = new Set(lessonsDone(state)); const next = nextDay(state);
  const list = DAYS.filter((d) => !phase || (d.d >= PHASES[phase - 1].from && d.d <= PHASES[phase - 1].to));
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('The 100-day curriculum', '১০০ দিনের পাঠক্রম')}</h1>
      <p className="max-w-3xl font-semibold text-mute">{t('Each day has one topic, one objective and a practice plan. You can repeat any day, or open a later one. There is no time limit.', 'প্রতিদিনের একটি বিষয়, একটি লক্ষ্য ও অনুশীলনের পরিকল্পনা আছে। যেকোনো দিন আবার করা যায় বা পরের দিন খোলা যায়। কোনো সময়সীমা নেই।')}</p>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('Phase', 'ধাপ')}>
        {[{ n: 0, en: 'All', bn: 'সব' }, ...PHASES.map((p) => ({ n: p.n, en: `Phase ${p.n}`, bn: `ধাপ ${p.n}` }))].map((p) => (
          <button key={p.n} role="tab" aria-selected={phase === p.n} type="button" onClick={() => setPhase(p.n)} className={cn('btn min-h-11', phase === p.n ? 'btn-primary' : 'btn-soft')}>{t(p.en, p.bn)}</button>
        ))}
      </div>
      {PHASES.filter((p) => !phase || p.n === phase).map((p) => (
        <section key={p.n} aria-labelledby={`ph${p.n}`} className="space-y-3">
          <div><h2 id={`ph${p.n}`} className="text-2xl">{t('Phase', 'ধাপ')} {p.n}: {bi({ en: p.en, bn: p.bn })}</h2><p className="font-semibold text-mute">{t('Days', 'দিন')} {p.from}–{p.to} · {bi(p.goal)}</p></div>
          <ul className="grid gap-2 md:grid-cols-2">
            {list.filter((d) => d.d >= p.from && d.d <= p.to).map((d) => {
              const l = getLesson(d.d); const isDone = done.has(d.d);
              return (
                <li key={d.d}>
                  <Link to={`/lesson/${d.d}`} className={cn('flex items-center gap-3 rounded-2xl border-2 bg-white p-3 transition hover:-translate-y-0.5', isDone ? 'border-good' : d.d === next ? 'border-orange' : 'border-line')}>
                    <span className={cn('grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg font-extrabold', isDone ? 'bg-good-soft text-good' : 'bg-indigo-soft text-indigo')}>{isDone ? <Check className="h-6 w-6" aria-label={t('done', 'শেষ')} /> : d.d}</span>
                    <span className="min-w-0 flex-1"><span className="block font-extrabold leading-tight">{bi(d.t)}</span><span className="block truncate text-sm font-semibold text-mute">{bi(l.objective)}</span></span>
                    {d.d === next && <span className="chip bg-orange-soft text-orange">{t('Next', 'পরেরটা')}</span>}
                    {l.authored && <span className="chip hidden sm:inline-flex bg-purple-soft text-purple">★</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="text-sm font-semibold text-mute">★ {t('Lessons with hand-written teaching content. All 100 days are playable.', 'যেসব পাঠে হাতে লেখা teaching content আছে। ১০০ দিনের সবকটিই খেলা/করা যায়।')}</p>
    </div>
  );
}
