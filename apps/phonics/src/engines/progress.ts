import { SKILLS, type Skill } from '@/curriculum/types';
import type { Q } from './activities';

// All learning data stays in this browser (localStorage). Nothing is sent anywhere and there are no accounts.
export interface SkillStat { n: number; ok: number; pn: number; pok: number; teacher: boolean; last: number }
export interface LessonRec { done: boolean; best: number; stars: number; tries: number; lastAt: number }
export interface AssessRec { id: string; kind: 'placement' | 'weekly' | 'phase' | 'final'; phase?: number; at: number; score: number; max: number; bySkill: Record<string, [number, number]> }
export interface State {
  v: 1; level: 'A' | 'B' | 'C' | null; placed: boolean;
  lessons: Record<number, LessonRec>; skills: Record<string, SkillStat>;
  dates: string[]; xp: number; assessments: AssessRec[]; checklists: Record<number, boolean[]>; stories: Record<string, number>;
  wrong: Record<string, number>;
}

const KEY = 'skilldev-phonics:progress:v1';
export const emptyState = (): State => ({ v: 1, level: null, placed: false, lessons: {}, skills: {}, dates: [], xp: 0, assessments: [], checklists: {}, stories: {}, wrong: {} });

export function load(): State {
  try { const r = localStorage.getItem(KEY); return r ? { ...emptyState(), ...JSON.parse(r) } : emptyState(); } catch { return emptyState(); }
}
export function save(s: State): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked: progress just is not kept */ } }
export const reset = () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } };

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const touch = (s: State) => { const t = today(); if (!s.dates.includes(t)) s.dates = [...s.dates, t].slice(-400); };

const PRACTICAL: Q['fmt'][] = ['build', 'type', 'sort', 'pairs'];

export function recordAnswer(s: State, q: Q, correct: boolean): State {
  const n = structuredClone(s); touch(n);
  const st = n.skills[q.skill] ?? { n: 0, ok: 0, pn: 0, pok: 0, teacher: false, last: 0 };
  st.n++; if (correct) st.ok++;
  if (PRACTICAL.includes(q.fmt)) { st.pn++; if (correct) st.pok++; }
  st.last = Date.now(); n.skills[q.skill] = st;
  if (correct) n.xp += 10; else n.wrong[q.skill] = (n.wrong[q.skill] ?? 0) + 1;
  return n;
}

export function completeLesson(s: State, day: number, score: number, max: number): State {
  const n = structuredClone(s); touch(n);
  const pct = max ? score / max : 0; const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
  const prev = n.lessons[day];
  n.lessons[day] = { done: true, best: Math.max(prev?.best ?? 0, Math.round(pct * 100)), stars: Math.max(prev?.stars ?? 0, stars), tries: (prev?.tries ?? 0) + 1, lastAt: Date.now() };
  if (!prev?.done) n.xp += 50;
  return n;
}

export const lessonsDone = (s: State) => Object.entries(s.lessons).filter(([, v]) => v.done).map(([k]) => Number(k)).sort((a, b) => a - b);
export const nextDay = (s: State): number => { const d = new Set(lessonsDone(s)); for (let i = 1; i <= 100; i++) if (!d.has(i)) return i; return 100; };
export const totalStars = (s: State) => Object.values(s.lessons).reduce((a, l) => a + l.stars, 0);

export function streak(s: State, now = new Date()): number {
  const set = new Set(s.dates); let n = 0; const d = new Date(now);
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  while (set.has(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export type Mastery = 'new' | 'practising' | 'secure' | 'mastered';
export interface SkillView { id: Skill; en: string; bn: string; n: number; acc: number; practical: number; teacher: boolean; level: Mastery }

/**
 * A skill is "mastered" only when the learner has: at least 10 answers at 80% or better, AND practical evidence
 * (at least 3 build/type/sort/pair tasks at 75% or better) or a teacher's confirmation. Passing multiple-choice
 * questions alone only reaches "secure".
 */
export function skillView(s: State, id: Skill): SkillView {
  const meta = SKILLS.find((x) => x.id === id)!; const st = s.skills[id];
  const n = st?.n ?? 0; const acc = n ? st!.ok / n : 0; const pacc = st && st.pn ? st.pok / st.pn : 0;
  const teacher = !!st?.teacher;
  let level: Mastery = 'new';
  if (n > 0) level = 'practising';
  if (n >= 10 && acc >= 0.8) level = 'secure';
  if (level === 'secure' && ((st!.pn >= 3 && pacc >= 0.75) || teacher)) level = 'mastered';
  return { id, en: meta.en, bn: meta.bn, n, acc, practical: st?.pn ?? 0, teacher, level };
}
export const allSkills = (s: State): SkillView[] => SKILLS.map((x) => skillView(s, x.id));

export function setTeacherConfirmed(s: State, id: Skill, on: boolean): State {
  const n = structuredClone(s);
  const st = n.skills[id] ?? { n: 0, ok: 0, pn: 0, pok: 0, teacher: false, last: 0 };
  st.teacher = on; n.skills[id] = st; return n;
}

export function recordAssessment(s: State, rec: Omit<AssessRec, 'id' | 'at'>): State {
  const n = structuredClone(s); touch(n);
  n.assessments = [...n.assessments, { ...rec, id: `${rec.kind}-${Date.now()}`, at: Date.now() }].slice(-100);
  n.xp += 30;
  return n;
}

export function setChecklist(s: State, day: number, i: number, on: boolean): State {
  const n = structuredClone(s); const arr = n.checklists[day] ?? [false, false, false, false, false]; arr[i] = on; n.checklists[day] = arr; return n;
}
export function markStory(s: State, id: string): State { const n = structuredClone(s); n.stories[id] = (n.stories[id] ?? 0) + 1; touch(n); return n; }
export function setLevel(s: State, level: State['level'], placed = s.placed): State { return { ...s, level, placed }; }

/** Skills to revise: practised, but under 70% accuracy, or answered wrongly most recently. Weakest first. */
export function revisionSkills(s: State): SkillView[] {
  return allSkills(s).filter((v) => v.n >= 3 && v.acc < 0.7).sort((a, b) => a.acc - b.acc);
}

export interface Achievement { id: string; en: string; bn: string; icon: string; got: boolean }
export function achievements(s: State): Achievement[] {
  const done = lessonsDone(s).length; const sk = allSkills(s);
  const phaseDone = (from: number, to: number) => { const d = new Set(lessonsDone(s)); for (let i = from; i <= to; i++) if (!d.has(i)) return false; return true; };
  const A = (id: string, en: string, bn: string, icon: string, got: boolean): Achievement => ({ id, en, bn, icon, got });
  return [
    A('first', 'First lesson done', 'প্রথম পাঠ শেষ', '🌱', done >= 1), A('ten', '10 lessons done', '১০টি পাঠ শেষ', '🌟', done >= 10),
    A('fifty', '50 lessons done', '৫০টি পাঠ শেষ', '🏅', done >= 50), A('hundred', 'All 100 days done', '১০০ দিন সম্পূর্ণ', '🎓', done >= 100),
    A('streak3', '3-day streak', '৩ দিনের ধারা', '🔥', streak(s) >= 3), A('streak7', '7-day streak', '৭ দিনের ধারা', '🚀', streak(s) >= 7),
    A('p1', 'Phase 1 complete', 'প্রথম ধাপ সম্পূর্ণ', '🔤', phaseDone(1, 15)), A('p2', 'Phase 2 complete', 'দ্বিতীয় ধাপ সম্পূর্ণ', '🧩', phaseDone(16, 30)),
    A('p3', 'Phase 3 complete', 'তৃতীয় ধাপ সম্পূর্ণ', '🎯', phaseDone(31, 50)), A('p4', 'Phase 4 complete', 'চতুর্থ ধাপ সম্পূর্ণ', '📘', phaseDone(51, 75)),
    A('p5', 'Phase 5 complete', 'পঞ্চম ধাপ সম্পূর্ণ', '🏆', phaseDone(76, 100)),
    A('skill', 'First skill mastered', 'প্রথম skill আয়ত্ত', '💎', sk.some((x) => x.level === 'mastered')),
    A('stories', 'Read 5 stories', '৫টি গল্প পড়া', '📚', Object.keys(s.stories).length >= 5),
  ];
}

export function exportJson(s: State): string { return JSON.stringify({ app: 'skilldev-phonics', version: 1, exportedAt: new Date().toISOString(), state: s }, null, 2); }
export function parseImport(text: string): { state?: State; error?: string } {
  let d: unknown; try { d = JSON.parse(text); } catch { return { error: 'This is not a valid JSON file.' }; }
  const o = d as { app?: string; version?: number; state?: Partial<State> };
  if (!o || o.app !== 'skilldev-phonics') return { error: 'This file is not a SkillDev Phonics backup.' };
  if (o.version !== 1 || !o.state || typeof o.state !== 'object') return { error: 'Unsupported backup version.' };
  const st = o.state;
  if (typeof st.lessons !== 'object' || typeof st.skills !== 'object' || !Array.isArray(st.dates) || !Array.isArray(st.assessments)) return { error: 'The backup is missing progress data.' };
  return { state: { ...emptyState(), ...st } as State };
}
