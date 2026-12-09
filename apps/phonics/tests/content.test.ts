import { describe, expect, it } from 'vitest';
import { WORDS, WORD_MAP } from '@/curriculum/words';
import { LETTERS, PHONEMES, splitIpa } from '@/curriculum/sounds';
import { STORIES } from '@/curriculum/stories';
import { SIGHT_WORDS } from '@/curriculum/sightwords';
import { DAYS } from '@/curriculum/days';
import { ALL_LESSONS, getLesson, practiceFor, AUTHORED_COUNT } from '@/curriculum/lessons';
import { ACTIVITY_IDS, check, type Q } from '@/engines/activities';

describe('words', () => {
  it('has at least 200 categorised entries with unique ids', () => {
    expect(WORDS.length).toBeGreaterThanOrEqual(200);
    expect(new Set(WORDS.map((w) => w.id)).size).toBe(WORDS.length);
    for (const w of WORDS) { expect(w.cat, w.id).toBeTruthy(); expect(w.bn, w.id).toMatch(/[ঀ-৿]/); }
  });
  it('splits every IPA string into known phonemes', () => {
    const bad = WORDS.filter((w) => !splitIpa(w.ipa)).map((w) => `${w.id} /${w.ipa}/`);
    expect(bad).toEqual([]);
  });
  it('graphemes spell the word and match the sound count (except magic-e and voc words)', () => {
    const spell = WORDS.filter((w) => w.g.replace(/\./g, '') !== w.id).map((w) => w.id);
    expect(spell).toEqual([]);
    const bad = WORDS.filter((w) => !w.tags.includes('me') && !w.tags.includes('voc') && w.g.split('.').length !== splitIpa(w.ipa)!.length).map((w) => `${w.g} /${w.ipa}/`);
    expect(bad).toEqual([]);
  });
  it('letter keywords exist', () => {
    for (const l of LETTERS) for (const k of l.keyword) expect(WORD_MAP.has(k), `${l.upper}: ${k}`).toBe(true);
  });
});

describe('sounds', () => {
  it('has the 44 British English phonemes', () => { expect(PHONEMES.length).toBe(44); });
  it('phoneme examples exist', () => {
    for (const p of PHONEMES) for (const e of p.examples) expect(WORD_MAP.has(e), `${p.ipa}: ${e}`).toBe(true);
  });
});

describe('stories and sight words', () => {
  it('has at least 15 stories whose answers are among the options', () => {
    expect(STORIES.length).toBeGreaterThanOrEqual(15);
    for (const s of STORIES) { expect(s.questions.length).toBeGreaterThanOrEqual(2); for (const q of s.questions) expect(q.options, s.id).toContain(q.answer); }
  });
  it('has sight words in each set', () => { for (const set of [1, 2, 3, 'tricky'] as const) expect(SIGHT_WORDS.filter((w) => w.set === set).length).toBeGreaterThanOrEqual(8); });
});

function valid(q: Q) {
  expect(q.prompt.en && q.prompt.bn, q.id).toBeTruthy();
  expect(q.hint.bn && q.explain.bn, q.id).toBeTruthy();
  if (q.fmt === 'choice') { expect(q.options!.length, q.id).toBeGreaterThanOrEqual(2); expect(q.options!.map((o) => o.id), q.id).toContain(q.answer); expect(new Set(q.options!.map((o) => o.id)).size, q.id).toBe(q.options!.length); }
  if (q.fmt === 'build') { expect(q.target!.every((t) => q.tiles!.includes(t)), q.id).toBe(true); expect(q.tiles!.length, q.id).toBeGreaterThanOrEqual(q.target!.length); }
  if (q.fmt === 'sort') { expect(Object.values(q.map!).every((b) => q.buckets!.some((x) => x.id === b)), q.id).toBe(true); expect(q.buckets!.length).toBeGreaterThanOrEqual(2); expect(q.items!.length).toBeGreaterThanOrEqual(3); }
  if (q.fmt === 'pairs') expect(q.pairs!.length, q.id).toBeGreaterThanOrEqual(3);
}

describe('curriculum', () => {
  it('has 100 consecutive days in five phases', () => {
    expect(DAYS.map((d) => d.d)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
    expect(new Set(ALL_LESSONS().map((l) => l.phase))).toEqual(new Set([1, 2, 3, 4, 5]));
  });
  it('has titles in both languages and unique titles', () => {
    expect(new Set(DAYS.map((d) => d.t.en)).size).toBe(100);
    for (const d of DAYS) { expect(d.t.bn).toMatch(/[ঀ-৿]|[A-Za-z]/); expect(d.x.en.length).toBeGreaterThan(20); }
  });
  it('has at least 30 hand-authored lessons', () => { expect(AUTHORED_COUNT()).toBeGreaterThanOrEqual(30); });
  it('every day plays: valid practice questions, and a complete teacher guide', () => {
    let total = 0;
    for (const l of ALL_LESSONS()) {
      const qs = practiceFor(l.day);
      expect(qs.length, `day ${l.day}`).toBeGreaterThanOrEqual(6);
      total += qs.length; qs.forEach(valid);
      expect(l.guide.script.length, `day ${l.day} script`).toBeGreaterThanOrEqual(5);
      expect(l.guide.questions.length, `day ${l.day} questions`).toBeGreaterThanOrEqual(5);
      expect(l.guide.homework.length).toBeGreaterThanOrEqual(2); expect(l.guide.checklist.length).toBe(5);
      expect(l.cards.length).toBeGreaterThanOrEqual(2);
    }
    expect(total).toBeGreaterThanOrEqual(100);
  });
  it('different seeds give different questions', () => {
    const a = practiceFor(21, 1).map((q) => q.id.split(':').slice(1, 2).join()); const b = practiceFor(21, 2).map((q) => q.id.split(':').slice(1, 2).join());
    expect(a.join()).not.toBe(b.join());
  });
  it('sample lessons 1, 7, 19, 32, 65 have their required parts', () => {
    expect(getLesson(1).cards.some((c) => c.kind === 'words')).toBe(true);
    expect(practiceFor(1).some((q) => q.activity === 'match-letter-sound')).toBe(true);
    expect(practiceFor(7).some((q) => q.activity === 'beginning-sound')).toBe(true);
    expect(getLesson(19).cards.some((c) => c.kind === 'blend')).toBe(true);
    expect(getLesson(32).cards.some((c) => c.kind === 'compare')).toBe(true);
    expect(getLesson(65).cards.some((c) => c.kind === 'sentences')).toBe(true);
    expect(practiceFor(65).filter((q) => q.activity === 'comprehension').length).toBeGreaterThanOrEqual(2);
  });
});

describe('activities', () => {
  it('has at least 20 templates and each can be answered correctly', () => {
    expect(ACTIVITY_IDS.length).toBeGreaterThanOrEqual(20);
    const seen = new Set<string>();
    for (let d = 1; d <= 100; d++) for (const q of practiceFor(d)) {
      seen.add(q.activity);
      const r = q.fmt === 'choice' ? { fmt: 'choice' as const, value: q.answer } : q.fmt === 'type' ? { fmt: 'type' as const, value: q.answer }
        : q.fmt === 'build' ? { fmt: 'build' as const, value: q.target! } : q.fmt === 'sort' ? { fmt: 'sort' as const, value: q.map! }
        : q.fmt === 'pairs' ? { fmt: 'pairs' as const, mistakes: 0 } : { fmt: 'say' as const, ok: true };
      expect(check(q, r), q.id).toBe(true);
    }
    expect([...seen].sort()).toEqual([...ACTIVITY_IDS].sort());
  });
});
