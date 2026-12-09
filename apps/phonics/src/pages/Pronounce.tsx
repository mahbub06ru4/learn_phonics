import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WORDS, wordsWithAny } from '@/curriculum/words';
import { Speak } from '@/components/audio/Speak';
import { MicPractice } from '@/components/audio/Mic';
import { PHONEME_MAP } from '@/curriculum/sounds';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const SETS: { id: string; en: string; bn: string; tags: string[] }[] = [
  { id: 'cvc', en: 'CVC words', bn: 'CVC word', tags: ['cvc'] }, { id: 'dg', en: 'Digraphs', bn: 'Digraph', tags: ['dg'] }, { id: 'bl', en: 'Blends', bn: 'Blend', tags: ['bl'] },
  { id: 'vt', en: 'Vowel patterns', bn: 'Vowel pattern', tags: ['vt', 'me'] }, { id: 'voc', en: 'Everyday words', bn: 'দৈনন্দিন শব্দ', tags: ['voc'] },
];
const TRICKY = ['θ', 'ð', 'ʃ', 'tʃ', 'ŋ', 'v', 'z', 'æ'];
const PAIRS: [string, string][] = [['ship', 'chip'], ['thin', 'this'], ['sit', 'pen'], ['van', 'fan'], ['zip', 'sit'], ['ring', 'rain']];

export default function Pronounce() {
  const { t, bi } = useStore();
  const [set, setSet] = useState('dg'); const [i, setI] = useState(0); const [said, setSaid] = useState(0);
  const list = wordsWithAny(SETS.find((s) => s.id === set)!.tags).filter((w) => w.tags.includes('voc') || !w.tags.includes('me') || set === 'vt');
  const w = list[i % list.length];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">{t('Pronunciation practice', 'উচ্চারণ অনুশীলন')}</h1>
      <p className="max-w-3xl font-semibold text-mute">{t('Listen first, then say the word aloud. The microphone is optional and only a practice aid: it shows what the browser heard, and it is not a score.', 'আগে শোনো, তারপর শব্দটা জোরে বলো। microphone ঐচ্ছিক এবং শুধু অনুশীলনের সাহায্য: এটা দেখায় browser কী শুনেছে, নম্বর দেয় না।')}</p>
      <div className="flex flex-wrap gap-2">{SETS.map((s) => <button key={s.id} type="button" className={cn('btn min-h-11', set === s.id ? 'btn-primary' : 'btn-soft')} onClick={() => { setSet(s.id); setI(0); }}>{t(s.en, s.bn)}</button>)}</div>
      <section className="card mx-auto max-w-xl space-y-4 text-center" aria-live="polite">
        <p className="text-sm font-bold text-mute">{(i % list.length) + 1} / {list.length}</p>
        {w.emoji && <div className="text-8xl" aria-hidden>{w.emoji}</div>}
        <p className="text-5xl font-extrabold">{w.id}</p>
        <p className="text-xl font-bold text-mute">/{w.ipa}/ · <span lang="bn">{w.bn}</span></p>
        <Speak text={w.id} kind="word" id={`word:${w.id}`} label={w.id} />
        <MicPractice target={w.id} />
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-soft" onClick={() => setSaid((n) => n + 1)}>✔ {t('I said it', 'আমি বলেছি')} ({said})</button>
          <button type="button" className="btn btn-primary" onClick={() => setI((n) => n + 1)}>{t('Next word', 'পরের শব্দ')} →</button>
        </div>
      </section>
      <section className="space-y-3"><h2 className="text-2xl">{t('Sounds that need care', 'যে ধ্বনিগুলো যত্ন করে শিখতে হয়')}</h2>
        <ul className="grid gap-3 md:grid-cols-2">{TRICKY.map((id) => { const p = PHONEME_MAP.get(id)!; return (
          <li key={id} className="card space-y-1 !p-4"><p className="text-3xl font-extrabold text-indigo">/{p.ipa}/ <span className="text-base text-mute">{p.examples.slice(0, 3).join(', ')}</span></p><p className="font-semibold">{bi(p.tip)}</p>{p.mistake && <p className="rounded-xl bg-sun-soft p-2 text-sm font-bold text-sun">⚠ {p.mistake}</p>}</li>); })}</ul></section>
      <section className="space-y-3"><h2 className="text-2xl">{t('Listen to the difference', 'পার্থক্যটা শোনো')}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">{PAIRS.map(([a, b]) => (<li key={a + b} className="card flex flex-wrap items-center justify-between gap-2 !p-4">{[a, b].map((x) => <span key={x} className="flex items-center gap-2"><span className="text-xl font-extrabold">{x}</span><Speak text={x} kind="word" id={`word:${x}`} compact label={x} /></span>)}</li>))}</ul>
        <p className="text-sm font-semibold text-mute">{WORDS.length} {t('words are in the', 'টি শব্দ আছে')} <Link to="/words" className="text-indigo underline">{t('word library', 'শব্দ ভান্ডারে')}</Link>.</p></section>
    </div>
  );
}
