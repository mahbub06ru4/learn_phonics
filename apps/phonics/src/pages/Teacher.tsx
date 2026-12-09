import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Eye, EyeOff, Printer } from 'lucide-react';
import { DAY_MAP, PHASES } from '@/curriculum/days';
import { ALL_LESSONS, getLesson, practiceFor } from '@/curriculum/lessons';
import { useStore } from '@/lib/store';
import type { Q } from '@/engines/activities';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';

const KEY = 'skilldev-phonics:hide-key';
export const answerText = (q: Q): string => {
  if (q.fmt === 'choice') return q.options?.find((o) => o.id === q.answer)?.label ? `${q.options.find((o) => o.id === q.answer)!.label}${q.options.find((o) => o.id === q.answer)!.sub ? ' ' + q.options.find((o) => o.id === q.answer)!.sub : ''}` : q.answer;
  if (q.fmt === 'build') return q.target!.join(q.activity === 'sentence-order' ? ' ' : ' + ');
  if (q.fmt === 'type') return q.answer;
  if (q.fmt === 'sort') return Object.entries(q.map!).map(([k, v]) => `${k} → ${v}`).join(', ');
  if (q.fmt === 'pairs') return q.pairs!.map((p) => `${p.l} = ${p.r}`).join(', ');
  return '—';
};

function useHide(): [boolean, (v: boolean) => void] {
  const [h, setH] = useState(() => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } });
  return [h, (v) => { setH(v); try { sessionStorage.setItem(KEY, v ? '1' : '0'); } catch { /* ignore */ } }];
}

export default function Teacher() {
  const { day: dp } = useParams(); const { t, bi, state, setChecklist } = useStore();
  const [hide, setHide] = useHide();
  if (!dp) {
    return (
      <div className="space-y-5">
        <h1 className="text-3xl">{t('Teacher Mode', 'শিক্ষক মোড')}</h1>
        <p className="max-w-3xl font-semibold text-mute">{t('A teaching guide for every lesson, for parents and teachers. It needs no account. Each guide has preparation, a Bangla teaching script, a demonstration, a question bank, activities, homework and a checklist, and it prints on its own.', 'অভিভাবক ও শিক্ষকদের জন্য প্রতিটি পাঠের teaching guide। কোনো অ্যাকাউন্ট লাগে না। প্রতিটি guide-এ প্রস্তুতি, বাংলা teaching script, demonstration, প্রশ্নভান্ডার, কার্যক্রম, বাড়ির কাজ ও checklist আছে; আর এটি আলাদাভাবে প্রিন্টও হয়।')}</p>
        <label className="card flex cursor-pointer items-center gap-3"><input type="checkbox" className="h-6 w-6" checked={hide} onChange={(e) => setHide(e.target.checked)} /><span className="font-extrabold">{t('Hide answer keys while I am teaching', 'পড়ানোর সময় উত্তর লুকিয়ে রাখো')}</span></label>
        {PHASES.map((p) => (
          <section key={p.n} className="space-y-2"><h2 className="text-xl">{t('Phase', 'ধাপ')} {p.n}: {bi({ en: p.en, bn: p.bn })}</h2>
            <ul className="grid gap-2 md:grid-cols-2">{ALL_LESSONS().filter((l) => l.day >= p.from && l.day <= p.to).map((l) => (<li key={l.day}><Link to={`/teacher/${l.day}`} className="flex items-center gap-3 rounded-2xl border-2 border-line bg-white p-3 hover:bg-indigo-soft"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-soft font-extrabold text-indigo">{l.day}</span><span className="font-bold">{bi(l.title)}</span></Link></li>))}</ul></section>))}
      </div>
    );
  }
  const day = Number(dp); if (!DAY_MAP.has(day)) return <NotFound />;
  const l = getLesson(day); const g = l.guide; const qs = practiceFor(day);
  const chk = state.checklists[day] ?? [false, false, false, false, false];
  const Sec = ({ k, title, children }: { k: string; title: string; children: React.ReactNode }) => (<section className="card space-y-2 print:break-inside-avoid"><h2 className="text-xl"><span className="mr-2 chip">{k}</span>{title}</h2>{children}</section>);
  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center gap-2">
        <Link to="/teacher" className="btn btn-soft min-h-11">← {t('All lessons', 'সব পাঠ')}</Link>
        <Link to={`/lesson/${day}`} className="btn btn-soft min-h-11">{t('Open the child\'s lesson', 'শিশুর পাঠ খোলো')}</Link>
        <Link to={`/worksheets/${day}`} className="btn btn-soft min-h-11">{t('Worksheet', 'ওয়ার্কশিট')}</Link>
        <button type="button" className="btn btn-soft min-h-11" onClick={() => setHide(!hide)}>{hide ? <Eye className="h-5 w-5" aria-hidden /> : <EyeOff className="h-5 w-5" aria-hidden />} {hide ? t('Show answer keys', 'উত্তর দেখাও') : t('Hide answer keys', 'উত্তর লুকাও')}</button>
        <button type="button" className="btn btn-primary min-h-11" onClick={() => window.print()}><Printer className="h-5 w-5" aria-hidden /> {t('Print lesson plan', 'পাঠ-পরিকল্পনা প্রিন্ট')}</button>
      </div>
      <header><p className="chip">SkillDev Phonics · {t('Day', 'দিন')} {day} · {t('Phase', 'ধাপ')} {l.phase}</p><h1 className="mt-1 text-3xl">{bi(l.title)}</h1>{l.authored && <p className="text-sm font-bold text-purple">★ {t('Hand-written lesson', 'হাতে লেখা পাঠ')}</p>}</header>
      <Sec k="A" title={t('Preparation', 'প্রস্তুতি')}>
        <p><b>{t('Objective', 'লক্ষ্য')}:</b> {bi(l.objective)}</p><p lang="bn"><b>প্রয়োজনীয় উপকরণ:</b></p>
        <ul className="list-disc pl-5 font-semibold" lang="bn">{g.prep.materials.map((m) => <li key={m}>{m}</li>)}</ul>
        <p lang="bn"><b>আগে যা জানা দরকার:</b> {g.prep.prior}</p><p lang="bn"><b>আনুমানিক সময়:</b> {g.prep.minutes} মিনিট</p><p lang="bn"><b>বসার ব্যবস্থা:</b> {g.prep.setup}</p>
      </Sec>
      <Sec k="B" title={t('Teacher script', 'Teacher script')}><ol className="list-decimal space-y-2 pl-5 font-semibold" lang="bn">{g.script.map((s, i) => <li key={i}>{s}</li>)}</ol></Sec>
      <Sec k="C" title={t('Teaching demonstration', 'Teaching demonstration')}><div lang="bn" className="space-y-1 font-semibold">
        <p><b>কী দেখাবে:</b> {g.demo.show}</p><p><b>কী বলবে:</b> {g.demo.say}</p><p><b>কী জিজ্ঞাসা করবে:</b> {g.demo.ask}</p><p><b>শিশু কী করবে:</b> {g.demo.child}</p>
        <p><b>যে ভুলগুলোর দিকে নজর রাখবে:</b></p><ul className="list-disc pl-5">{g.demo.mistakes.map((m) => <li key={m}>{m}</li>)}</ul></div></Sec>
      <Sec k="D" title={t('Question bank', 'প্রশ্নভান্ডার')}><ol className="list-decimal space-y-2 pl-5 font-semibold" lang="bn">{g.questions.map((q, i) => (<li key={i}><span className="chip mr-2 bg-sun-soft text-sun">{q.type}</span>{q.q}{!hide && <span className="ml-2 font-extrabold text-good">→ {q.a}</span>}{hide && <span className="no-print ml-2 text-mute">(…)</span>}</li>))}</ol></Sec>
      <Sec k="E" title={t('Teaching activities', 'Teaching activities')}><dl className="space-y-1 font-semibold" lang="bn">
        {([['Warm-up', g.activities.warm], ['Main activity', g.activities.main], ['Guided practice', g.activities.guided], ['Independent practice', g.activities.independent], ['Revision', g.activities.revision]] as const).map(([k, v]) => <div key={k}><dt className="inline font-extrabold">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl></Sec>
      <Sec k="F" title={t('Homework', 'বাড়ির কাজ')}><ul className="list-disc space-y-1 pl-5 font-semibold" lang="bn">{g.homework.map((h) => <li key={h}>{h}</li>)}</ul></Sec>
      <Sec k="G" title={t('Lesson evaluation', 'পাঠ মূল্যায়ন')}><ul className="space-y-1" lang="bn">{g.checklist.map((c, i) => (<li key={c}><label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" className="h-6 w-6" checked={!!chk[i]} onChange={(e) => setChecklist(day, i, e.target.checked)} />{c}</label></li>))}</ul>
        <p className="no-print text-xs font-semibold text-mute">{t('Ticks are saved in this browser only.', 'টিক চিহ্ন শুধু এই browser-এ জমা থাকে।')}</p></Sec>
      <Sec k="✓" title={t('Practice answer key', 'অনুশীলনের উত্তর')}>
        {hide ? <p className="font-semibold text-mute">{t('Hidden while teaching. Use the button above to show it.', 'পড়ানোর সময় লুকানো। উপরের বোতাম দিয়ে দেখাও।')}</p> :
          <ol className="list-decimal space-y-1 pl-5 text-sm font-semibold">{qs.map((q) => <li key={q.id}>{q.prompt.en} <span className="text-good">→ {answerText(q)}</span></li>)}</ol>}</Sec>
      <nav className="no-print flex justify-between" aria-label="Lessons">{day > 1 ? <Link className="btn btn-soft" to={`/teacher/${day - 1}`}>← {t('Day', 'দিন')} {day - 1}</Link> : <span />}{day < 100 && <Link className="btn btn-soft" to={`/teacher/${day + 1}`}>{t('Day', 'দিন')} {day + 1} →</Link>}</nav>
      <span className={cn('hidden')} aria-hidden>{state.xp}</span>
    </div>
  );
}
