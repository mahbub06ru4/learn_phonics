import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { Check, Lightbulb, X } from 'lucide-react';
import { check, mulberry32, shuffle, type Opt, type Q } from '@/engines/activities';
import { playAudio } from '@/engines/audio';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Speak } from '@/components/audio/Speak';
import { MicPractice } from '@/components/audio/Mic';

const isEmoji = (s: string) => /\p{Extended_Pictographic}/u.test(s);

export interface Resolved { correct: boolean; attempts: number }

/** One practice question. Calls onResolved once (correct on the first try, or the answer was revealed), then offers Continue. */
export function QuestionView({ q, onResolved, onNext, last }: { q: Q; onResolved: (r: Resolved) => void; onNext: () => void; last?: boolean }) {
  const { prefs, t, bi } = useStore();
  const [attempts, setAttempts] = useState(0);
  const [done, setDone] = useState(false);
  const [good, setGood] = useState(false);
  const [msg, setMsg] = useState<'right' | 'wrong' | null>(null);
  const resolved = useRef(false);

  useEffect(() => {
    if (q.speak && prefs.autoplay) void playAudio({ text: q.speak.text, kind: q.speak.kind, id: q.speak.id, rate: prefs.rate, accent: prefs.accent, exampleWord: q.speak.example });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q.id]);

  const finish = (ok: boolean, n: number) => {
    if (resolved.current) return; resolved.current = true;
    setDone(true); setGood(ok); setMsg(ok ? 'right' : 'wrong'); onResolved({ correct: ok, attempts: n });
  };
  /** Called by each answer format with whether the response was right. Two wrong tries reveal the answer. */
  const submit = (ok: boolean) => {
    if (done) return;
    if (ok) return finish(attempts === 0, attempts);
    const n = attempts + 1; setAttempts(n); setMsg('wrong');
    if (n >= 2) finish(false, n);
  };

  const showHint = attempts >= 1 && !done;
  return (
    <div className="space-y-5">
      <div className="space-y-3 text-center">
        <h2 className="text-xl sm:text-2xl">{bi(q.prompt)}</h2>
        {q.speak && <div><Speak text={q.speak.text} kind={q.speak.kind} id={q.speak.id} example={q.speak.example} label={q.speak.text} /></div>}
        {q.passage && (
          <div className="mx-auto max-w-xl rounded-2xl bg-sun-soft p-4 text-left">
            {q.passage.map((l, i) => <p key={i} className="text-lg font-semibold">{l.en}<span lang="bn" className="ml-2 text-sm text-mute">{l.bn}</span></p>)}
          </div>
        )}
        {q.big && (isEmoji(q.big) && q.big.length <= 8 ? <div className="text-8xl" aria-hidden>{q.big}</div> : <div className="text-3xl font-extrabold text-indigo sm:text-4xl">{q.big}</div>)}
        {q.display && <div className="flex flex-wrap justify-center gap-2" aria-label={q.display.join(' ')}>{q.display.map((d, i) => <span key={i} className={cn('tile', d === '_' && 'border-dashed bg-sun-soft text-sun')}>{d === '_' ? '?' : d}</span>)}</div>}
        {q.blend && <BlendRow parts={q.blend.parts} word={q.blend.word} />}
      </div>

      {q.fmt === 'choice' && <Choice q={q} disabled={done} onPick={(id) => submit(id === q.answer)} reveal={done ? q.answer : undefined} />}
      {q.fmt === 'build' && <Build q={q} disabled={done} onCheck={(v) => submit(check(q, { fmt: 'build', value: v }))} reveal={done && !good} />}
      {q.fmt === 'type' && <TypeIn q={q} disabled={done} onCheck={(v) => submit(check(q, { fmt: 'type', value: v }))} reveal={done && !good} />}
      {q.fmt === 'sort' && <Sort q={q} disabled={done} onCheck={(m) => submit(check(q, { fmt: 'sort', value: m }))} />}
      {q.fmt === 'pairs' && <Pairs q={q} disabled={done} onFinish={(mistakes) => finish(check(q, { fmt: 'pairs', mistakes }), mistakes)} />}
      {q.fmt === 'say' && (
        <div className="space-y-3">
          <MicPractice target={q.speak?.text ?? q.display?.[0] ?? ''} />
          {!done && (
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-primary" onClick={() => finish(true, 0)}><Check className="h-5 w-5" aria-hidden /> {t('I said it aloud', 'আমি জোরে বলেছি')}</button>
            </div>
          )}
          <p className="text-center text-xs font-semibold text-mute">{t('This one is checked by you or your teacher. It does not count towards "mastered" on its own.', 'এটা তুমি বা তোমার শিক্ষক নিজে দেখে নেবে। শুধু এটা দিয়ে "mastered" হয় না।')}</p>
        </div>
      )}

      <div aria-live="polite" className="min-h-8 text-center">
        {msg === 'right' && <p className="pop text-xl font-extrabold text-good">✅ {t('Well done!', 'দারুণ!')}</p>}
        {msg === 'wrong' && !done && <p className="text-lg font-extrabold text-bad"><X className="mr-1 inline h-5 w-5" aria-hidden />{t('Not quite. Try again.', 'ঠিক হয়নি। আবার চেষ্টা করো।')}</p>}
        {msg === 'wrong' && done && <p className="text-lg font-extrabold text-orange">{t('Let us look at the answer together.', 'চলো উত্তরটা একসাথে দেখি।')}</p>}
      </div>
      {showHint && <p className="mx-auto max-w-xl rounded-2xl bg-sun-soft p-3 text-center font-bold text-sun"><Lightbulb className="mr-1 inline h-5 w-5" aria-hidden />{bi(q.hint)}</p>}
      {done && (
        <div className="space-y-3 text-center">
          <p className="mx-auto max-w-xl rounded-2xl bg-sky-soft p-3 font-semibold text-sky" lang={prefs.lang}>{bi(q.explain)}</p>
          <button type="button" className="btn btn-primary" onClick={onNext} autoFocus>{last ? t('See results', 'ফলাফল দেখো') : t('Continue', 'এগিয়ে চলো')}</button>
        </div>
      )}
    </div>
  );
}

export function BlendRow({ parts, word }: { parts: string[]; word: string }) {
  const { t } = useStore();
  const [joined, setJoined] = useState(false);
  return (
    <div className="space-y-3">
      <div className={cn('join-gap flex justify-center', joined ? 'gap-0' : 'gap-4')} aria-label={parts.join(' ')}>
        {parts.map((p, i) => (
          <span key={i} className="tile">{p}</span>
        ))}
      </div>
      {joined && <p className="pop text-3xl font-extrabold text-indigo" aria-live="polite">→ {word}</p>}
      <div className="flex flex-wrap justify-center gap-2">
        <Speak text={word} kind="word" id={`word:${word}`} label={word} />
        <button type="button" className="btn btn-orange" onClick={() => setJoined((j) => !j)}>{joined ? t('Pull apart', 'আলাদা করো') : t('Blend the sounds', 'sound জোড়া লাগাও')}</button>
      </div>
      <p className="text-xs font-semibold text-mute">{t('Say each sound, then push them together. The picture choices are below.', 'প্রতিটি sound বলো, তারপর জুড়ে দাও। নিচে ছবির পছন্দগুলো আছে।')}</p>
    </div>
  );
}

function Choice({ q, onPick, disabled, reveal }: { q: Q; onPick: (id: string) => void; disabled: boolean; reveal?: string }) {
  const [wrong, setWrong] = useState<string[]>([]);
  const pick = (o: Opt) => { if (o.id !== q.answer) setWrong((w) => [...w, o.id]); onPick(o.id); };
  const opts = q.options ?? [];
  const big = opts.some((o) => isEmoji(o.label));
  return (
    <div className={cn('mx-auto grid max-w-2xl gap-3', big ? 'grid-cols-3' : opts.length > 3 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3')} role="group" aria-label="Choices">
      {opts.map((o) => (
        <button key={o.id} type="button" disabled={disabled || wrong.includes(o.id)} onClick={() => pick(o)}
          className={cn('rounded-3xl border-2 border-line bg-white p-3 text-center font-extrabold shadow-card transition active:scale-95 disabled:cursor-not-allowed',
            big ? 'text-6xl' : 'text-2xl', wrong.includes(o.id) && 'border-bad bg-bad-soft opacity-60', reveal === o.id && 'border-good bg-good-soft')}
          aria-label={o.sub ? `${o.label} ${o.sub}` : o.label}>
          <span className="block">{o.label}</span>
          {o.sub && <span className="block text-sm font-semibold text-mute">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function Build({ q, onCheck, disabled, reveal }: { q: Q; onCheck: (v: string[]) => void; disabled: boolean; reveal: boolean }) {
  const { t } = useStore();
  const tiles = q.tiles ?? []; const n = q.target?.length ?? 0;
  const [slots, setSlots] = useState<(number | null)[]>(() => Array(n).fill(null));
  const used = new Set(slots.filter((x): x is number => x !== null));
  const place = (ti: number, at?: number) => setSlots((s) => { if (s.includes(ti)) return s; const a = [...s]; const i = at !== undefined && a[at] === null ? at : a.indexOf(null); if (i >= 0) a[i] = ti; return a; });
  const remove = (si: number) => { if (!disabled) setSlots((s) => s.map((x, i) => (i === si ? null : x))); };
  const full = slots.every((x) => x !== null);
  const onDrop = (e: DragEvent, si: number) => { e.preventDefault(); const ti = Number(e.dataTransfer.getData('text/plain')); if (!Number.isNaN(ti) && !disabled) place(ti, si); };
  const wide = tiles.some((x) => x.length > 3);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-center gap-2" aria-label={t('Your answer', 'তোমার উত্তর')}>
        {slots.map((ti, si) => (
          <button key={si} type="button" disabled={disabled} onClick={() => remove(si)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => onDrop(e, si)}
            className={cn('tile border-dashed', wide && 'text-lg', ti !== null && 'border-solid border-indigo bg-indigo-soft')} aria-label={ti !== null ? `${tiles[ti]} (${t('tap to remove', 'সরাতে ট্যাপ করো')})` : t('empty place', 'খালি জায়গা')}>
            {ti !== null ? tiles[ti] : ''}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2" aria-label={t('Tiles', 'টাইল')}>
        {tiles.map((x, ti) => (
          <button key={ti} type="button" draggable={!disabled && !used.has(ti)} onDragStart={(e) => e.dataTransfer.setData('text/plain', String(ti))} disabled={disabled || used.has(ti)} onClick={() => place(ti)}
            className={cn('tile', wide && 'text-lg', used.has(ti) && 'opacity-30')}>{x}</button>
        ))}
      </div>
      <p className="text-center text-xs font-semibold text-mute">{t('Tap a tile to place it, or drag it into a box. Tap a placed tile to take it back.', 'টাইলে ট্যাপ করে বসাও, অথবা টেনে খোপে রাখো। বসানো টাইলে ট্যাপ করলে ফিরে আসবে।')}</p>
      {reveal && <p className="text-center text-xl font-extrabold text-good">{q.target!.join(q.activity === 'sentence-order' ? ' ' : ' + ')}</p>}
      {!disabled && <div className="flex justify-center gap-3"><button type="button" className="btn btn-soft" onClick={() => setSlots(Array(n).fill(null))}>{t('Clear', 'মুছে দাও')}</button><button type="button" className="btn btn-primary" disabled={!full} onClick={() => onCheck(slots.map((i) => tiles[i as number]))}>{t('Check', 'দেখো')}</button></div>}
    </div>
  );
}

function TypeIn({ q, onCheck, disabled, reveal }: { q: Q; onCheck: (v: string) => void; disabled: boolean; reveal: boolean }) {
  const { t } = useStore();
  const [v, setV] = useState('');
  return (
    <form className="mx-auto flex max-w-sm flex-col items-center gap-3" onSubmit={(e) => { e.preventDefault(); if (v.trim()) onCheck(v); }}>
      <label className="sr-only" htmlFor={`in-${q.id}`}>{t('Type the word', 'শব্দটা লেখো')}</label>
      <input id={`in-${q.id}`} value={v} disabled={disabled} onChange={(e) => setV(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}
        className="w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-center text-3xl font-extrabold tracking-wide focus:border-indigo" />
      {reveal && <p className="text-2xl font-extrabold text-good">{q.answer}</p>}
      {!disabled && <button type="submit" className="btn btn-primary" disabled={!v.trim()}>{t('Check', 'দেখো')}</button>}
    </form>
  );
}

function Sort({ q, onCheck, disabled }: { q: Q; onCheck: (m: Record<string, string>) => void; disabled: boolean }) {
  const { t } = useStore();
  const [map, setMap] = useState<Record<string, string>>({});
  const [sel, setSel] = useState<string | null>(null);
  const items = q.items ?? []; const buckets = q.buckets ?? [];
  const put = (item: string, b: string) => { setMap((m) => ({ ...m, [item]: b })); setSel(null); };
  const pending = items.filter((i) => !map[i.id]);
  const allDone = pending.length === 0;
  return (
    <div className="space-y-4">
      <div className="flex min-h-16 flex-wrap justify-center gap-2" aria-label={t('Items to sort', 'সাজানোর জিনিস')}>
        {pending.map((i) => (
          <button key={i.id} type="button" draggable={!disabled} onDragStart={(e) => e.dataTransfer.setData('text/plain', i.id)} disabled={disabled} onClick={() => setSel(sel === i.id ? null : i.id)}
            className={cn('tile', sel === i.id && 'border-indigo bg-indigo-soft')} aria-pressed={sel === i.id}>
            <span>{i.label}</span>{i.sub && <span className="ml-1 text-sm font-semibold text-mute">{i.sub}</span>}
          </button>
        ))}
      </div>
      <div className={cn('grid gap-3', buckets.length > 2 ? 'sm:grid-cols-3' : 'grid-cols-2')}>
        {buckets.map((b) => (
          <div key={b.id} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (!disabled) put(e.dataTransfer.getData('text/plain'), b.id); }}
            className="rounded-3xl border-2 border-dashed border-indigo/40 bg-indigo-soft/50 p-3">
            <button type="button" disabled={disabled || !sel} onClick={() => sel && put(sel, b.id)} className="btn btn-soft mb-2 w-full text-xl" aria-label={`${t('Put here', 'এখানে রাখো')}: ${b.label}`}>{b.label}</button>
            <div className="flex min-h-12 flex-wrap justify-center gap-2">
              {items.filter((i) => map[i.id] === b.id).map((i) => (
                <button key={i.id} type="button" disabled={disabled} onClick={() => setMap((m) => { const n = { ...m }; delete n[i.id]; return n; })} className="tile min-h-12 text-xl" aria-label={`${i.label} ${i.sub ?? ''} (${t('tap to take back', 'ফেরাতে ট্যাপ করো')})`}>{i.label}{i.sub && <span className="ml-1 text-xs">{i.sub}</span>}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs font-semibold text-mute">{t('Drag an item into a box, or tap the item and then the box.', 'জিনিসটা টেনে খোপে রাখো, অথবা জিনিসটায় ট্যাপ করে তারপর খোপের বোতামে ট্যাপ করো।')}</p>
      {!disabled && <div className="flex justify-center"><button type="button" className="btn btn-primary" disabled={!allDone} onClick={() => onCheck(map)}>{t('Check', 'দেখো')}</button></div>}
    </div>
  );
}

function Pairs({ q, onFinish, disabled }: { q: Q; onFinish: (mistakes: number) => void; disabled: boolean }) {
  const { t } = useStore();
  const pairs = q.pairs ?? [];
  const right = useMemo(() => shuffle(pairs.map((p) => p.r), mulberry32(q.id.length * 31 + pairs.length)), [q.id, pairs]);
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const tapRight = (r: string) => {
    if (!left || disabled) return;
    const ok = pairs.find((p) => p.l === left)?.r === r;
    if (ok) { const m = [...matched, left]; setMatched(m); setLeft(null); if (m.length === pairs.length) onFinish(mistakes); }
    else { setMistakes((x) => x + 1); setFlash(r); setTimeout(() => setFlash(null), 500); }
  };
  return (
    <div className="mx-auto grid max-w-xl grid-cols-2 gap-4">
      <div className="space-y-2">{pairs.map((p) => (
        <button key={p.l} type="button" disabled={disabled || matched.includes(p.l)} onClick={() => setLeft(p.l)} aria-pressed={left === p.l}
          className={cn('tile w-full', left === p.l && 'border-indigo bg-indigo-soft', matched.includes(p.l) && 'border-good bg-good-soft opacity-70')}>{p.l}</button>))}</div>
      <div className="space-y-2">{right.map((r) => {
        const owner = pairs.find((p) => p.r === r)!.l;
        return <button key={r} type="button" disabled={disabled || matched.includes(owner)} onClick={() => tapRight(r)}
          className={cn('tile w-full text-xl', matched.includes(owner) && 'border-good bg-good-soft opacity-70', flash === r && 'border-bad bg-bad-soft')}>{r}</button>;
      })}</div>
      <p className="col-span-2 text-center text-xs font-semibold text-mute">{t('Tap one on the left, then its match on the right.', 'বাঁদিকের একটায় ট্যাপ করো, তারপর ডানদিকে তার জোড়ায়।')}</p>
    </div>
  );
}

