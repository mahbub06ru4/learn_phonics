import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Runner, type RunResult } from '@/components/lessons/Runner';
import { PHASES } from '@/curriculum/days';
import { finalQuestions, phaseQuestions, placeLearner, placementQuestions, weeklyQuestions, type Placement } from '@/engines/assessment';
import { practiceFor } from '@/curriculum/lessons';
import { nextDay, revisionSkills } from '@/engines/progress';
import { SKILLS } from '@/curriculum/types';
import type { Q } from '@/engines/activities';
import NotFound from './NotFound';

function Run({ kind, phase }: { kind: 'placement' | 'weekly' | 'phase' | 'final' | 'daily'; phase?: number }) {
  const { t, bi, state, finishAssessment, chooseLevel } = useStore();
  const nav = useNavigate();
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 90000) + 1);
  const [placed, setPlaced] = useState<Placement | null>(null);
  const qs = useMemo<Q[]>(() => {
    if (kind === 'placement') return placementQuestions(seed);
    if (kind === 'weekly') return weeklyQuestions(state, seed);
    if (kind === 'phase') return phaseQuestions(phase ?? 1, seed);
    if (kind === 'final') return finalQuestions(seed);
    const rev = revisionSkills(state)[0];
    const base = practiceFor(nextDay(state), seed).slice(0, 4);
    const extra = rev ? practiceFor(Math.max(1, Math.min(100, Math.floor(seed % 14) + 1)), seed).filter((q) => q.skill === rev.id).slice(0, 2) : [];
    return [...base, ...extra];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, phase, seed]);
  const finish = (r: RunResult) => {
    if (kind === 'daily') return;
    finishAssessment({ kind: kind as 'placement' | 'weekly' | 'phase' | 'final', phase, score: r.score, max: r.max, bySkill: r.bySkill });
    if (kind === 'placement') { const ok = qs.map((q) => !r.wrong.some((w) => w.id === q.id)); setPlaced(placeLearner(qs, ok)); }
  };
  const title = kind === 'placement' ? t('Placement check', 'Placement check') : kind === 'weekly' ? t('Weekly review', 'সাপ্তাহিক পুনরালোচনা') : kind === 'phase' ? `${t('Phase', 'ধাপ')} ${phase} ${t('assessment', 'মূল্যায়ন')}` : kind === 'final' ? t('Final assessment (Day 100)', 'চূড়ান্ত মূল্যায়ন (Day 100)') : t('Daily challenge', 'আজকের চ্যালেঞ্জ');
  return (
    <div className="space-y-5">
      <Link to="/assess" className="btn btn-soft min-h-11">← {t('Assessment center', 'Assessment center')}</Link>
      <h1 className="text-3xl">{title}</h1>
      <p className="font-semibold text-mute">{t('There is no time limit. Hints appear after a wrong answer. After two wrong tries the answer is shown and explained.', 'কোনো সময়সীমা নেই। ভুল উত্তরের পর হিন্ট আসে। দুবার ভুল হলে উত্তর দেখিয়ে বোঝানো হয়।')}</p>
      <Runner key={seed} qs={qs} onFinish={finish} actions={(r) => (
        <>
          <button type="button" className="btn btn-soft" onClick={() => setSeed((s) => s + 1)}>{t('New questions', 'নতুন প্রশ্ন')}</button>
          {placed && <button type="button" className="btn btn-orange" onClick={() => { chooseLevel(placed.level, true); nav(`/lesson/${placed.startDay}`); }}>{t(`Start at Day ${placed.startDay}`, `Day ${placed.startDay} থেকে শুরু করো`)}</button>}
          {kind !== 'placement' && <Link to="/report" className="btn btn-soft">{t('My report', 'আমার রিপোর্ট')}</Link>}
          <span className="sr-only">{r.score}</span>
        </>
      )} />
      {placed && <div className="card bg-good-soft/50"><h2 className="text-xl">{t('Suggested start', 'পরামর্শ')}: {t('Level', 'স্তর')} {placed.level}</h2><p className="font-semibold">{t(placed.en, placed.bn)}</p><p className="text-sm font-semibold text-mute">{t('This is a suggestion, not a grade. You can start anywhere.', 'এটা একটা পরামর্শ, গ্রেড নয়। যেকোনো জায়গা থেকে শুরু করা যায়।')}</p></div>}
      <p className="text-xs font-semibold text-mute">{t('Skills tested:', 'যে skill পরীক্ষা হচ্ছে:')} {[...new Set(qs.map((q) => q.skill))].map((s) => bi(SKILLS.find((x) => x.id === s)!)).join(', ')}</p>
    </div>
  );
}

export default function Assess() {
  const { kind, phase } = useParams(); const { t, bi, state } = useStore();
  if (kind === 'placement' || kind === 'weekly' || kind === 'final' || kind === 'daily') return <Run kind={kind} />;
  if (kind === 'phase') { const n = Number(phase); if (!PHASES[n - 1]) return <NotFound />; return <Run kind="phase" phase={n} />; }
  if (kind) return <NotFound />;
  const last = state.assessments.slice(-5).reverse();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">{t('Assessment center', 'Assessment center')}</h1>
      <p className="max-w-3xl font-semibold text-mute">{t('Assessments check listening, building, spelling and reading, not just multiple choice. A skill is only marked "mastered" when practical tasks are also done well.', 'Assessment শোনা, গড়া, বানান ও পড়া — শুধু MCQ নয় — পরীক্ষা করে। হাতে-কলমে কাজও ভালো না হলে কোনো skill "আয়ত্ত" চিহ্নিত হয় না।')}</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { to: '/assess/placement', en: 'Placement check', bn: 'Placement check', d: t('Where should we start? About 24 questions.', 'কোথা থেকে শুরু করব? প্রায় ২৪টি প্রশ্ন।') },
          { to: '/assess/daily', en: 'Daily challenge', bn: 'আজকের চ্যালেঞ্জ', d: t('A few questions from today\'s lesson and a weak skill.', 'আজকের পাঠ ও দুর্বল একটি skill থেকে কয়েকটি প্রশ্ন।') },
          { to: '/assess/weekly', en: 'Weekly review', bn: 'সাপ্তাহিক পুনরালোচনা', d: t('Mixed questions from your recent lessons.', 'সাম্প্রতিক পাঠগুলো থেকে মিশ্র প্রশ্ন।') },
          ...PHASES.map((p) => ({ to: `/assess/phase/${p.n}`, en: `Phase ${p.n} assessment`, bn: `ধাপ ${p.n} মূল্যায়ন`, d: bi({ en: p.en, bn: p.bn }) })),
          { to: '/assess/final', en: 'Final assessment (Day 100)', bn: 'চূড়ান্ত মূল্যায়ন (Day 100)', d: t('Letter names, sounds, blending, segmenting, spelling, sentences, comprehension and reading aloud.', 'অক্ষরের নাম, ধ্বনি, blending, segmenting, বানান, বাক্য, বোঝা ও জোরে পড়া।') },
        ].map((a) => (<Link key={a.to} to={a.to} className="card block space-y-2 transition hover:-translate-y-0.5"><ClipboardCheck className="h-8 w-8 text-indigo" aria-hidden /><h2 className="text-xl">{t(a.en, a.bn)}</h2><p className="font-semibold text-mute">{a.d}</p></Link>))}
      </div>
      {last.length > 0 && <section className="card"><h2 className="mb-2 text-xl">{t('Recent results', 'সাম্প্রতিক ফল')}</h2><ul className="space-y-1 font-semibold">{last.map((a) => <li key={a.id}>{new Date(a.at).toLocaleDateString()} — {a.kind}{a.phase ? ` ${a.phase}` : ''}: {a.score}/{a.max}</li>)}</ul></section>}
    </div>
  );
}
