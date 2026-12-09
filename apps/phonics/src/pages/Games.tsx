import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { makeQuestions, mulberry32, shuffle, type ActivityType, type Q } from '@/engines/activities';
import { WORDS, wordsWithAny } from '@/curriculum/words';
import { SIGHT_WORDS } from '@/curriculum/sightwords';
import { SKILLS, type Bi, type Params, type Skill, type Word } from '@/curriculum/types';
import { Runner } from '@/components/lessons/Runner';
import { playAudio } from '@/engines/audio';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';

interface Game { id: string; emoji: string; name: Bi; goal: Bi; skill: Skill; acts?: [ActivityType, number][]; pool?: string[]; p?: Params; memory?: boolean }

const GAMES: Game[] = [
  { id: 'alphabet-adventure', emoji: '🗺️', name: { en: 'Alphabet Adventure', bn: 'Alphabet Adventure' }, goal: { en: 'Find letters, hear letter names and match letters to sounds.', bn: 'অক্ষর খোঁজা, নাম শোনা এবং অক্ষর-ধ্বনি মেলানো।' }, skill: 'alphabet', acts: [['letter-find', 3], ['letter-name', 3], ['match-letter-sound', 2]] },
  { id: 'sound-detective', emoji: '🕵️', name: { en: 'Sound Detective', bn: 'Sound Detective' }, goal: { en: 'Listen for the first and last sounds of words.', bn: 'শব্দের শুরু ও শেষের ধ্বনি শোনা।' }, skill: 'phonemic', acts: [['beginning-sound', 4], ['ending-sound', 4]], pool: ['cvc'] },
  { id: 'vowel-hunter', emoji: '🏹', name: { en: 'Vowel Hunter', bn: 'Vowel Hunter' }, goal: { en: 'Sort vowels from consonants and hear the middle vowel sound.', bn: 'Vowel আর consonant আলাদা করা এবং মাঝের vowel sound শোনা।' }, skill: 'vowels', acts: [['vowel-sorting', 3], ['missing-sound', 5]], pool: ['cvc'] },
  { id: 'cvc-word-builder', emoji: '🧱', name: { en: 'CVC Word Builder', bn: 'CVC Word Builder' }, goal: { en: 'Listen, then build the word from sound tiles.', bn: 'শুনে টাইল দিয়ে শব্দ তৈরি করা।' }, skill: 'cvc', acts: [['build-cvc', 8]], pool: ['cvc'] },
  { id: 'blending-train', emoji: '🚂', name: { en: 'Blending Train', bn: 'Blending Train' }, goal: { en: 'Join sounds together to read a word and pick its picture.', bn: 'ধ্বনি জুড়ে শব্দ পড়া ও ছবি বাছা।' }, skill: 'blending', acts: [['sound-blending', 8]], pool: ['cvc', 'dg'] },
  { id: 'digraph-explorer', emoji: '🔭', name: { en: 'Digraph Explorer', bn: 'Digraph Explorer' }, goal: { en: 'Spot two letters that make one sound: sh, ch, th, wh, ck, ng.', bn: 'দুই অক্ষরে এক ধ্বনি চেনা: sh, ch, th, wh, ck, ng।' }, skill: 'digraphs', acts: [['digraph-recognition', 8]], pool: ['dg'] },
  { id: 'sight-word-memory', emoji: '🃏', name: { en: 'Sight Word Memory', bn: 'Sight Word Memory' }, goal: { en: 'Match sight words with their meanings. Flipping a word plays it.', bn: 'Sight word-কে তার অর্থের সাথে মেলানো। শব্দ উল্টালে সেটা শোনা যায়।' }, skill: 'sight-words', memory: true },
  { id: 'missing-letter-puzzle', emoji: '🧩', name: { en: 'Missing Letter Puzzle', bn: 'Missing Letter Puzzle' }, goal: { en: 'Find the letter that is missing from a word.', bn: 'শব্দ থেকে বাদ পড়া অক্ষর খোঁজা।' }, skill: 'spelling', acts: [['missing-letter', 8]], pool: ['cvc', 'dg', 'bl'] },
  { id: 'word-family-garden', emoji: '🌻', name: { en: 'Word Family Garden', bn: 'Word Family Garden' }, goal: { en: 'Grow word families and find rhymes.', bn: 'Word family সাজানো ও ছড়ার শব্দ খোঁজা।' }, skill: 'cvc', acts: [['word-family', 4], ['rhyming', 4]], pool: ['cvc'] },
  { id: 'sentence-builder', emoji: '🏗️', name: { en: 'Sentence Builder', bn: 'Sentence Builder' }, goal: { en: 'Put words in order to build a sentence.', bn: 'শব্দ সাজিয়ে বাক্য তৈরি করা।' }, skill: 'sentences', acts: [['sentence-order', 6]] },
  { id: 'story-adventure', emoji: '📖', name: { en: 'Story Adventure', bn: 'Story Adventure' }, goal: { en: 'Read short passages and answer questions about them.', bn: 'ছোট অনুচ্ছেদ পড়ে প্রশ্নের উত্তর দেওয়া।' }, skill: 'comprehension', acts: [['comprehension', 6]] },
  { id: 'listening-challenge', emoji: '🎧', name: { en: 'Listening Challenge', bn: 'Listening Challenge' }, goal: { en: 'Listen carefully and pick the word you heard.', bn: 'মন দিয়ে শুনে যে শব্দটা শুনলে সেটা বাছা।' }, skill: 'phonemic', acts: [['listen-identify', 8]], pool: ['cvc', 'dg', 'bl'] },
];

function Memory() {
  const { t, answer } = useStore();
  const [round, setRound] = useState(0);
  const deck = useMemo(() => {
    const ws = shuffle(SIGHT_WORDS.filter((w) => w.set !== 'tricky'), mulberry32(round * 17 + 3)).slice(0, 6);
    return shuffle(ws.flatMap((w) => [{ id: `${w.id}-w`, key: w.id, face: w.id, kind: 'word' as const }, { id: `${w.id}-m`, key: w.id, face: w.bn, kind: 'meaning' as const }]), mulberry32(round * 31 + 5));
  }, [round]);
  const [open, setOpen] = useState<string[]>([]); const [done, setDone] = useState<string[]>([]); const [moves, setMoves] = useState(0);
  const note = (ok: boolean) => answer({ id: 'memory', activity: 'sight-word', skill: 'sight-words', fmt: 'pairs', production: true } as unknown as Q, ok);
  const flip = (id: string) => {
    if (open.includes(id) || done.includes(id) || open.length === 2) return;
    const c = deck.find((x) => x.id === id)!;
    if (c.kind === 'word') void playAudio({ text: c.face, kind: 'word', id: `word:${c.face.toLowerCase()}`, rate: 0.9 });
    const o = [...open, id]; setOpen(o);
    if (o.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = o.map((x) => deck.find((d) => d.id === x)!);
      if (a.key === b.key) { note(true); setTimeout(() => { setDone((d) => [...d, ...o]); setOpen([]); }, 500); }
      else { note(false); setTimeout(() => setOpen([]), 1000); }
    }
  };
  const won = done.length === deck.length;
  return (
    <div className="space-y-4">
      <p className="text-center font-bold">{t('Moves', 'চাল')}: {moves}</p>
      <div className="mx-auto grid max-w-xl grid-cols-3 gap-2 sm:grid-cols-4">
        {deck.map((c) => { const up = open.includes(c.id) || done.includes(c.id); return (
          <button key={c.id} type="button" onClick={() => flip(c.id)} aria-label={up ? c.face : t('Hidden card', 'লুকানো কার্ড')}
            className={cn('grid min-h-20 place-items-center rounded-2xl border-2 p-1 text-center font-extrabold transition', up ? (done.includes(c.id) ? 'border-good bg-good-soft' : 'border-indigo bg-indigo-soft') : 'border-line bg-indigo text-3xl text-white', c.kind === 'meaning' && up && 'text-sm')} lang={c.kind === 'meaning' ? 'bn' : 'en'}>{up ? c.face : '?'}</button>); })}
      </div>
      {won && <div className="card text-center"><p className="pop text-2xl font-extrabold text-good">🎉 {t(`You matched them all in ${moves} moves!`, `${moves} চালে সবগুলো মিলিয়েছ!`)}</p><button type="button" className="btn btn-orange mt-3" onClick={() => { setRound((r) => r + 1); setOpen([]); setDone([]); setMoves(0); }}>{t('Play again', 'আবার খেলো')}</button></div>}
    </div>
  );
}

export default function Games() {
  const { id } = useParams(); const { t, bi } = useStore();
  const [seed, setSeed] = useState(1);
  const g = GAMES.find((x) => x.id === id);
  const qs = useMemo(() => {
    if (!g?.acts) return [];
    const pool: Word[] = g.pool ? wordsWithAny(g.pool) : WORDS;
    const rng = mulberry32(seed * 101 + (id?.length ?? 1));
    return g.acts.flatMap(([a, n]) => makeQuestions(a, { pool, rng, p: g.p ?? (g.id === 'digraph-explorer' ? {} : {}), day: 100 }, n));
  }, [g, seed, id]);
  if (id && !g) return <NotFound />;
  if (g) return (
    <div className="space-y-5">
      <Link to="/games" className="btn btn-soft min-h-11">← {t('All games', 'সব গেম')}</Link>
      <div className="flex items-center gap-3"><span className="text-5xl" aria-hidden>{g.emoji}</span><div><h1 className="text-3xl">{bi(g.name)}</h1><p className="font-semibold text-mute"><b>{t('You practise', 'যা অনুশীলন হয়')}:</b> {bi(g.goal)} ({bi(SKILLS.find((s) => s.id === g.skill)!)})</p></div></div>
      {g.memory ? <Memory /> : <Runner key={seed} qs={qs} actions={() => <button type="button" className="btn btn-orange" onClick={() => setSeed((s) => s + 1)}>{t('Play again', 'আবার খেলো')}</button>} />}
    </div>
  );
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('Game center', 'গেম সেন্টার')}</h1>
      <p className="font-semibold text-mute">{t('Every game practises a real reading skill. There are no timers and no leaderboards.', 'প্রতিটি গেম একটি আসল পড়ার skill অনুশীলন করায়। কোনো টাইমার বা লিডারবোর্ড নেই।')}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{GAMES.map((x) => (
        <li key={x.id}><Link to={`/games/${x.id}`} className="card block h-full space-y-2 transition hover:-translate-y-1"><span className="text-5xl" aria-hidden>{x.emoji}</span><h2 className="text-xl">{bi(x.name)}</h2><p className="font-semibold text-mute">{bi(x.goal)}</p><span className="chip">{bi(SKILLS.find((s) => s.id === x.skill)!)}</span></Link></li>))}</ul>
    </div>
  );
}
