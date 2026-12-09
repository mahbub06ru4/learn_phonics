import type { Bi, Skill, Word } from './types';
import { DAYS, DAY_MAP, phaseOf, type DaySpec, type Kind } from './days';
import { LETTERS } from './sounds';
import { WORDS, WORD_MAP, wordsWithAny, wordsWithTag } from './words';
import { makeQuestions, mulberry32, shuffle, type ActivityType, type Q } from '@/engines/activities';
import { buildGuide, type Guide } from './guides';
import { AUTHORED, type AuthoredLesson } from './authored';

export type Card =
  | { kind: 'text'; title: Bi; body: Bi }
  | { kind: 'letters'; letters: string[] }
  | { kind: 'sounds'; ids: string[] }
  | { kind: 'words'; title: Bi; ids: string[]; highlight?: string[] }
  | { kind: 'sight'; ids: string[] }
  | { kind: 'sentences'; title: Bi; items: [string, string][] }
  | { kind: 'story'; id: string }
  | { kind: 'blend'; word: string }
  | { kind: 'morph'; items: [string, string, string][] }
  | { kind: 'compare'; title: Bi; a: { label: string; ids: string[] }; b: { label: string; ids: string[] } };

type Acts = [ActivityType, number][];

// What each kind of lesson practises, in order. Counts are questions per activity.
const ACTS: Record<Kind, Acts> = {
  alphabet: [['letter-find', 3], ['letter-name', 2], ['match-letter-sound', 1], ['beginning-sound', 3], ['listen-identify', 2]],
  case: [['match-case', 3], ['letter-find', 4], ['letter-name', 2]],
  namesound: [['letter-name', 3], ['beginning-sound', 4], ['match-letter-sound', 2]],
  shortvowels: [['missing-sound', 4], ['vowel-sorting', 1], ['listen-identify', 3], ['missing-letter', 2]],
  longaware: [['listen-identify', 4], ['match-word-picture', 3], ['letter-name', 2]],
  consonants: [['beginning-sound', 5], ['match-letter-sound', 2], ['listen-identify', 2]],
  beginning: [['beginning-sound', 5], ['drag-drop', 2], ['match-letter-sound', 1]],
  ending: [['ending-sound', 6], ['listen-identify', 2], ['rhyming', 2]],
  soundmatch: [['drag-drop', 3], ['beginning-sound', 3], ['ending-sound', 2], ['rhyming', 2]],
  vcsort: [['vowel-sorting', 4], ['letter-find', 3], ['missing-letter', 2]],
  alphagames: [['letter-find', 4], ['match-case', 2], ['letter-name', 3]],
  listenid: [['listen-identify', 6], ['beginning-sound', 2], ['ending-sound', 2], ['speak-repeat', 2]],
  letterpic: [['match-letter-sound', 3], ['beginning-sound', 4], ['letter-name', 2]],
  review: [['letter-find', 2], ['letter-name', 2], ['beginning-sound', 2], ['ending-sound', 2], ['missing-sound', 2]],
  assess: [],
  phoneme: [['listen-identify', 3], ['phoneme-segmentation', 3], ['missing-sound', 2], ['speak-repeat', 2]],
  bme: [['beginning-sound', 3], ['missing-sound', 3], ['ending-sound', 3]],
  blend2: [['sound-blending', 5], ['listen-identify', 2], ['speak-repeat', 2]],
  blend3: [['sound-blending', 5], ['build-cvc', 3], ['match-word-picture', 2]],
  cvcintro: [['match-word-picture', 3], ['sound-blending', 3], ['build-cvc', 3]],
  cvcvowel: [['sound-blending', 3], ['missing-sound', 2], ['build-cvc', 3], ['match-word-picture', 2], ['speak-repeat', 2]],
  readcvc: [['match-word-picture', 3], ['sound-blending', 3], ['sentence-order', 1], ['comprehension', 2], ['listen-spell', 2]],
  tiles: [['build-cvc', 6], ['missing-letter', 3], ['word-family', 1]],
  segment: [['phoneme-segmentation', 6], ['listen-spell', 3]],
  dictation: [['listen-spell', 6], ['build-cvc', 3]],
  dgintro: [['digraph-recognition', 6], ['phoneme-segmentation', 3]],
  digraph: [['digraph-recognition', 4], ['sound-blending', 2], ['build-cvc', 3], ['listen-spell', 2], ['speak-repeat', 2]],
  blendintro: [['sound-blending', 4], ['build-cvc', 3], ['listen-identify', 2]],
  blendgroup: [['sound-blending', 3], ['build-cvc', 3], ['missing-letter', 2], ['listen-identify', 2], ['phoneme-segmentation', 2], ['word-family', 1]],
  longvowels: [['listen-identify', 3], ['rhyming', 3], ['match-word-picture', 3], ['missing-letter', 2]],
  magice: [['missing-letter', 3], ['build-cvc', 3], ['listen-spell', 3], ['word-family', 1]],
  vteam: [['missing-letter', 3], ['build-cvc', 3], ['listen-identify', 2], ['listen-spell', 2], ['rhyming', 2]],
  sightintro: [['sight-word', 6], ['speak-repeat', 2]],
  sight: [['sight-word', 7], ['sentence-order', 3]],
  tricky: [['sight-word', 7], ['sentence-order', 2]],
  families: [['word-family', 4], ['rhyming', 3], ['build-cvc', 2]],
  rhyme: [['rhyming', 7], ['listen-identify', 2]],
  syllables: [['syllable-count', 7], ['listen-identify', 2], ['speak-repeat', 2]],
  prefix: [['word-parts', 6], ['missing-letter', 2]],
  suffix: [['word-parts', 7], ['missing-letter', 2]],
  silent: [['silent-letter', 7], ['listen-spell', 2]],
  patterns: [['missing-letter', 4], ['rhyming', 3], ['listen-spell', 3], ['word-family', 1]],
  wordbuild: [['build-cvc', 4], ['sound-blending', 2], ['listen-spell', 3], ['missing-letter', 2]],
  sentences: [['sentence-order', 4], ['read-match', 4], ['sight-word', 2]],
  capitals: [['sentence-order', 4], ['read-match', 2], ['speak-repeat', 2]],
  punct: [['sentence-order', 4], ['speak-repeat', 3], ['read-match', 2]],
  questions: [['sentence-order', 4], ['speak-repeat', 3], ['read-match', 2]],
  instructions: [['sentence-order', 4], ['speak-repeat', 3], ['read-match', 2]],
  vocab: [['match-word-picture', 5], ['listen-identify', 3], ['listen-spell', 2], ['speak-repeat', 2]],
  picsentence: [['read-match', 7], ['sentence-order', 3]],
  listencomp: [['comprehension', 5], ['listen-identify', 2]],
  sentform: [['sentence-order', 6], ['listen-spell', 2]],
  guided: [['speak-repeat', 3], ['comprehension', 3], ['sentence-order', 2]],
  paragraph: [['comprehension', 3], ['sentence-order', 3], ['speak-repeat', 2]],
  expression: [['speak-repeat', 5], ['sentence-order', 3], ['read-match', 2]],
  story: [['comprehension', 4], ['sentence-order', 3], ['sight-word', 2], ['speak-repeat', 2]],
  comp: [['comprehension', 6], ['sentence-order', 2]],
  wh: [['sentence-order', 4], ['comprehension', 4]],
  speak: [['speak-repeat', 5], ['sentence-order', 3], ['read-match', 2]],
  retell: [['comprehension', 4], ['sentence-order', 4], ['speak-repeat', 2]],
  spellchallenge: [['listen-spell', 6], ['missing-letter', 3], ['build-cvc', 3]],
  fluency: [['speak-repeat', 4], ['comprehension', 3], ['sentence-order', 3]],
  independent: [['comprehension', 6], ['sentence-order', 3], ['sight-word', 2]],
  final: [],
};

/** Words a lesson draws on. */
export function poolFor(spec: DaySpec): Word[] {
  const p = spec.p; const out: Word[] = [];
  const add = (ws: Word[]) => ws.forEach((w) => { if (!out.some((x) => x.id === w.id)) out.push(w); });
  add((p.w ?? []).map((id) => WORD_MAP.get(id)).filter((w): w is Word => !!w));
  if (spec.k === 'cvcvowel' && p.tag?.[0]) add(wordsWithTag('cvc').filter((w) => w.tags.includes(p.tag![0])));
  else if (p.tag) add(wordsWithAny(p.tag));
  if (p.l && p.l.length <= 10) add(p.l.split('').flatMap((c) => LETTERS.find((l) => l.lower === c)!.keyword.map((k) => WORD_MAP.get(k)).filter((w): w is Word => !!w)));
  if (!out.length && !p.sen && !p.st && !p.sw && !p.morph && !p.silent) add(wordsWithTag('cvc'));
  return out;
}

export const PRACTICE_KINDS = (k: Kind): Acts => ACTS[k];

export interface Lesson {
  day: number; phase: number; kind: Kind; title: Bi; concept: Bi;
  objective: Bi; skills: Skill[]; cards: Card[]; acts: Acts;
  guide: Guide; authored: boolean; spec: DaySpec; poolIds: string[];
}

const SKILLS_BY_KIND: Partial<Record<Kind, Skill[]>> = {
  alphabet: ['alphabet', 'letter-names', 'letter-sounds'], case: ['alphabet'], namesound: ['letter-names', 'letter-sounds'], shortvowels: ['vowels', 'letter-sounds'],
  longaware: ['vowels', 'phonemic'], consonants: ['letter-sounds'], beginning: ['letter-sounds', 'phonemic'], ending: ['phonemic'], soundmatch: ['phonemic'],
  vcsort: ['vowels'], alphagames: ['alphabet', 'letter-names'], listenid: ['phonemic'], letterpic: ['letter-sounds'],
  phoneme: ['phonemic', 'segmenting'], bme: ['phonemic'], blend2: ['blending'], blend3: ['blending'], cvcintro: ['cvc', 'blending'], cvcvowel: ['cvc', 'blending'],
  readcvc: ['cvc', 'sentences'], tiles: ['cvc', 'spelling'], segment: ['segmenting'], dictation: ['spelling'], dgintro: ['digraphs'], digraph: ['digraphs'],
  blendintro: ['blends'], blendgroup: ['blends'], longvowels: ['vowels'], magice: ['vowels', 'spelling'], vteam: ['vowels', 'spelling'],
  sightintro: ['sight-words'], sight: ['sight-words'], tricky: ['sight-words'], families: ['cvc'], rhyme: ['phonemic'], syllables: ['phonemic'],
  prefix: ['spelling'], suffix: ['spelling'], silent: ['spelling'], patterns: ['spelling'], wordbuild: ['spelling', 'blending'],
  sentences: ['sentences'], capitals: ['sentences'], punct: ['sentences'], questions: ['sentences'], instructions: ['sentences'], vocab: ['cvc'],
  picsentence: ['sentences'], listencomp: ['comprehension'], sentform: ['sentences'], guided: ['fluency', 'comprehension'], paragraph: ['comprehension', 'fluency'],
  expression: ['fluency'], story: ['comprehension', 'fluency'], comp: ['comprehension'], wh: ['comprehension'], speak: ['fluency'], retell: ['comprehension'],
  spellchallenge: ['spelling'], fluency: ['fluency'], independent: ['fluency', 'comprehension'],
};

function cardsFor(spec: DaySpec, pool: Word[], a?: AuthoredLesson): Card[] {
  const p = spec.p; const cards: Card[] = [{ kind: 'text', title: spec.t, body: spec.x }];
  if (a?.cards) cards.push(...a.cards);
  if (['assess', 'review', 'final'].includes(spec.k)) {
    cards.push({ kind: 'text', title: { en: 'Before you start', bn: 'শুরুর আগে' }, body: {
      en: 'There is no time limit. Listen carefully, take your time, and use the hints. Mistakes help us find what to practise next.',
      bn: 'কোনো সময়ের চাপ নেই। মন দিয়ে শোনো, ধীরে করো, আর হিন্ট ব্যবহার করো। ভুল থেকেই বোঝা যায় আর কী অনুশীলন করতে হবে।' } });
    return cards;
  }
  if (p.l && p.l.length <= 8) cards.push({ kind: 'letters', letters: p.l.split('') });
  if (p.ph?.length) cards.push({ kind: 'sounds', ids: p.ph });
  if (p.silent) {
    cards.push({ kind: 'text', title: { en: 'Words with a silent letter', bn: 'Silent letter-এর শব্দ' }, body: { en: p.silent.map(([w, l]) => `${w} (silent ${l})`).join(', '), bn: p.silent.map(([w, l, bn]) => `${w} — ${bn} (${l} উচ্চারিত হয় না)`).join(', ') } });
    return cards;
  }
  if (p.morph) { cards.push({ kind: 'morph', items: p.morph }); return cards; }
  if (p.sw) cards.push({ kind: 'sight', ids: [] });
  if (pool.length && !p.sw) {
    const shown = pool.filter((w) => w.emoji).slice(0, 8);
    cards.push({ kind: 'words', title: { en: 'Listen and repeat', bn: 'শোনো আর বলো' }, ids: (shown.length >= 3 ? shown : pool.slice(0, 8)).map((w) => w.id), highlight: p.g });
  }
  if (['blend2', 'blend3', 'cvcintro', 'readcvc', 'blendintro', 'blendgroup'].includes(spec.k) && pool[0]) cards.push({ kind: 'blend', word: pool.find((w) => w.emoji)?.id ?? pool[0].id });
  if (p.sen) cards.push({ kind: 'sentences', title: { en: 'Read these sentences', bn: 'এই বাক্যগুলো পড়ো' }, items: p.sen });
  if (p.st) p.st.forEach((id) => cards.push({ kind: 'story', id }));
  return cards;
}

const cache = new Map<number, Lesson>();
export function getLesson(day: number): Lesson {
  const hit = cache.get(day); if (hit) return hit;
  const spec = DAY_MAP.get(day);
  if (!spec) throw new Error(`No lesson for day ${day}`);
  const pool = poolFor(spec); const a = AUTHORED[day];
  const lesson: Lesson = {
    day, phase: phaseOf(day).n, kind: spec.k, title: spec.t, concept: spec.x,
    objective: { en: spec.x.en.split('. ')[0].replace(/\.$/, '') + '.', bn: spec.x.bn.split('। ')[0].replace(/।$/, '') + '।' },
    skills: SKILLS_BY_KIND[spec.k] ?? [], cards: cardsFor(spec, pool, a), acts: ACTS[spec.k], guide: buildGuide(spec, pool, a),
    authored: !!a, spec, poolIds: pool.map((w) => w.id),
  };
  cache.set(day, lesson);
  return lesson;
}

export const ALL_LESSONS = (): Lesson[] => DAYS.map((d) => getLesson(d.d));
export const AUTHORED_COUNT = () => Object.keys(AUTHORED).length;

/** The practice questions for a lesson. Different seeds give different questions. */
export function practiceFor(day: number, seed = day): Q[] {
  const l = getLesson(day);
  const rng = mulberry32(seed * 7919 + 13);
  const pool = l.poolIds.map((id) => WORD_MAP.get(id)!).filter(Boolean);
  const acts = l.acts.length ? l.acts : mixedActs(l.spec);
  const qs = acts.flatMap(([act, n]) => makeQuestions(act, { pool, rng, p: l.spec.p, day, skill: undefined }, n));
  const extra = (AUTHORED[day]?.extra ?? []).map((q, i) => ({ ...q, id: `authored:${day}:${i}` }) as Q);
  const all = [...qs, ...extra];
  return all.length ? all : shuffle(makeQuestions('listen-identify', { pool: WORDS, rng, p: {} }, 6), rng);
}

/** Review, assessment and graduation lessons mix activities from the phases covered so far. */
function mixedActs(spec: DaySpec): Acts {
  const ph = spec.p.phase ?? phaseOf(spec.d).n;
  const base: Acts = [['letter-find', 2], ['letter-name', 1], ['beginning-sound', 2], ['ending-sound', 1], ['match-letter-sound', 1]];
  if (ph === 1) return [...base, ['listen-identify', 3], ['vowel-sorting', 1], ['missing-sound', 2]];
  const p2: Acts = [['sound-blending', 2], ['phoneme-segmentation', 2], ['build-cvc', 2], ['listen-spell', 2], ['missing-sound', 1]];
  if (ph === 2) return [...p2, ['beginning-sound', 1], ['ending-sound', 1], ['match-word-picture', 2]];
  const p3: Acts = [['digraph-recognition', 2], ['missing-letter', 2], ['rhyming', 2], ['sound-blending', 1]];
  if (ph === 3) return [...p2.slice(0, 3), ...p3, ['listen-spell', 2]];
  const p4: Acts = [['sight-word', 3], ['sentence-order', 2], ['read-match', 2], ['comprehension', 2]];
  if (ph === 4) return [...p4, ['listen-spell', 2], ['build-cvc', 1], ['digraph-recognition', 1]];
  return [...p4, ['sound-blending', 1], ['phoneme-segmentation', 1], ['digraph-recognition', 1], ['listen-spell', 3], ['missing-letter', 1], ['comprehension', 2], ['speak-repeat', 2]];
}
export { mixedActs };
