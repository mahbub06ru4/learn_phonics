import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Card } from '@/curriculum/lessons';
import type { DaySpec } from '@/curriculum/days';
import { LETTERS, PHONEME_MAP, splitIpa } from '@/curriculum/sounds';
import { WORD_MAP, graphemesOf } from '@/curriculum/words';
import { SIGHT_WORDS } from '@/curriculum/sightwords';
import { STORY_MAP } from '@/curriculum/stories';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Speak, WordChip } from '@/components/audio/Speak';
import { BlendRow } from './QuestionView';
import { SentenceReader } from './SentenceReader';

export function StoryBody({ id }: { id: string }) {
  const { bi, readStory, t } = useStore();
  const s = STORY_MAP.get(id); if (!s) return null;
  return (
    <div className="space-y-3">
      <h3 className="text-xl">{bi(s.title)}</h3>
      {s.lines.map((l, i) => <SentenceReader key={i} en={l.en} bn={l.bn} />)}
      <div className="flex flex-wrap items-center gap-2">
        <Speak text={s.lines.map((l) => l.en).join(' ')} kind="story" id={`story:${s.id}`} label={s.title.en} />
        <button type="button" className="btn btn-soft" onClick={() => readStory(s.id)}>{t('I read this story', 'আমি গল্পটা পড়েছি')}</button>
      </div>
    </div>
  );
}

function Highlighted({ id, hl }: { id: string; hl?: string[] }) {
  const w = WORD_MAP.get(id); if (!w) return null;
  const gs = graphemesOf(w); const ph = splitIpa(w.ipa) ?? [];
  return (
    <div className="flex flex-wrap items-center gap-1" aria-label={gs.join(' ')}>
      {gs.map((g, i) => <span key={i} className={cn('rounded-lg px-2 py-0.5 text-xl font-extrabold', hl?.includes(g) ? 'bg-orange-soft text-orange ring-2 ring-orange' : 'bg-white ring-1 ring-line')}>{g}</span>)}
      <span className="ml-2 text-sm font-semibold text-mute">{ph.map((p) => `/${p}/`).join(' ')}</span>
    </div>
  );
}

export function CardView({ c, spec }: { c: Card; spec: DaySpec }) {
  const { t, bi } = useStore();
  switch (c.kind) {
    case 'text': return (
      <div className="space-y-3"><h3 className="text-2xl">{bi(c.title)}</h3><p className="text-lg font-semibold leading-relaxed">{bi(c.body)}</p><p className="text-sm font-semibold text-mute" lang={t('bn', 'en') as string}>{t(c.body.bn, c.body.en)}</p></div>);
    case 'letters': return (
      <div className="grid gap-3 sm:grid-cols-2">{c.letters.map((ch) => { const l = LETTERS.find((x) => x.lower === ch)!; const kw = l.keyword.map((k) => WORD_MAP.get(k)).find((w) => w?.emoji);
        return (
          <div key={ch} className="card space-y-2 !p-4">
            <div className="flex items-center gap-4"><span className="text-6xl font-extrabold text-indigo">{l.upper}{l.lower}</span>{kw && <span className="text-5xl" aria-hidden>{kw.emoji}</span>}</div>
            <p className="text-sm font-semibold"><b>{t('Name', 'নাম')}:</b> "{l.name}" /{l.nameIpa}/ · <b>{t('Sound', 'ধ্বনি')}:</b> /{l.sound}/</p>
            <div className="flex flex-wrap gap-2"><Speak text={l.name} kind="letter-name" id={`letter:${ch}`} label={`${l.upper} ${t('name', 'নাম')}`} /></div>
            <div className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold">{t('Sound as in', 'ধ্বনি')}</span><Speak text={l.keyword[0]} kind="phoneme" id={`phoneme:${l.sound}`} example={l.keyword[0]} label={`/${l.sound}/`} /></div>
          </div>); })}</div>);
    case 'sounds': return (
      <div className="grid gap-3 sm:grid-cols-2">{c.ids.map((id) => { const p = PHONEME_MAP.get(id)!; return (
        <div key={id} className="card space-y-2 !p-4">
          <p className="text-5xl font-extrabold text-indigo">/{p.ipa}/</p>
          <p className="text-sm font-semibold text-mute">{p.graphemes.join(', ')} · {p.kind.replace('-', ' ')}</p>
          <p className="font-semibold">{bi(p.tip)}</p>
          {p.mistake && <p className="rounded-xl bg-sun-soft p-2 text-sm font-bold text-sun">⚠ {p.mistake}</p>}
          <Speak text={p.examples[0]} kind="phoneme" id={`phoneme:${p.ipa}`} example={p.examples[0]} label={`/${p.ipa}/`} />
          <p className="text-sm font-semibold text-mute">{t('Examples', 'উদাহরণ')}: {p.examples.join(', ')}</p>
        </div>); })}</div>);
    case 'words': return (
      <div className="space-y-3"><h3 className="text-xl">{bi(c.title)}</h3>
        <div className="grid gap-3 sm:grid-cols-2">{c.ids.map((id) => { const w = WORD_MAP.get(id); return w ? (
          <div key={id} className="space-y-1"><WordChip id={w.id} ipa={w.ipa} bn={w.bn} emoji={w.emoji} /><Highlighted id={id} hl={c.highlight} /></div>) : null; })}</div></div>);
    case 'sight': { const sets = spec.p.sw ?? []; const ws = SIGHT_WORDS.filter((s) => sets.includes(s.set)).slice(0, 12);
      return (<div className="grid gap-3 sm:grid-cols-2">{ws.map((s) => (
        <div key={s.id + s.set} className="card space-y-1 !p-4"><div className="flex items-center justify-between gap-2"><p className="text-3xl font-extrabold">{s.id}</p><Speak text={s.id} kind="word" id={`word:${s.id.toLowerCase()}`} compact label={s.id} /></div>
          <p className="text-sm font-semibold text-mute">/{s.ipa}/ · <span lang="bn">{s.bn}</span></p>
          {s.tricky && <p className="rounded-xl bg-sun-soft p-2 text-sm font-bold text-sun">⚠ {s.tricky}</p>}
          <p className="text-base font-semibold">{s.example}<span lang="bn" className="block text-sm text-mute">{s.exampleBn}</span></p></div>))}</div>); }
    case 'sentences': return (<div className="space-y-3"><h3 className="text-xl">{bi(c.title)}</h3>{c.items.map(([e, b], i) => <SentenceReader key={i} en={e} bn={b} big />)}</div>);
    case 'story': return <StoryBody id={c.id} />;
    case 'blend': { const w = WORD_MAP.get(c.word); if (!w) return null; return (
      <div className="space-y-3 text-center"><h3 className="text-xl">{t('Blend the sounds', 'sound জোড়া লাগাও')}</h3>
        <BlendRow parts={graphemesOf(w)} word={w.id} />
        <div className="text-7xl" aria-hidden>{w.emoji}</div><p className="text-lg font-bold"><span className="text-2xl font-extrabold">{w.id}</span> /{w.ipa}/ — <span lang="bn">{w.bn}</span></p></div>); }
    case 'morph': return (<ul className="space-y-2">{c.items.map(([b, d, bn]) => (<li key={d} className="card flex items-center justify-between gap-3 !p-3"><span className="text-xl font-extrabold">{b} → <span className="text-indigo">{d}</span> <span lang="bn" className="text-sm font-semibold text-mute">({bn})</span></span><Speak text={d} kind="word" id={`word:${d}`} compact label={d} /></li>))}</ul>);
    case 'compare': return (
      <div className="space-y-3"><h3 className="text-xl">{bi(c.title)}</h3>
        <div className="grid gap-4 sm:grid-cols-2">{[c.a, c.b].map((g, k) => (
          <div key={k} className={cn('rounded-3xl border-2 p-3', k === 0 ? 'border-orange bg-orange-soft/40' : 'border-line')}><p className="mb-2 font-extrabold">{g.label}</p>
            <div className="space-y-2">{g.ids.map((id) => { const w = WORD_MAP.get(id); return w ? <div key={id} className="space-y-1"><WordChip id={w.id} ipa={w.ipa} bn={w.bn} emoji={w.emoji} />{k === 0 && <Highlighted id={id} hl={spec.p.g} />}</div> : null; })}</div></div>))}</div></div>);
  }
}

/** Steps through the teaching cards of a lesson. */
export function CardStepper({ cards, spec, onDone }: { cards: Card[]; spec: DaySpec; onDone: () => void }) {
  const { t } = useStore();
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [spec.d]);
  const c = cards[i];
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="card" key={i}><CardView c={c} spec={spec} /></div>
      <div className="flex items-center justify-between gap-3">
        <button type="button" className="btn btn-soft" disabled={i === 0} onClick={() => setI(i - 1)}><ChevronLeft className="h-5 w-5" aria-hidden /> {t('Back', 'পেছনে')}</button>
        <span className="text-sm font-extrabold text-mute">{i + 1}/{cards.length}</span>
        {i + 1 < cards.length ? <button type="button" className="btn btn-primary" onClick={() => setI(i + 1)}>{t('Next', 'এগিয়ে')} <ChevronRight className="h-5 w-5" aria-hidden /></button>
          : <button type="button" className="btn btn-orange" onClick={onDone}>{t('Start practice', 'অনুশীলন শুরু')} <ChevronRight className="h-5 w-5" aria-hidden /></button>}
      </div>
    </div>
  );
}
