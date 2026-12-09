import { Link } from 'react-router-dom';
import { Flame, Star, Trophy } from 'lucide-react';
import { DAYS } from '@/curriculum/days';
import { ALL_LESSONS, getLesson } from '@/curriculum/lessons';
import { useStore } from '@/lib/store';
import { achievements, allSkills, lessonsDone, nextDay, revisionSkills, streak, totalStars } from '@/engines/progress';
import { STORIES } from '@/curriculum/stories';
import { cn } from '@/lib/utils';

const LABEL = { new: ['Not started', 'শুরু হয়নি'], practising: ['Practising', 'অনুশীলনে'], secure: ['Secure', 'ভালোভাবে জানে'], mastered: ['Mastered', 'আয়ত্ত'] } as const;

export default function Dashboard() {
  const { t, bi, state } = useStore();
  const done = new Set(lessonsDone(state)); const next = nextDay(state); const nl = getLesson(next);
  const rev = revisionSkills(state); const sk = allSkills(state); const ach = achievements(state);
  const reviseDays = (skill: string) => ALL_LESSONS().filter((l) => l.skills.includes(skill as never)).slice(0, 3).map((l) => l.day);
  return (
    <div className="space-y-6">
      <section className="card bg-gradient-to-br from-indigo-soft via-white to-orange-soft">
        <h1 className="text-3xl">{t('Welcome back!', 'আবার স্বাগতম!')} 👋</h1>
        <p className="font-semibold text-mute">{state.level ? `${t('Level', 'স্তর')} ${state.level}` : t('You have not chosen a level yet.', 'এখনো স্তর বেছে নাওনি।')} · {t('Day', 'দিন')} {next}/100</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to={`/lesson/${next}`} className="btn btn-orange">{done.size ? t('Continue lesson', 'পাঠ চালিয়ে যাও') : t('Start Day 1', 'Day 1 শুরু করো')}: {bi(nl.title)}</Link>
          <Link to="/assess/daily" className="btn btn-soft">{t('Daily challenge', 'আজকের চ্যালেঞ্জ')}</Link>
          {!state.level && <Link to="/start" className="btn btn-soft">{t('Choose a level', 'স্তর বেছে নাও')}</Link>}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-label={t('Summary', 'সারসংক্ষেপ')}>
        {[{ i: Trophy, n: done.size, l: t('Lessons done', 'পাঠ শেষ') }, { i: Flame, n: streak(state), l: t('Day streak', 'দিনের ধারা') }, { i: Star, n: totalStars(state), l: t('Stars', 'তারা') }, { i: Trophy, n: state.xp, l: 'XP' }].map(({ i: Icon, n, l }) => (
          <div key={l} className="card flex items-center gap-3 !p-4"><Icon className="h-9 w-9 text-orange" aria-hidden /><div><p className="text-3xl font-extrabold leading-none">{n}</p><p className="text-sm font-bold text-mute">{l}</p></div></div>
        ))}
      </section>

      <section aria-labelledby="road"><h2 id="road" className="mb-2 text-2xl">{t('My 100-day roadmap', 'আমার ১০০ দিনের পথ')}</h2>
        <div className="grid grid-cols-10 gap-1.5 sm:grid-cols-20">
          {DAYS.map((d) => (
            <Link key={d.d} to={`/lesson/${d.d}`} aria-label={`${t('Day', 'দিন')} ${d.d}: ${bi(d.t)}${done.has(d.d) ? ` (${t('done', 'শেষ')})` : ''}`}
              className={cn('grid aspect-square place-items-center rounded-lg text-xs font-extrabold', done.has(d.d) ? 'bg-good text-white' : d.d === next ? 'bg-orange text-white ring-2 ring-orange/40' : 'bg-indigo-soft text-indigo')}>{d.d}</Link>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card space-y-3" aria-labelledby="skills"><h2 id="skills" className="text-xl">{t('Phonics skills', 'Phonics skill')}</h2>
          <ul className="space-y-2">{sk.map((s) => (
            <li key={s.id} className="flex items-center gap-3"><span className="w-40 shrink-0 text-sm font-extrabold">{bi(s)}</span>
              <span className="h-3 flex-1 overflow-hidden rounded-full bg-line" aria-hidden><span className={cn('block h-full rounded-full', s.level === 'mastered' ? 'bg-good' : s.level === 'secure' ? 'bg-sky' : 'bg-orange')} style={{ width: `${Math.round(s.acc * 100)}%` }} /></span>
              <span className="w-24 text-right text-xs font-bold text-mute">{t(...LABEL[s.level] as [string, string])}</span></li>))}</ul>
          <p className="text-xs font-semibold text-mute">{t('"Mastered" needs at least 10 answers at 80% or better, plus practical tasks (building, spelling, sorting) or a teacher\'s confirmation. Multiple-choice alone is not enough.', '"আয়ত্ত" হতে হলে অন্তত ১০টি উত্তরে ৮০% বা বেশি এবং হাতে-কলমে কাজ (গড়া, বানান, সাজানো) বা শিক্ষকের নিশ্চিতকরণ লাগে। শুধু MCQ যথেষ্ট নয়।')}</p></section>
        <div className="space-y-5">
          <section className="card space-y-2" aria-labelledby="rev"><h2 id="rev" className="text-xl">{t('Recommended revision', 'পুনরায় অনুশীলনের পরামর্শ')}</h2>
            {rev.length === 0 ? <p className="font-semibold text-mute">{t('Nothing to revise yet. Keep going!', 'এখনো পুনরায় দেখার কিছু নেই। চালিয়ে যাও!')}</p> :
              <ul className="space-y-2">{rev.slice(0, 4).map((s) => (<li key={s.id} className="font-semibold"><b>{bi(s)}</b> ({Math.round(s.acc * 100)}%): {reviseDays(s.id).map((d) => <Link key={d} to={`/lesson/${d}`} className="ml-1 chip">{t('Day', 'দিন')} {d}</Link>)}</li>))}</ul>}</section>
          <section className="card space-y-2" aria-labelledby="read"><h2 id="read" className="text-xl">{t('Reading progress', 'পড়ার অগ্রগতি')}</h2>
            <p className="font-semibold">{Object.keys(state.stories).length} / {STORIES.length} {t('stories read', 'গল্প পড়া হয়েছে')}</p>
            <Link to="/stories" className="btn btn-soft min-h-11 text-sm">{t('Go to stories', 'গল্পে যাও')}</Link></section>
          <section className="card space-y-2" aria-labelledby="ach"><h2 id="ach" className="text-xl">{t('Achievements', 'অর্জন')}</h2>
            <ul className="flex flex-wrap gap-2">{ach.map((a) => <li key={a.id} className={cn('chip', a.got ? 'bg-sun-soft text-sun' : 'opacity-40')}><span aria-hidden>{a.icon}</span>&nbsp;{t(a.en, a.bn)}</li>)}</ul></section>
        </div>
      </div>
    </div>
  );
}
