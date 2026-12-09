import type { Bi, Params, Skill, Word } from '@/curriculum/types';
import { LETTERS, PHONEME_MAP, splitIpa } from '@/curriculum/sounds';
import { WORDS, WORD_MAP, graphemesOf, pictureWords } from '@/curriculum/words';
import { SIGHT_WORDS } from '@/curriculum/sightwords';
import { STORIES } from '@/curriculum/stories';
import { SENTENCES } from '@/curriculum/sentences';
import type { AudioKind } from './audio';

export type Fmt = 'choice' | 'pairs' | 'sort' | 'build' | 'type' | 'say';

export type ActivityType =
  | 'syllable-count'
  | 'listen-identify' | 'match-letter-sound' | 'match-word-picture' | 'beginning-sound' | 'ending-sound' | 'vowel-sorting'
  | 'phoneme-segmentation' | 'sound-blending' | 'build-cvc' | 'missing-letter' | 'missing-sound' | 'drag-drop' | 'word-family'
  | 'digraph-recognition' | 'rhyming' | 'sight-word' | 'listen-spell' | 'sentence-order' | 'read-match' | 'comprehension'
  | 'speak-repeat' | 'letter-find' | 'letter-name' | 'match-case' | 'word-parts' | 'silent-letter';

export interface Opt { id: string; label: string; sub?: string }
export interface Speak { text: string; kind: AudioKind; id?: string; example?: string }

export interface Q {
  id: string;
  activity: ActivityType;
  skill: Skill;
  fmt: Fmt;
  prompt: Bi;
  speak?: Speak;
  big?: string;                 // a large picture (emoji) or text
  display?: string[];           // tiles shown in a row (e.g. the sounds of a word, with a blank)
  blend?: { parts: string[]; word: string };
  passage?: { en: string; bn: string }[];
  options?: Opt[];
  answer: string;               // choice: option id; type: the text
  tiles?: string[];             // build: tiles to use
  target?: string[];            // build: correct order
  pairs?: { l: string; r: string }[];
  items?: Opt[];                // sort
  buckets?: Opt[];
  map?: Record<string, string>; // sort: item id -> bucket id
  hint: Bi;
  explain: Bi;
  production: boolean;          // the learner produced the answer (build / type / order), not just recognised it
}

export interface Ctx { pool: Word[]; rng: () => number; skill?: Skill; p: Params; day?: number }

// ---------- small helpers
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function shuffle<T>(xs: T[], rng: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const take = <T,>(xs: T[], n: number, rng: () => number) => shuffle(xs, rng).slice(0, n);
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

const vowelKind = (t: string) => { if (t === 'i') return true; const k = PHONEME_MAP.get(t)?.kind; return !!k && k !== 'consonant'; };
const phonemesOf = (w: Word): string[] => splitIpa(w.ipa) ?? [];
/** Rhyme part in IPA: from the last vowel sound to the end. */
export const ipaRime = (w: Word): string => {
  const ph = phonemesOf(w); let i = ph.length - 1;
  while (i >= 0 && !vowelKind(ph[i])) i--;
  return i < 0 ? '' : ph.slice(i).join('');
};
/** Spelling rime: from the first grapheme that holds a vowel letter. */
export const rimeOf = (w: Word): string => {
  const gs = graphemesOf(w); const i = gs.findIndex((g) => /[aeiou]/.test(g));
  return i < 0 ? w.id : gs.slice(i).join('');
};
const isMagic = (w: Word) => w.tags.includes('me');

const B = (en: string, bn: string): Bi => ({ en, bn });
const wordOpt = (w: Word): Opt => ({ id: w.id, label: w.id });
const picOpt = (w: Word): Opt => ({ id: w.id, label: w.emoji, sub: w.id });
const wSpeak = (w: Word): Speak => ({ text: w.id, kind: 'word', id: `word:${w.id}` });

let counter = 0;
const qid = (a: string, k: string) => `${a}:${k}:${counter++}`;

const base = (a: ActivityType, key: string, skill: Skill, fmt: Fmt, production = false) =>
  ({ id: qid(a, key), activity: a, skill, fmt, production });

function wordsFor(c: Ctx, n: number, f: (w: Word) => boolean = () => true): Word[] {
  const ok = c.pool.filter(f);
  const src = ok.length ? ok : WORDS.filter(f);
  const out: Word[] = [];
  const bag = shuffle(src, c.rng);
  for (let i = 0; i < n && bag.length; i++) out.push(bag[i % bag.length]);
  return out;
}
const otherWords = (c: Ctx, not: Word[], n: number, f: (w: Word) => boolean = () => true): Word[] => {
  const ids = new Set(not.map((w) => w.id));
  let src = c.pool.filter((w) => !ids.has(w.id) && f(w));
  if (src.length < n) src = WORDS.filter((w) => !ids.has(w.id) && f(w));
  return take(src, n, c.rng);
};

// ---------- generators
type Gen = (c: Ctx, n: number) => Q[];

const listenIdentify: Gen = (c, n) => wordsFor(c, n).map((w) => {
  const opts = shuffle([w, ...otherWords(c, [w], 2)], c.rng);
  return { ...base('listen-identify', w.id, c.skill ?? 'phonemic', 'choice'),
    prompt: B('Listen. Which word did you hear?', 'শোনো। কোন শব্দটা শুনলে?'), speak: wSpeak(w), options: opts.map(wordOpt), answer: w.id,
    hint: B('Press Listen again and say the word slowly.', 'আবার Listen চাপো আর শব্দটা ধীরে ধীরে বলো।'),
    explain: B(`The word was "${w.id}" /${w.ipa}/.`, `শব্দটা ছিল "${w.id}" /${w.ipa}/।`) };
});

const matchWordPicture: Gen = (c, n) => wordsFor(c, n, (w) => !!w.emoji).map((w) => {
  const opts = shuffle([w, ...otherWords(c, [w], 2, (x) => !!x.emoji)], c.rng);
  return { ...base('match-word-picture', w.id, c.skill ?? 'cvc', 'choice'),
    prompt: B('Which word matches the picture?', 'কোন শব্দটা ছবির সাথে মেলে?'), big: w.emoji, options: opts.map(wordOpt), answer: w.id,
    hint: B('Say each word slowly, sound by sound.', 'প্রতিটি শব্দ sound ধরে ধরে ধীরে বলো।'),
    explain: B(`The picture shows "${w.id}" — ${w.bn}.`, `ছবিটা "${w.id}" — ${w.bn}।`), speak: wSpeak(w) };
});

const firstG = (w: Word) => graphemesOf(w)[0];
const lastG = (w: Word) => { const g = graphemesOf(w); return g[g.length - 1]; };
const firstP = (w: Word) => phonemesOf(w)[0];
const lastP = (w: Word) => phonemesOf(w).slice(-1)[0];

function soundPosition(kind: 'beginning' | 'ending'): Gen {
  const begin = kind === 'beginning';
  const g = begin ? firstG : lastG; const p = begin ? firstP : lastP;
  return (c, n) => wordsFor(c, n, (w) => !isMagic(w) && !w.tags.includes('voc') ).map((w) => {
    const pool = (c.pool.length > 8 ? c.pool : WORDS).filter((x) => !isMagic(x) && !x.tags.includes('voc') && p(x) !== p(w) && g(x) !== g(w));
    const ds = take(uniq(pool.map(g)).filter((x) => x !== g(w)), 2, c.rng);
    // keep distractors with different sounds from each other and from the answer
    const opts = shuffle([g(w), ...ds], c.rng).map((x) => ({ id: x, label: x }));
    const act: ActivityType = begin ? 'beginning-sound' : 'ending-sound';
    return { ...base(act, w.id, begin ? 'letter-sounds' : 'phonemic', 'choice'),
      prompt: begin ? B('Listen. What is the first sound?', 'শোনো। শব্দের প্রথম sound কোনটা?') : B('Listen. What is the last sound?', 'শোনো। শব্দের শেষ sound কোনটা?'),
      speak: wSpeak(w), big: w.emoji || undefined, options: opts, answer: g(w),
      hint: B(`Say "${w.id}" slowly and listen to the ${begin ? 'start' : 'end'}.`, `"${w.id}" ধীরে বলো আর ${begin ? 'শুরুর' : 'শেষের'} sound-টা শোনো।`),
      explain: B(`"${w.id}" ${begin ? 'starts' : 'ends'} with /${p(w)}/, written "${g(w)}".`, `"${w.id}" শব্দটা ${begin ? 'শুরু' : 'শেষ'} হয় /${p(w)}/ দিয়ে, লেখা হয় "${g(w)}"।`) };
  });
}

const vowelSorting: Gen = (c, n) => {
  const letters = c.p.l && c.p.l.length >= 4 ? c.p.l.split('') : LETTERS.map((l) => l.lower);
  return Array.from({ length: n }, () => {
    const vs = take(letters.filter((x) => 'aeiou'.includes(x)), 3, c.rng);
    const cs = take(letters.filter((x) => !'aeiou'.includes(x)), 3, c.rng);
    const items = shuffle([...vs, ...cs], c.rng);
    return { ...base('vowel-sorting', items.join(''), 'vowels', 'sort'),
      prompt: B('Sort the letters: vowels and consonants.', 'অক্ষরগুলো আলাদা করো: Vowel আর Consonant।'),
      items: items.map((x) => ({ id: x, label: x })), buckets: [{ id: 'v', label: 'Vowel (a e i o u)' }, { id: 'c', label: 'Consonant' }],
      map: Object.fromEntries(items.map((x) => [x, 'aeiou'.includes(x) ? 'v' : 'c'])), answer: '',
      hint: B('The vowels are a, e, i, o, u. All the other letters are consonants.', 'Vowel হলো a, e, i, o, u। বাকি সব অক্ষর Consonant।'),
      explain: B('Vowels: a e i o u. Every other letter is a consonant.', 'Vowel: a e i o u। বাকি সব অক্ষর Consonant।') };
  });
};

const phonemeSegmentation: Gen = (c, n) => wordsFor(c, n, (w) => !isMagic(w) && graphemesOf(w).length >= 2).map((w, i) => {
  const gs = graphemesOf(w); const ph = phonemesOf(w);
  if (i % 2 === 0) {
    const extra = take('abcdefghijklmnoprstuw'.split('').filter((x) => !w.id.includes(x)), 1, c.rng);
    return { ...base('phoneme-segmentation', w.id, 'segmenting', 'build', true),
      prompt: B('Listen. Put the sounds in order.', 'শোনো। sound-গুলো ঠিক ক্রমে সাজাও।'), speak: wSpeak(w), big: w.emoji || undefined,
      tiles: shuffle([...gs, ...extra], c.rng), target: gs, answer: gs.join(' '),
      hint: B(`Say "${w.id}" slowly. Which sound comes first?`, `"${w.id}" ধীরে বলো। প্রথম sound কোনটা?`),
      explain: B(`"${w.id}" has ${gs.length} sound-parts: ${gs.join(' – ')}.`, `"${w.id}" শব্দে ${gs.length}টি অংশ: ${gs.join(' – ')}।`) };
  }
  const total = ph.length;
  const opts = uniq([total, Math.max(1, total - 1), total + 1]).sort();
  return { ...base('phoneme-segmentation', w.id, 'segmenting', 'choice'),
    prompt: B(`How many sounds are in "${w.id}"?`, `"${w.id}" শব্দে কয়টি sound?`), speak: wSpeak(w),
    options: opts.map((x) => ({ id: String(x), label: String(x) })), answer: String(total),
    hint: B('Tap one finger for each sound as you say the word slowly.', 'শব্দটা ধীরে বলতে বলতে প্রতিটি sound-এর জন্য একটা করে আঙুল গোনো।'),
    explain: B(`"${w.id}" is /${ph.join('/ /')}/ — ${total} sounds.`, `"${w.id}" হলো /${ph.join('/ /')}/ — ${total}টি sound।`) };
});

const soundBlending: Gen = (c, n) => wordsFor(c, n, (w) => !!w.emoji && !isMagic(w) && graphemesOf(w).length >= 2 && graphemesOf(w).length <= 4).map((w) => {
  const opts = shuffle([w, ...otherWords(c, [w], 2, (x) => !!x.emoji)], c.rng);
  return { ...base('sound-blending', w.id, 'blending', 'choice'),
    prompt: B('Blend the sounds. Which picture is the word?', 'Sound-গুলো জোড়া লাগাও। কোন ছবিটা শব্দটা?'),
    blend: { parts: graphemesOf(w), word: w.id }, options: opts.map(picOpt), answer: w.id,
    hint: B('Say the sounds faster and faster until they join.', 'Sound-গুলো ক্রমশ দ্রুত বলো যতক্ষণ না জুড়ে যায়।'),
    explain: B(`${graphemesOf(w).join(' + ')} → ${w.id} (${w.bn})`, `${graphemesOf(w).join(' + ')} → ${w.id} (${w.bn})`), speak: wSpeak(w) };
});

const distractLetters = (w: Word, c: Ctx, n: number) =>
  take('abcdefghijklmnoprstuw'.split('').filter((x) => !w.id.includes(x)), n, c.rng);

const buildCvc: Gen = (c, n) => wordsFor(c, n, (w) => !isMagic(w) || true).map((w) => {
  const gs = graphemesOf(w);
  return { ...base('build-cvc', w.id, c.skill ?? 'cvc', 'build', true),
    prompt: B('Listen and build the word.', 'শুনে শব্দটা তৈরি করো।'), speak: wSpeak(w), big: w.emoji || undefined,
    tiles: shuffle([...gs, ...distractLetters(w, c, 1)], c.rng), target: gs, answer: gs.join(' '),
    hint: B(`The word starts with "${gs[0]}".`, `শব্দটা "${gs[0]}" দিয়ে শুরু হয়।`),
    explain: B(`"${w.id}" is built with ${gs.join(' + ')}.`, `"${w.id}" তৈরি হয় ${gs.join(' + ')} দিয়ে।`) };
});

const missingLetter: Gen = (c, n) => wordsFor(c, n).map((w) => {
  const gs = graphemesOf(w); const i = Math.floor(c.rng() * gs.length); const ans = gs[i];
  const vowelish = /[aeiou]/.test(ans);
  const pool = uniq(c.pool.flatMap(graphemesOf).filter((x) => x !== ans && /[aeiou]/.test(x) === vowelish));
  const ds = take(pool.length >= 2 ? pool : 'aeioustpnmd'.split('').filter((x) => x !== ans), 2, c.rng);
  return { ...base('missing-letter', w.id, 'spelling', 'choice'),
    prompt: B('Which letter is missing?', 'কোন অক্ষরটা বাদ পড়েছে?'), speak: wSpeak(w), big: w.emoji || undefined,
    display: gs.map((x, k) => (k === i ? '_' : x)), options: shuffle([ans, ...ds], c.rng).map((x) => ({ id: x, label: x })), answer: ans,
    hint: B('Say the word and listen for the missing sound.', 'শব্দটা বলো আর যে sound নেই সেটা শোনো।'),
    explain: B(`The missing part is "${ans}": ${gs.join(' ')}.`, `বাদ পড়া অংশ "${ans}": ${gs.join(' ')}।`) };
});

const SHORTS = ['æ', 'e', 'ɪ', 'ɒ', 'ʌ'];
const missingSound: Gen = (c, n) => wordsFor(c, n, (w) => !isMagic(w) && phonemesOf(w).length === 3 && vowelKind(phonemesOf(w)[1])).map((w) => {
  const mid = phonemesOf(w)[1];
  const pool = SHORTS.includes(mid) ? SHORTS : ['iː', 'ɑː', 'ɔː', 'uː', 'ɜː', 'æ', 'ɪ'];
  const ds = take(pool.filter((x) => x !== mid), 2, c.rng);
  const o = (p: string): Opt => ({ id: p, label: `/${p}/`, sub: PHONEME_MAP.get(p)?.examples[0] });
  return { ...base('missing-sound', w.id, 'phonemic', 'choice'),
    prompt: B(`Listen. Which sound is in the middle of "${w.id}"?`, `শোনো। "${w.id}" শব্দের মাঝের sound কোনটা?`), speak: wSpeak(w), big: w.emoji || undefined,
    display: [firstG(w), '_', lastG(w)], options: shuffle([mid, ...ds], c.rng).map(o), answer: mid,
    hint: B('Say the word slowly: first sound, middle sound, last sound.', 'ধীরে বলো: প্রথম sound, মাঝের sound, শেষ sound।'),
    explain: B(`The middle sound of "${w.id}" is /${mid}/.`, `"${w.id}" শব্দের মাঝের sound /${mid}/।`) };
});

const dragDrop: Gen = (c, n) => Array.from({ length: n }, () => {
  const pics = c.pool.filter((w) => w.emoji && !isMagic(w) && !w.tags.includes('voc'));
  const okPool = pics.length >= 6 && uniq(pics.map(firstP)).length >= 3;
  const src = okPool ? pics : pictureWords(WORDS).filter((w) => !isMagic(w) && !w.tags.includes('voc'));
  const firsts = shuffle(uniq(src.map(firstP)), c.rng).slice(0, 2);
  const chosen = firsts.flatMap((p) => take(src.filter((w) => firstP(w) === p && firstG(w) === firstG(src.find((x) => firstP(x) === p)!)), 2, c.rng));
  const bk = firsts.map((p) => { const w = chosen.find((x) => firstP(x) === p)!; return { id: firstG(w), label: firstG(w) }; });
  const items = shuffle(chosen, c.rng);
  return { ...base('drag-drop', items.map((w) => w.id).join('-'), 'phonemic', 'sort'),
    prompt: B('Drag each picture to the letter its word starts with. (Or tap a picture, then a letter.)', 'প্রতিটি ছবি টেনে সেই অক্ষরে রাখো যা দিয়ে শব্দটা শুরু হয়। (অথবা ছবিতে ট্যাপ করে অক্ষরে ট্যাপ করো।)'),
    items: items.map((w) => ({ id: w.id, label: w.emoji, sub: w.id })), buckets: bk, map: Object.fromEntries(items.map((w) => [w.id, firstG(w)])), answer: '',
    hint: B('Say each picture name and listen to its first sound.', 'প্রতিটি ছবির নাম বলো আর প্রথম sound শোনো।'),
    explain: B(items.map((w) => `${w.id} → ${firstG(w)}`).join(', '), items.map((w) => `${w.id} → ${firstG(w)}`).join(', ')) };
});

const wordFamily: Gen = (c, n) => Array.from({ length: n }, () => {
  const groups = new Map<string, Word[]>();
  for (const w of (c.pool.length > 6 ? c.pool : WORDS)) { if (w.tags.includes('voc')) continue; const r = rimeOf(w); groups.set(r, [...(groups.get(r) ?? []), w]); }
  let ok = [...groups.entries()].filter(([, v]) => v.length >= 3);
  if (ok.length < 2) { groups.clear(); for (const w of WORDS) { if (w.tags.includes('voc')) continue; const r = rimeOf(w); groups.set(r, [...(groups.get(r) ?? []), w]); } ok = [...groups.entries()].filter(([, v]) => v.length >= 3); }
  const two = take(ok, 2, c.rng);
  const chosen = two.flatMap(([, v]) => take(v, 3, c.rng));
  const items = shuffle(chosen, c.rng);
  const map = Object.fromEntries(two.flatMap(([r, v]) => v.filter((w) => chosen.includes(w)).map((w) => [w.id, r])));
  return { ...base('word-family', two.map(([r]) => r).join('-'), 'cvc', 'sort'),
    prompt: B('Sort the words into their families.', 'শব্দগুলোকে তাদের পরিবারে ভাগ করো।'),
    items: items.map((w) => ({ id: w.id, label: w.id })), buckets: two.map(([r]) => ({ id: r, label: `-${r}` })), map, answer: '',
    hint: B('Look at the last letters of each word.', 'প্রতিটি শব্দের শেষের অক্ষরগুলো দেখো।'),
    explain: B('Words in a family end with the same sounds and letters.', 'একই পরিবারের শব্দগুলোর শেষের sound ও অক্ষর একই।') };
});

const digraphRecognition: Gen = (c, n) => {
  const targets = c.p.g ?? [];
  const dgWords = wordsFor(c, n, (w) => targets.length ? targets.some((t) => graphemesOf(w).includes(t)) : w.tags.includes('dg'));
  return dgWords.map((w, i) => {
    const gs = graphemesOf(w);
    const dg = gs.find((x) => x.length === 2 && (targets.length ? targets.includes(x) : ['sh', 'ch', 'th', 'wh', 'ck', 'ng'].includes(x))) ?? gs[0];
    if (i % 2 === 0) {
      const ds = take(['sh', 'ch', 'th', 'wh', 'ck', 'ng', dg[0], dg[1]].filter((x) => x !== dg), 2, c.rng);
      return { ...base('digraph-recognition', w.id, 'digraphs', 'choice'),
        prompt: B(`Which letters make ONE sound in "${w.id}"?`, `"${w.id}" শব্দে কোন অক্ষর-জোড়া মিলে একটাই sound দেয়?`), speak: wSpeak(w), big: w.emoji || undefined,
        display: gs, options: shuffle([dg, ...ds], c.rng).map((x) => ({ id: x, label: x })), answer: dg,
        hint: B('A digraph is two letters, one sound.', 'Digraph হলো দুটি অক্ষর, একটি sound।'),
        explain: B(`"${dg}" is a digraph: two letters, one sound.`, `"${dg}" একটি digraph: দুটি অক্ষর, একটি sound।`) };
    }
    const bad = otherWords(c, [w], 2, (x) => !graphemesOf(x).includes(dg) && !x.tags.includes('voc'));
    return { ...base('digraph-recognition', w.id, 'digraphs', 'choice'),
      prompt: B(`Which word has the digraph "${dg}"?`, `কোন শব্দে "${dg}" digraph আছে?`), options: shuffle([w, ...bad], c.rng).map(wordOpt), answer: w.id,
      hint: B(`Look for the letters "${dg}" side by side.`, `পাশাপাশি "${dg}" অক্ষর দুটি খোঁজো।`),
      explain: B(`"${w.id}" has "${dg}" — one sound /${phonemesOf(w)[gs.indexOf(dg)] ?? ''}/.`, `"${w.id}" শব্দে "${dg}" আছে — একটি sound।`), speak: wSpeak(w) };
  });
};

const rhyming: Gen = (c, n) => {
  const cand = (c.pool.length > 6 ? c.pool : WORDS).filter((w) => !w.tags.includes('voc') && ipaRime(w));
  return take(cand, n * 3, c.rng).flatMap((w) => {
    const partners = WORDS.filter((x) => x.id !== w.id && ipaRime(x) === ipaRime(w) && !x.tags.includes('voc') && x.ipa !== w.ipa);
    if (!partners.length) return [];
    const p = take(partners, 1, c.rng)[0];
    const ds = take(WORDS.filter((x) => !x.tags.includes('voc') && ipaRime(x) !== ipaRime(w)), 2, c.rng);
    return [{ ...base('rhyming', w.id, 'phonemic', 'choice'),
      prompt: B(`Which word rhymes with "${w.id}"?`, `কোন শব্দটা "${w.id}"-এর সাথে ছড়া মেলায়?`), speak: wSpeak(w), big: w.emoji || undefined,
      options: shuffle([p, ...ds], c.rng).map(wordOpt), answer: p.id,
      hint: B('Rhyming words end with the same sound.', 'ছড়া মেলানো শব্দের শেষের sound একই হয়।'),
      explain: B(`"${w.id}" /${w.ipa}/ and "${p.id}" /${p.ipa}/ end with the same sound.`, `"${w.id}" /${w.ipa}/ আর "${p.id}" /${p.ipa}/-এর শেষের sound একই।`) } as Q];
  }).slice(0, n);
};

const sightPool = (c: Ctx) => {
  const sets = c.p.sw?.length ? c.p.sw : undefined;
  const ws = SIGHT_WORDS.filter((w) => !sets || sets.includes(w.set));
  return ws.length >= 4 ? ws : SIGHT_WORDS;
};
const sightWord: Gen = (c, n) => take(sightPool(c), n, c.rng).map((w, i) => {
  const ds = take(sightPool(c).filter((x) => x.id !== w.id), 2, c.rng);
  if (i % 2 === 0) {
    return { ...base('sight-word', w.id, 'sight-words', 'choice'),
      prompt: B('Listen. Which word did you hear?', 'শোনো। কোন শব্দটা শুনলে?'), speak: { text: w.id, kind: 'word', id: `word:${w.id.toLowerCase()}` },
      options: shuffle([w, ...ds], c.rng).map((x) => ({ id: x.id, label: x.id })), answer: w.id,
      hint: B('Look at the whole word, then sound it out.', 'পুরো শব্দটা দেখো, তারপর sound ধরে পড়ো।'),
      explain: B(`"${w.id}" /${w.ipa}/${w.tricky ? ` — tricky part: ${w.tricky}` : ''}`, `"${w.id}" /${w.ipa}/ — ${w.bn}`) };
  }
  const gap = w.example.replace(new RegExp(`\\b${w.id}\\b`, 'i'), '____');
  return { ...base('sight-word', w.id, 'sight-words', 'choice'),
    prompt: B('Choose the missing word.', 'বাদ পড়া শব্দটা বেছে নাও।'), big: gap, speak: { text: w.example, kind: 'sentence', id: `sentence:${w.example}` },
    options: shuffle([w, ...ds], c.rng).map((x) => ({ id: x.id, label: x.id })), answer: w.id,
    hint: B('Read the sentence and think which word fits.', 'বাক্যটা পড়ো আর ভাবো কোন শব্দটা বসবে।'),
    explain: B(`"${w.example}"`, `"${w.example}" — ${w.exampleBn}`) };
});

const listenSpell: Gen = (c, n) => wordsFor(c, n).map((w) => ({
  ...base('listen-spell', w.id, 'spelling', 'type', true),
  prompt: B('Listen and write the word.', 'শুনে শব্দটা লেখো।'), speak: wSpeak(w), big: w.emoji || undefined, answer: w.id,
  hint: B(`It starts with "${w.id[0]}" and has ${w.id.length} letters.`, `শব্দটা "${w.id[0]}" দিয়ে শুরু, মোট ${w.id.length}টি অক্ষর।`),
  explain: B(`The spelling is "${w.id}" (${w.g.replace(/\./g, ' + ')}).`, `বানান "${w.id}" (${w.g.replace(/\./g, ' + ')})।`),
}));

const sentencePool = (c: Ctx): [string, string, string][] => {
  if (!c.p.sen?.length && c.p.sw?.length) {
    const ex = SIGHT_WORDS.filter((w) => c.p.sw!.includes(w.set)).map((w) => [w.example, w.exampleBn, ''] as [string, string, string]);
    if (ex.length >= 4) return ex;
  }
  const own = c.p.sen?.map(([e, b]) => [e, b, ''] as [string, string, string]);
  if (own?.length) return own;
  const fromStory = (c.p.st ?? []).flatMap((id) => STORIES.find((s) => s.id === id)?.lines ?? []).map((l) => [l.en, l.bn, ''] as [string, string, string]);
  return fromStory.length >= 3 ? fromStory : SENTENCES;
};
const sentenceOrder: Gen = (c, n) => take(sentencePool(c).filter(([e]) => e.split(' ').length >= 3 && e.split(' ').length <= 9), n, c.rng).map(([e, b]) => {
  const ws = e.split(' ');
  let t = shuffle(ws, c.rng); let tries = 0;
  while (t.join(' ') === e && tries++ < 5) t = shuffle(ws, c.rng);
  return { ...base('sentence-order', e, 'sentences', 'build', true),
    prompt: B('Put the words in order to make a sentence.', 'শব্দগুলো সাজিয়ে বাক্য তৈরি করো।'), speak: { text: e, kind: 'sentence', id: `sentence:${e}` },
    tiles: t, target: ws, answer: e,
    hint: B('A sentence starts with a capital letter and ends with a full stop.', 'বাক্য বড় হাতের অক্ষরে শুরু হয় এবং দাঁড়ি দিয়ে শেষ হয়।'),
    explain: B(`${e} — ${b}`, `${e} — ${b}`) };
});

const readMatch: Gen = (c, n) => take(SENTENCES.filter(([, , k]) => WORD_MAP.get(k)?.emoji), n, c.rng).map(([e, b, k]) => {
  const w = WORD_MAP.get(k)!;
  const ds = take(pictureWords(WORDS).filter((x) => x.id !== k), 2, c.rng);
  return { ...base('read-match', k, 'sentences', 'choice'),
    prompt: B('Read the sentence. Which picture matches?', 'বাক্যটা পড়ো। কোন ছবিটা মেলে?'), big: e, speak: { text: e, kind: 'sentence', id: `sentence:${e}` },
    options: shuffle([w, ...ds], c.rng).map((x) => ({ id: x.id, label: x.emoji })), answer: k,
    hint: B('Find the picture word in the sentence.', 'বাক্যের মধ্যে ছবির শব্দটা খোঁজো।'),
    explain: B(`${e} — ${b}`, `${e} — ${b}`) };
});

const comprehension: Gen = (c, n) => {
  const stories = (c.p.st?.length ? STORIES.filter((s) => c.p.st!.includes(s.id)) : STORIES.filter((s) => !c.day || s.day <= c.day + 40));
  let all = (stories.length ? stories : STORIES).flatMap((s) => s.questions.map((q) => ({ s, q })));
  if (all.length < n) all = [...all, ...take(STORIES.filter((s) => !stories.includes(s)).flatMap((s) => s.questions.map((q) => ({ s, q }))), n - all.length, c.rng)];
  return take(all, n, c.rng).map(({ s, q }) => ({
    ...base('comprehension', `${s.id}-${q.q.en}`, 'comprehension', 'choice'),
    prompt: q.q, passage: s.lines, options: shuffle(q.options, c.rng).map((x) => ({ id: x, label: x })), answer: q.answer,
    hint: B('Read the story again and find the answer.', 'গল্পটা আবার পড়ো আর উত্তরটা খোঁজো।'),
    explain: B(`The answer is "${q.answer}".`, `উত্তর: "${q.answer}"।`),
  }));
};

const speakRepeat: Gen = (c, n) => (c.p.sen?.length || c.p.st?.length ? take(sentencePool(c), n, c.rng).map(([e, b]) => ({
  ...base('speak-repeat', e, 'fluency', 'say'),
  prompt: B('Listen, then read the sentence aloud.', 'শোনো, তারপর বাক্যটা জোরে পড়ো।'), speak: { text: e, kind: 'sentence' as const, id: `sentence:${e}` }, big: e, answer: 'ok',
  hint: B('Listen again. Read it in small parts, then all together.', 'আবার শোনো। ছোট ছোট অংশে পড়ো, তারপর একসাথে।'),
  explain: B(`${e} — ${b}`, `${e} — ${b}`),
})) : wordsFor(c, n).map((w) => ({
  ...base('speak-repeat', w.id, 'fluency', 'say'),
  prompt: B('Listen, then say the word aloud.', 'শোনো, তারপর শব্দটা জোরে বলো।'), speak: wSpeak(w), big: w.emoji || undefined, display: [w.id, `/${w.ipa}/`], answer: 'ok',
  hint: B('Listen again. Say it slowly, then at normal speed.', 'আবার শোনো। প্রথমে ধীরে, তারপর স্বাভাবিক গতিতে বলো।'),
  explain: B(`${w.id} /${w.ipa}/ — ${w.bn}`, `${w.id} /${w.ipa}/ — ${w.bn}`),
})));

const lettersIn = (c: Ctx) => (c.p.l && c.p.l.length >= 3 ? c.p.l.split('') : LETTERS.map((l) => l.lower));
const letterFind: Gen = (c, n) => take(lettersIn(c), n, c.rng).map((ch) => {
  const upper = c.rng() > 0.5;
  const ds = take(LETTERS.map((l) => l.lower).filter((x) => x !== ch), 2, c.rng);
  const show = (x: string) => (upper ? x.toUpperCase() : x);
  return { ...base('letter-find', ch, 'alphabet', 'choice'),
    prompt: B(`Find the letter ${show(ch)}.`, `${show(ch)} অক্ষরটি খোঁজো।`), big: show(ch),
    options: shuffle([ch, ...ds], c.rng).map((x) => ({ id: x, label: upper ? x : x.toUpperCase() })), answer: ch,
    hint: B('Look at the shape of the letter.', 'অক্ষরটির আকার ভালো করে দেখো।'),
    explain: B(`${ch.toUpperCase()} (capital) and ${ch} (small) are the same letter.`, `${ch.toUpperCase()} (বড় হাতের) আর ${ch} (ছোট হাতের) একই অক্ষর।`) };
});

const letterName: Gen = (c, n) => take(lettersIn(c), n, c.rng).map((ch) => {
  const ds = take(LETTERS.map((l) => l.lower).filter((x) => x !== ch), 2, c.rng);
  return { ...base('letter-name', ch, 'letter-names', 'choice'),
    prompt: B('Listen to the letter NAME. Which letter is it?', 'অক্ষরের নামটা শোনো। কোন অক্ষর?'), speak: { text: ch, kind: 'letter-name', id: `letter:${ch}` },
    options: shuffle([ch, ...ds], c.rng).map((x) => ({ id: x, label: `${x.toUpperCase()} ${x}` })), answer: ch,
    hint: B('This is the name of the letter, not the sound it makes in a word.', 'এটা অক্ষরের নাম, শব্দের মধ্যে যে sound দেয় তা নয়।'),
    explain: B(`The letter name of ${ch.toUpperCase()} is "${LETTERS.find((l) => l.lower === ch)?.name}".`, `${ch.toUpperCase()} অক্ষরের নাম "${LETTERS.find((l) => l.lower === ch)?.name}"।`) };
});

const matchCase: Gen = (c, n) => Array.from({ length: n }, () => {
  const ls = take(lettersIn(c), 4, c.rng);
  return { ...base('match-case', ls.join(''), 'alphabet', 'pairs'),
    prompt: B('Match the capital letter with its small letter.', 'বড় হাতের অক্ষরের সাথে ছোট হাতের অক্ষর মেলাও।'),
    pairs: ls.map((x) => ({ l: x.toUpperCase(), r: x })), answer: '',
    hint: B('Some letters look alike: Cc, Oo, Ss. Others change shape: Aa, Bb, Dd.', 'কিছু অক্ষর দেখতে প্রায় একই: Cc, Oo, Ss। কিছুর আকার বদলায়: Aa, Bb, Dd।'),
    explain: B('Capital and small letters are two forms of the same letter.', 'বড় আর ছোট অক্ষর একই অক্ষরের দুই রূপ।') };
});

const matchLetterSound: Gen = (c, n) => Array.from({ length: n }, () => {
  const ls = take(LETTERS.filter((l) => lettersIn(c).includes(l.lower) && l.keyword.some((k) => WORD_MAP.get(k)?.emoji)), 4, c.rng);
  return { ...base('match-letter-sound', ls.map((l) => l.lower).join(''), 'letter-sounds', 'pairs'),
    prompt: B('Match each letter with a picture that starts with its sound.', 'প্রতিটি অক্ষরকে এমন ছবির সাথে মেলাও যার শব্দ ওই অক্ষরের sound দিয়ে শুরু।'),
    pairs: ls.map((l) => { const k = WORD_MAP.get(l.keyword.find((x) => WORD_MAP.get(x)?.emoji)!)!; return { l: `${l.upper} ${l.lower}`, r: `${k.emoji} ${k.id}` }; }), answer: '',
    hint: B('Say the picture name and listen to its first sound.', 'ছবির নাম বলো আর প্রথম sound শোনো।'),
    explain: B('Each letter usually makes the sound at the start of its picture word.', 'প্রতিটি অক্ষর সাধারণত ছবির শব্দের শুরুর sound দেয়।') };
});

const wordParts: Gen = (c, n) => {
  const m = c.p.morph ?? [];
  return take(m, n, c.rng).map(([b, d, bn]) => {
    const ds = take(m.map((x) => x[1]).filter((x) => x !== d), 2, c.rng);
    return { ...base('word-parts', d, 'spelling', 'choice'),
      prompt: B(`Which word is made from "${b}"? (${bn})`, `"${b}" থেকে কোন শব্দটা তৈরি? (${bn})`), big: b,
      options: shuffle([d, ...ds], c.rng).map((x) => ({ id: x, label: x })), answer: d,
      hint: B('Look at the part that is added to the base word.', 'মূল শব্দের সাথে যে অংশ যোগ হয়েছে সেটা দেখো।'),
      explain: B(`${b} → ${d} (${bn})`, `${b} → ${d} (${bn})`) };
  });
};

const silentLetter: Gen = (c, n) => {
  const sl = c.p.silent ?? [];
  return take(sl, n, c.rng).map(([w, letter, bn, emoji]) => {
    const letters = uniq(w.split(''));
    const ds = take(letters.filter((x) => x !== letter), 2, c.rng);
    return { ...base('silent-letter', w, 'spelling', 'choice'),
      prompt: B(`Which letter is silent in "${w}"?`, `"${w}" শব্দে কোন অক্ষরটি উচ্চারিত হয় না?`), big: emoji || w, speak: { text: w, kind: 'word', id: `word:${w}` },
      display: w.split(''), options: shuffle([letter, ...ds], c.rng).map((x) => ({ id: x, label: x })), answer: letter,
      hint: B('Say the word. Which letter do you NOT hear?', 'শব্দটা বলো। কোন অক্ষরের sound শুনতে পাও না?'),
      explain: B(`In "${w}" (${bn}) the "${letter}" is silent.`, `"${w}" (${bn}) শব্দে "${letter}" silent।`) };
  });
};

export const SYLLABLES: Record<string, number> = {
  cat: 1, dog: 1, sun: 1, ship: 1, rabbit: 2, pencil: 2, window: 2, teacher: 2, mother: 2, father: 2, table: 2, garden: 2, flower: 2, river: 2,
  market: 2, monkey: 2, tiger: 2, kitchen: 2, banana: 3, elephant: 3, butterfly: 3, tomato: 3, umbrella: 3, potato: 3, television: 4,
  hospital: 3, mountain: 2, playground: 2, rainbow: 2, aeroplane: 3, bicycle: 3, alligator: 4, giraffe: 2, village: 2, picture: 2,
};
const syllableCount: Gen = (c, n) => {
  const cands = WORDS.filter((w) => SYLLABLES[w.id] && (c.pool.some((x) => x.id === w.id) || !c.pool.length));
  const pool = cands.length >= 4 ? cands : WORDS.filter((w) => SYLLABLES[w.id]);
  return take(pool, n, c.rng).map((w) => {
    const k = SYLLABLES[w.id];
    const opts = uniq([k, Math.max(1, k - 1), k + 1]).sort();
    return { ...base('syllable-count', w.id, 'phonemic', 'choice'),
      prompt: B(`Clap the beats. How many syllables in "${w.id}"?`, `হাততালি দিয়ে ছন্দ গোনো। "${w.id}" শব্দে কয়টি syllable?`), speak: wSpeak(w), big: w.emoji || undefined,
      options: opts.map((x) => ({ id: String(x), label: String(x) })), answer: String(k),
      hint: B('Put your hand under your chin: it drops once for each syllable.', 'থুতনির নিচে হাত রাখো: প্রতিটি syllable-এ চোয়াল একবার নামে।'),
      explain: B(`"${w.id}" has ${k} syllable${k > 1 ? 's' : ''}.`, `"${w.id}" শব্দে ${k}টি syllable।`) };
  });
};

export const ACTIVITIES: Record<ActivityType, { en: string; bn: string; fmt: Fmt; gen: Gen }> = {
  'listen-identify': { en: 'Listen and Identify', bn: 'শুনে চেনো', fmt: 'choice', gen: listenIdentify },
  'match-letter-sound': { en: 'Match Letter and Sound', bn: 'অক্ষর ও sound মেলাও', fmt: 'pairs', gen: matchLetterSound },
  'match-word-picture': { en: 'Match Word and Picture', bn: 'শব্দ ও ছবি মেলাও', fmt: 'choice', gen: matchWordPicture },
  'beginning-sound': { en: 'Beginning Sound', bn: 'শুরুর sound', fmt: 'choice', gen: soundPosition('beginning') },
  'ending-sound': { en: 'Ending Sound', bn: 'শেষের sound', fmt: 'choice', gen: soundPosition('ending') },
  'vowel-sorting': { en: 'Vowel Sorting', bn: 'Vowel আলাদা করা', fmt: 'sort', gen: vowelSorting },
  'phoneme-segmentation': { en: 'Phoneme Segmentation', bn: 'Sound আলাদা করা', fmt: 'build', gen: phonemeSegmentation },
  'sound-blending': { en: 'Sound Blending', bn: 'Sound জোড়া লাগানো', fmt: 'choice', gen: soundBlending },
  'build-cvc': { en: 'Build a Word', bn: 'শব্দ তৈরি করো', fmt: 'build', gen: buildCvc },
  'missing-letter': { en: 'Find the Missing Letter', bn: 'বাদ পড়া অক্ষর', fmt: 'choice', gen: missingLetter },
  'missing-sound': { en: 'Find the Missing Sound', bn: 'বাদ পড়া sound', fmt: 'choice', gen: missingSound },
  'drag-drop': { en: 'Drag and Drop', bn: 'টেনে রাখো', fmt: 'sort', gen: dragDrop },
  'word-family': { en: 'Word Family Matching', bn: 'Word family', fmt: 'sort', gen: wordFamily },
  'digraph-recognition': { en: 'Digraph Recognition', bn: 'Digraph চেনো', fmt: 'choice', gen: digraphRecognition },
  'rhyming': { en: 'Rhyming Words', bn: 'ছড়ার শব্দ', fmt: 'choice', gen: rhyming },
  'sight-word': { en: 'Sight Word Practice', bn: 'Sight word অনুশীলন', fmt: 'choice', gen: sightWord },
  'listen-spell': { en: 'Listen and Spell', bn: 'শুনে বানান লেখো', fmt: 'type', gen: listenSpell },
  'sentence-order': { en: 'Sentence Ordering', bn: 'বাক্য সাজাও', fmt: 'build', gen: sentenceOrder },
  'read-match': { en: 'Read and Match', bn: 'পড়ে মেলাও', fmt: 'choice', gen: readMatch },
  'comprehension': { en: 'Reading Comprehension', bn: 'পড়ে বোঝো', fmt: 'choice', gen: comprehension },
  'speak-repeat': { en: 'Listen and Repeat', bn: 'শুনে বলো', fmt: 'say', gen: speakRepeat },
  'letter-find': { en: 'Find the Letter', bn: 'অক্ষর খোঁজো', fmt: 'choice', gen: letterFind },
  'letter-name': { en: 'Letter Names', bn: 'অক্ষরের নাম', fmt: 'choice', gen: letterName },
  'match-case': { en: 'Capital and Small Letters', bn: 'বড় ও ছোট অক্ষর', fmt: 'pairs', gen: matchCase },
  'word-parts': { en: 'Prefixes and Suffixes', bn: 'Prefix ও Suffix', fmt: 'choice', gen: wordParts },
  'syllable-count': { en: 'Count the Syllables', bn: 'Syllable গোনো', fmt: 'choice', gen: syllableCount },
  'silent-letter': { en: 'Silent Letters', bn: 'Silent letter', fmt: 'choice', gen: silentLetter },
};

export const ACTIVITY_IDS = Object.keys(ACTIVITIES) as ActivityType[];

export function makeQuestions(act: ActivityType, ctx: Ctx, n: number): Q[] {
  return ACTIVITIES[act].gen(ctx, n).slice(0, n);
}

// ---------- answer checking
export type Response =
  | { fmt: 'choice'; value: string }
  | { fmt: 'build'; value: string[] }
  | { fmt: 'type'; value: string }
  | { fmt: 'sort'; value: Record<string, string> }
  | { fmt: 'pairs'; mistakes: number }
  | { fmt: 'say'; ok: boolean };

export const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

export function check(q: Q, r: Response): boolean {
  switch (r.fmt) {
    case 'choice': return r.value === q.answer;
    case 'type': return norm(r.value) === norm(q.answer);
    case 'build': return !!q.target && r.value.length === q.target.length && r.value.every((x, i) => x === q.target![i]);
    case 'sort': return !!q.map && Object.keys(q.map).every((k) => r.value[k] === q.map![k]);
    case 'pairs': return r.mistakes <= 1;
    case 'say': return r.ok;
  }
}
