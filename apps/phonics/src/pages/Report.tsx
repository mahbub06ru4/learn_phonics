import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Upload } from 'lucide-react';
import { useStore } from '@/lib/store';
import { allSkills, exportJson, lessonsDone, nextDay, parseImport, revisionSkills, streak, today } from '@/engines/progress';
import { STORIES } from '@/curriculum/stories';
import { ALL_LESSONS } from '@/curriculum/lessons';
import { cn } from '@/lib/utils';

const LABEL = { new: ['Not started', 'শুরু হয়নি'], practising: ['Practising', 'অনুশীলনে'], secure: ['Secure', 'ভালোভাবে জানে'], mastered: ['Mastered', 'আয়ত্ত'] } as const;

export default function Report() {
  const { t, bi, state, confirmSkill, replaceState } = useStore();
  const file = useRef<HTMLInputElement>(null); const [msg, setMsg] = useState('');
  const done = lessonsDone(state); const sk = allSkills(state); const rev = revisionSkills(state); const next = nextDay(state);
  const last30 = Array.from({ length: 30 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (29 - i)); return today(d); });
  const dl = () => { const b = new Blob([exportJson(state)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `skilldev-phonics-progress-${today()}.json`; a.click(); URL.revokeObjectURL(a.href); };
  const imp = async (f: File) => { const r = parseImport(await f.text()); if (r.error) setMsg(r.error); else { replaceState(r.state!); setMsg(t('Progress imported.', 'অগ্রগতি import হয়েছে।')); } };
  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center gap-3"><h1 className="mr-auto text-3xl">{t('Progress report', 'অগ্রগতির রিপোর্ট')}</h1>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}><Printer className="h-5 w-5" aria-hidden /> {t('Print', 'প্রিন্ট')}</button>
        <button type="button" className="btn btn-soft" onClick={dl}><Download className="h-5 w-5" aria-hidden /> {t('Export JSON', 'JSON export')}</button>
        <button type="button" className="btn btn-soft" onClick={() => file.current?.click()}><Upload className="h-5 w-5" aria-hidden /> {t('Import', 'Import')}</button>
        <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void imp(f); e.target.value = ''; }} /></div>
      {msg && <p role="status" className="rounded-2xl bg-sky-soft p-3 font-bold text-sky">{msg}</p>}
      <p className="hidden print:block">SkillDev Phonics — {t('Progress report', 'অগ্রগতির রিপোর্ট')} — {today()}</p>
      <section className="grid gap-3 sm:grid-cols-4">{[[done.length + ' / 100', t('Lessons completed', 'পাঠ শেষ')], [String(streak(state)), t('Day streak', 'দিনের ধারা')], [`${Object.keys(state.stories).length} / ${STORIES.length}`, t('Stories read', 'গল্প পড়া')], [`${state.assessments.length}`, t('Assessments taken', 'মূল্যায়ন')]].map(([n, l]) => <div key={l} className="card !p-4 text-center"><p className="text-3xl font-extrabold text-indigo">{n}</p><p className="text-sm font-bold text-mute">{l}</p></div>)}</section>
      <section className="card space-y-3"><h2 className="text-xl">{t('Skills learned', 'শেখা skill')}</h2>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm font-semibold"><thead><tr className="border-b-2 border-line"><th className="py-2">{t('Skill', 'Skill')}</th><th>{t('Answers', 'উত্তর')}</th><th>{t('Correct', 'সঠিক')}</th><th>{t('Practical tasks', 'হাতে-কলমে')}</th><th>{t('Status', 'অবস্থা')}</th><th className="no-print">{t('Teacher confirmed', 'শিক্ষক নিশ্চিত')}</th></tr></thead>
          <tbody>{sk.map((s) => (<tr key={s.id} className="border-b border-line"><td className="py-2 font-extrabold">{bi(s)}</td><td>{s.n}</td><td>{s.n ? Math.round(s.acc * 100) + '%' : '—'}</td><td>{s.practical}</td><td className={cn('font-extrabold', s.level === 'mastered' ? 'text-good' : s.level === 'secure' ? 'text-sky' : 'text-orange')}>{t(...LABEL[s.level] as [string, string])}{s.teacher ? ' ✓' : ''}</td>
            <td className="no-print"><label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" className="h-5 w-5" checked={s.teacher} onChange={(e) => confirmSkill(s.id, e.target.checked)} /><span className="sr-only">{bi(s)}</span></label></td></tr>))}</tbody></table></div>
        <p className="text-xs font-semibold text-mute">{t('"Mastered" needs 10+ answers at 80%+ and practical tasks (build, spell, sort, match) at 75%+, or a teacher\'s confirmation. Passing multiple-choice alone gives "Secure".', '"আয়ত্ত" হতে ১০+ উত্তরে ৮০%+ এবং হাতে-কলমে কাজে (গড়া, বানান, সাজানো, মেলানো) ৭৫%+ বা শিক্ষকের নিশ্চিতকরণ লাগে। শুধু MCQ পাস করলে "ভালোভাবে জানে" হয়।')}</p></section>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card space-y-2"><h2 className="text-xl">{t('Skills needing revision', 'যে skill-এ আরও অনুশীলন দরকার')}</h2>{rev.length ? <ul className="list-disc pl-5 font-semibold">{rev.map((s) => <li key={s.id}>{bi(s)} — {Math.round(s.acc * 100)}%</li>)}</ul> : <p className="font-semibold text-mute">{t('None right now.', 'এখন কিছু নেই।')}</p>}</section>
        <section className="card space-y-2"><h2 className="text-xl">{t('Suggested next lessons', 'পরের পাঠের পরামর্শ')}</h2><ul className="space-y-1 font-semibold">{[next, next + 1, next + 2].filter((d) => d <= 100).map((d) => { const l = ALL_LESSONS()[d - 1]; return <li key={d}><Link className="text-indigo underline" to={`/lesson/${d}`}>{t('Day', 'দিন')} {d}: {bi(l.title)}</Link></li>; })}</ul></section>
      </div>
      <section className="card space-y-2"><h2 className="text-xl">{t('Practice in the last 30 days', 'গত ৩০ দিনের অনুশীলন')}</h2><div className="flex flex-wrap gap-1" role="img" aria-label={`${last30.filter((d) => state.dates.includes(d)).length} / 30`}>{last30.map((d) => <span key={d} title={d} className={cn('h-5 w-5 rounded', state.dates.includes(d) ? 'bg-good' : 'bg-line')} />)}</div></section>
      <section className="card space-y-2"><h2 className="text-xl">{t('Assessment results', 'মূল্যায়নের ফল')}</h2>{state.assessments.length ? <ul className="font-semibold">{state.assessments.slice().reverse().map((a) => <li key={a.id}>{new Date(a.at).toLocaleDateString()} — {a.kind}{a.phase ? ` ${a.phase}` : ''}: {a.score}/{a.max} ({Math.round((a.score / a.max) * 100)}%)</li>)}</ul> : <p className="font-semibold text-mute">{t('No assessments taken yet.', 'এখনো কোনো মূল্যায়ন হয়নি।')}</p>}</section>
      <p className="text-xs font-semibold text-mute">{t('This report is built from data stored only in this browser. Export it to keep a copy or to move it to another device.', 'এই রিপোর্ট শুধু এই browser-এ জমা তথ্য থেকে তৈরি। কপি রাখতে বা অন্য ডিভাইসে নিতে export করো।')}</p>
    </div>
  );
}
