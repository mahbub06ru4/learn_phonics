import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as P from '@/engines/progress';
import type { Q } from '@/engines/activities';
import type { Skill } from '@/curriculum/types';
import type { Accent } from '@/engines/audio';

export interface Prefs { lang: 'bn' | 'en'; accent: Accent; rate: number; slowRate: number; largeText: boolean; reduceMotion: boolean; autoplay: boolean }
const DEFAULTS: Prefs = { lang: 'bn', accent: 'british', rate: 0.9, slowRate: 0.55, largeText: false, reduceMotion: false, autoplay: true };
const PKEY = 'skilldev-phonics:prefs:v1';
const loadPrefs = (): Prefs => { try { const r = localStorage.getItem(PKEY); return r ? { ...DEFAULTS, ...JSON.parse(r) } : DEFAULTS; } catch { return DEFAULTS; } };

interface Ctx {
  prefs: Prefs; setPrefs: (p: Partial<Prefs>) => void;
  state: P.State; answer: (q: Q, correct: boolean) => void; finishLesson: (day: number, score: number, max: number) => void;
  finishAssessment: (r: Omit<P.AssessRec, 'id' | 'at'>) => void; setChecklist: (day: number, i: number, on: boolean) => void;
  confirmSkill: (id: Skill, on: boolean) => void; readStory: (id: string) => void; chooseLevel: (l: P.State['level'], placed?: boolean) => void;
  replaceState: (s: P.State) => void; resetAll: () => void;
  /** Pick the English or Bangla side of a bilingual pair. */
  t: (en: string, bn: string) => string; bi: (b: { en: string; bn: string }) => string;
}
const C = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [prefs, setP] = useState<Prefs>(loadPrefs);
  const [state, setS] = useState<P.State>(P.load);
  const setPrefs = useCallback((p: Partial<Prefs>) => setP((o) => { const n = { ...o, ...p }; try { localStorage.setItem(PKEY, JSON.stringify(n)); } catch { /* ignore */ } return n; }), []);
  const upd = useCallback((f: (s: P.State) => P.State) => setS((o) => { const n = f(o); P.save(n); return n; }), []);
  useEffect(() => {
    const r = document.documentElement;
    r.classList.toggle('large-text', prefs.largeText); r.classList.toggle('reduce-motion', prefs.reduceMotion); r.lang = prefs.lang === 'bn' ? 'bn' : 'en';
  }, [prefs.largeText, prefs.reduceMotion, prefs.lang]);
  const value = useMemo<Ctx>(() => ({
    prefs, setPrefs, state,
    answer: (q, ok) => upd((s) => P.recordAnswer(s, q, ok)),
    finishLesson: (d, sc, m) => upd((s) => P.completeLesson(s, d, sc, m)),
    finishAssessment: (r) => upd((s) => P.recordAssessment(s, r)),
    setChecklist: (d, i, on) => upd((s) => P.setChecklist(s, d, i, on)),
    confirmSkill: (id, on) => upd((s) => P.setTeacherConfirmed(s, id, on)),
    readStory: (id) => upd((s) => P.markStory(s, id)),
    chooseLevel: (l, placed) => upd((s) => P.setLevel(s, l, placed)),
    replaceState: (s) => upd(() => s), resetAll: () => { P.reset(); setS(P.emptyState()); },
    t: (en, bn) => (prefs.lang === 'bn' ? bn : en), bi: (b) => (prefs.lang === 'bn' ? b.bn : b.en),
  }), [prefs, state, setPrefs, upd]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useStore(): Ctx { const c = useContext(C); if (!c) throw new Error('StoreProvider missing'); return c; }
