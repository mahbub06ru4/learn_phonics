import { practiceFor, getLesson, mixedActs } from '@/curriculum/lessons';
import { DAYS } from '@/curriculum/days';
import { makeQuestions, mulberry32, shuffle, type ActivityType, type Q } from './activities';
import { WORDS } from '@/curriculum/words';
import { lessonsDone, type State } from './progress';

export const PHASE_ASSESS_DAY: Record<number, number> = { 1: 15, 2: 30, 3: 50, 4: 75, 5: 99 };
export type AssessKind = 'placement' | 'weekly' | 'phase' | 'final';

/** Initial placement: a short mixed test across the three tiers. */
export function placementQuestions(seed = Date.now() % 100000): Q[] {
  const rng = mulberry32(seed); const pool = WORDS.filter((w) => w.tags.includes('cvc') || w.tags.includes('dg'));
  const mk = (a: ActivityType, n: number, p = {}) => makeQuestions(a, { pool, rng, p, day: 50 }, n);
  return [
    ...mk('letter-find', 2, { l: 'abcdefghijklmnopqrstuvwxyz' }), ...mk('letter-name', 2, { l: 'abcdefghijklmnopqrstuvwxyz' }), ...mk('beginning-sound', 3),
    ...mk('sound-blending', 3), ...mk('build-cvc', 2), ...mk('listen-spell', 2),
    ...mk('digraph-recognition', 2, { g: ['sh', 'ch', 'th'] }), ...mk('sight-word', 3, { sw: [1, 2] }), ...mk('sentence-order', 2), ...mk('comprehension', 2),
  ];
}

export interface Placement { level: 'A' | 'B' | 'C'; startDay: number; en: string; bn: string }
export function placeLearner(qs: Q[], correct: boolean[]): Placement {
  const tier = (acts: string[]) => { const ix = qs.map((q, i) => (acts.includes(q.activity) ? i : -1)).filter((i) => i >= 0); return ix.length ? ix.filter((i) => correct[i]).length / ix.length : 0; };
  const t1 = tier(['letter-find', 'letter-name', 'beginning-sound']);
  const t2 = tier(['sound-blending', 'build-cvc', 'listen-spell']);
  const t3 = tier(['digraph-recognition', 'sight-word', 'sentence-order', 'comprehension']);
  if (t1 < 0.6) return { level: 'A', startDay: 1, en: 'Start at Day 1: Little Learners.', bn: 'Day 1 থেকে শুরু করো: Little Learners।' };
  if (t2 < 0.6) return { level: 'B', startDay: 16, en: 'Start at Day 16: Junior Readers (blending and CVC words).', bn: 'Day 16 থেকে শুরু করো: Junior Readers (blending ও CVC word)।' };
  if (t3 < 0.6) return { level: 'B', startDay: 31, en: 'Start at Day 31: Junior Readers (digraphs and blends).', bn: 'Day 31 থেকে শুরু করো: Junior Readers (digraph ও blend)।' };
  return { level: 'C', startDay: 51, en: 'Start at Day 51: Confident Readers (sight words and sentences). Review earlier days any time.', bn: 'Day 51 থেকে শুরু করো: Confident Readers (sight word ও বাক্য)। আগের দিনগুলো যেকোনো সময় দেখে নিতে পারো।' };
}

/** Weekly review: two questions from each of up to seven recently finished lessons (or the first days if none). */
export function weeklyQuestions(s: State, seed = Date.now() % 100000): Q[] {
  const rng = mulberry32(seed);
  const done = lessonsDone(s).filter((d) => getLesson(d).kind !== 'assess').slice(-7);
  const days = done.length ? done : [1, 2, 3];
  return shuffle(days.flatMap((d) => shuffle(practiceFor(d, seed + d), rng).slice(0, 2)), rng);
}

export function phaseQuestions(phase: number, seed = Date.now() % 100000): Q[] {
  const day = PHASE_ASSESS_DAY[phase];
  const l = getLesson(day);
  const rng = mulberry32(seed);
  const acts = l.acts.length ? l.acts : mixedActs(l.spec);
  return shuffle(acts.flatMap(([a, n]) => makeQuestions(a, { pool: l.poolIds.map((id) => WORDS.find((w) => w.id === id)!).filter(Boolean), rng, p: l.spec.p, day }, n)), rng);
}

/** Final Day 100 assessment: every skill is tested, including production tasks (building, spelling, ordering). */
export function finalQuestions(seed = Date.now() % 100000): Q[] {
  const l = getLesson(100); const rng = mulberry32(seed);
  const pool = WORDS.filter((w) => ['cvc', 'dg', 'bl', 'me', 'vt'].some((t) => w.tags.includes(t)));
  const mk = (a: ActivityType, n: number, p = l.spec.p) => makeQuestions(a, { pool, rng, p, day: 100 }, n);
  return [
    ...mk('letter-name', 2, {}), ...mk('beginning-sound', 2), ...mk('ending-sound', 2), ...mk('missing-sound', 2), ...mk('sound-blending', 3), ...mk('phoneme-segmentation', 3),
    ...mk('build-cvc', 3), ...mk('digraph-recognition', 2), ...mk('missing-letter', 2), ...mk('listen-spell', 3), ...mk('sight-word', 3), ...mk('sentence-order', 3),
    ...mk('read-match', 2), ...mk('comprehension', 3), ...mk('speak-repeat', 2),
  ];
}
export const ASSESS_COUNT = DAYS.filter((d) => d.k === 'assess').length;
