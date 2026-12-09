import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Printer } from 'lucide-react';
import { DAY_MAP, PHASES } from '@/curriculum/days';
import { getLesson, practiceFor } from '@/curriculum/lessons';
import { LETTERS } from '@/curriculum/sounds';
import { useStore } from '@/lib/store';
import { answerText } from './Teacher';
import type { Q } from '@/engines/activities';
import NotFound from './NotFound';

function Item({ q, n, key_ }: { q: Q; n: number; key_: boolean }) {
  const ans = key_ ? <span className="ml-2 font-extrabold text-good">→ {answerText(q)}</span> : null;
  return (
    <li className="space-y-1 break-inside-avoid py-2">
      <p className="font-bold"><span className="mr-2">{n}.</span>{q.prompt.en} <span lang="bn" className="text-sm text-mute">({q.prompt.bn})</span>{ans}</p>
      {q.big && <p className="text-4xl">{q.big}</p>}{q.passage && <p className="rounded-lg bg-sun-soft/60 p-2 text-sm">{q.passage.map((l) => l.en).join(' ')}</p>}
      {q.display && <p className="text-2xl font-extrabold tracking-widest">{q.display.join('  ')}</p>}
      {q.speak && <p className="text-sm text-mute">🔊 {q.speak.text}</p>}
      {q.fmt === 'choice' && <p className="flex flex-wrap gap-3 text-xl">{q.options!.map((o) => <span key={o.id} className="rounded-xl border-2 border-ink px-3 py-1">{o.label}{o.sub ? <small className="ml-1">{o.sub}</small> : null}</span>)}</p>}
      {q.fmt === 'build' && <><p className="text-xl">{q.tiles!.map((x, i) => <span key={i} className="mr-2 inline-block rounded-lg border-2 border-ink px-2">{x}</span>)}</p><p className="flex gap-2">{q.target!.map((_, i) => <span key={i} className="inline-block h-10 w-12 border-b-4 border-ink" />)}</p></>}
      {q.fmt === 'type' && <p className="h-10 w-48 border-b-4 border-ink" />}
      {q.fmt === 'sort' && <div className="grid grid-cols-2 gap-3"><p className="text-xl">{q.items!.map((i) => <span key={i.id} className="mr-2">{i.label}{i.sub ? ` ${i.sub}` : ''}</span>)}</p><div className="flex gap-3">{q.buckets!.map((b) => <span key={b.id} className="h-16 flex-1 rounded-lg border-2 border-dashed border-ink p-1 text-sm font-bold">{b.label}</span>)}</div></div>}
      {q.fmt === 'pairs' && <p className="grid grid-cols-2 gap-x-10 text-xl">{q.pairs!.map((p) => <span key={p.l}>{p.l}</span>)}{[...q.pairs!].reverse().map((p) => <span key={p.r}>{p.r}</span>)}</p>}
      {q.fmt === 'say' && <p className="text-sm">☐ {q.explain.en}</p>}
    </li>
  );
}

export default function Worksheets() {
  const { day: dp } = useParams(); const { t, bi } = useStore(); const nav = useNavigate();
  const [key, setKey] = useState(false);
  if (!dp) return (
    <div className="space-y-5"><h1 className="text-3xl">{t('Printable worksheets', 'প্রিন্ট করার ওয়ার্কশিট')}</h1>
      <p className="font-semibold text-mute">{t('One worksheet for every day, built from that day\'s lesson. Choose a day, then print. The answer key is a separate toggle.', 'প্রতিদিনের জন্য একটি ওয়ার্কশিট, সেই দিনের পাঠ থেকে তৈরি। দিন বেছে প্রিন্ট করো। উত্তরমালা আলাদা বোতামে।')}</p>
      {PHASES.map((p) => <section key={p.n} className="space-y-2"><h2 className="text-xl">{t('Phase', 'ধাপ')} {p.n}</h2><div className="flex flex-wrap gap-2">{Array.from({ length: p.to - p.from + 1 }, (_, i) => p.from + i).map((d) => <Link key={d} to={`/worksheets/${d}`} className="btn btn-soft min-h-11 min-w-12 px-3" aria-label={`${t('Day', 'দিন')} ${d}`}>{d}</Link>)}</div></section>)}</div>);
  const day = Number(dp); if (!DAY_MAP.has(day)) return <NotFound />;
  const l = getLesson(day); const qs = practiceFor(day, day + 500).filter((q) => q.fmt !== 'say');
  const letters = l.spec.p.l && l.spec.p.l.length <= 8 ? l.spec.p.l.split('') : [];
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center gap-2">
        <Link to="/worksheets" className="btn btn-soft min-h-11">← {t('All days', 'সব দিন')}</Link>
        <label className="text-sm font-bold">{t('Day', 'দিন')} <select value={day} onChange={(e) => nav(`/worksheets/${e.target.value}`)} className="ml-1 rounded-xl border-2 border-line bg-white px-2 py-2">{Array.from({ length: 100 }, (_, i) => i + 1).map((d) => <option key={d}>{d}</option>)}</select></label>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" className="h-5 w-5" checked={key} onChange={(e) => setKey(e.target.checked)} />{t('Show answer key', 'উত্তরমালা দেখাও')}</label>
        <button type="button" className="btn btn-primary min-h-11" onClick={() => window.print()}><Printer className="h-5 w-5" aria-hidden /> {t('Print', 'প্রিন্ট')}</button>
      </div>
      <article className="card space-y-3 print:border-0 print:shadow-none">
        <header className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink pb-2"><div><p className="text-sm font-bold">SkillDev Phonics · {t('Day', 'দিন')} {day}</p><h1 className="text-2xl">{bi(l.title)}</h1></div><p className="text-sm font-bold">{t('Name', 'নাম')}: ____________ &nbsp; {t('Date', 'তারিখ')}: ________</p></header>
        <p className="font-semibold">{bi(l.objective)}</p>
        {letters.length > 0 && <section><h2 className="text-lg">{t('Trace and write', 'আঙুল বুলিয়ে লেখো')}</h2>{letters.map((c) => { const lt = LETTERS.find((x) => x.lower === c)!; return <p key={c} className="flex flex-wrap gap-4 border-b border-line py-1 text-6xl font-extrabold text-line">{[lt.upper, lt.lower, lt.upper, lt.lower, lt.upper, lt.lower].map((x, i) => <span key={i}>{x}</span>)}</p>; })}</section>}
        <ol className="divide-y divide-line">{qs.map((q, i) => <Item key={q.id} q={q} n={i + 1} key_={key} />)}</ol>
        <p className="text-xs font-semibold text-mute">SkillDev Academy · {t('Original practice material.', 'মৌলিক অনুশীলন সামগ্রী।')}</p>
      </article>
    </div>
  );
}
