import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BookOpen, GraduationCap } from 'lucide-react';
import { DAY_MAP, PHASES } from '@/curriculum/days';
import { getLesson, practiceFor } from '@/curriculum/lessons';
import { useStore } from '@/lib/store';
import { CardStepper } from '@/components/lessons/Cards';
import { Runner } from '@/components/lessons/Runner';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';
import { SKILLS } from '@/curriculum/types';

export default function LessonPage() {
  const { day: dp } = useParams(); const day = Number(dp);
  const { t, bi, state, finishLesson } = useStore();
  const nav = useNavigate();
  const [tab, setTab] = useState<'learn' | 'practice'>('learn');
  const [seed, setSeed] = useState(day);
  useEffect(() => { setTab('learn'); setSeed(day); }, [day]);
  if (!DAY_MAP.has(day)) return <NotFound />;
  const l = getLesson(day); const phase = PHASES[l.phase - 1]; const rec = state.lessons[day];
  const qs = practiceFor(day, seed);
  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2"><span className="chip">{t('Day', 'দিন')} {day} / 100</span><span className="chip bg-sky-soft text-sky">{t('Phase', 'ধাপ')} {l.phase}: {bi({ en: phase.en, bn: phase.bn })}</span>{rec?.done && <span className="chip bg-good-soft text-good">✓ {'★'.repeat(rec.stars)}</span>}{l.authored && <span className="chip bg-purple-soft text-purple">★ {t('Full lesson', 'পূর্ণাঙ্গ পাঠ')}</span>}</div>
        <h1 className="text-3xl">{bi(l.title)}</h1>
        <p className="font-semibold text-mute"><b>{t('Goal', 'লক্ষ্য')}:</b> {bi(l.objective)}</p>
        <div className="no-print flex flex-wrap gap-2">
          <Link to={`/teacher/${day}`} className="btn btn-soft min-h-11 text-sm"><GraduationCap className="h-4 w-4" aria-hidden /> {t('Teacher guide', 'শিক্ষক নির্দেশিকা')}</Link>
          <Link to={`/worksheets/${day}`} className="btn btn-soft min-h-11 text-sm"><BookOpen className="h-4 w-4" aria-hidden /> {t('Worksheet', 'ওয়ার্কশিট')}</Link>
        </div>
      </header>
      <div className="flex gap-2" role="tablist">
        {(['learn', 'practice'] as const).map((k) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={cn('btn min-h-11', tab === k ? 'btn-primary' : 'btn-soft')}>{k === 'learn' ? t('1. Learn', '১. শেখো') : t('2. Practise', '২. অনুশীলন')}</button>
        ))}
      </div>
      {tab === 'learn' ? <CardStepper cards={l.cards} spec={l.spec} onDone={() => setTab('practice')} /> : (
        <Runner key={seed} qs={qs} onFinish={(r) => finishLesson(day, r.score, r.max)}
          actions={(r) => (
            <>
              <button type="button" className="btn btn-soft" onClick={() => { setSeed((s) => s + 100); }}>{t('New questions', 'নতুন প্রশ্ন')}</button>
              <button type="button" className="btn btn-soft" onClick={() => setTab('learn')}>{t('Learn again', 'আবার শেখো')}</button>
              {day < 100 && <button type="button" className="btn btn-orange" onClick={() => nav(`/lesson/${day + 1}`)}>{t('Next day', 'পরের দিন')} →</button>}
              {day === 100 && <Link to="/report" className="btn btn-orange">{t('See my report', 'আমার রিপোর্ট দেখো')}</Link>}
              <span className="sr-only">{r.score}</span>
            </>
          )} />
      )}
      {tab === 'practice' && <p className="text-center text-sm font-semibold text-mute">{t('Skills practised here:', 'এখানে যে skill অনুশীলন হচ্ছে:')} {l.skills.map((s) => bi(SKILLS.find((x) => x.id === s)!)).join(', ') || '—'}</p>}
    </div>
  );
}
