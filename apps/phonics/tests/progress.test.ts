import { describe, expect, it } from 'vitest';
import { exportJson, parseImport, recordAnswer, skillView, load } from '@/engines/progress';
import { placeLearner, placementQuestions, finalQuestions } from '@/engines/assessment';
import { check } from '@/engines/activities';

describe('progress and mastery', () => {
  it('multiple choice alone never reaches mastered', () => {
    let s = load();
    const q = { id: 'x', activity: 'beginning-sound', skill: 'phonemic', fmt: 'choice', production: false } as never;
    for (let i = 0; i < 20; i++) s = recordAnswer(s, q, true);
    expect(skillView(s, 'phonemic').level).not.toBe('mastered');
  });
  it('export round-trips and rejects junk', () => {
    const s = load();
    expect(parseImport(exportJson(s)).error).toBeUndefined();
    expect(parseImport('{"nope":1}').error).toBeTruthy();
    expect(parseImport('not json').error).toBeTruthy();
  });
});

describe('assessment', () => {
  it('placement and final produce answerable questions', () => {
    for (const q of [...placementQuestions(3), ...finalQuestions(3)]) expect(q.prompt.en.length).toBeGreaterThan(0);
    expect(placementQuestions(3).length).toBeGreaterThanOrEqual(15);
  });
  it('all-wrong placement starts at day 1; all-right starts later', () => {
    const qs = placementQuestions(5);
    expect(placeLearner(qs, qs.map(() => false)).startDay).toBe(1);
    expect(placeLearner(qs, qs.map(() => true)).startDay).toBeGreaterThan(1);
  });
  it('check rejects wrong choice answers', () => {
    const q = placementQuestions(1).find((x) => x.fmt === 'choice')!;
    expect(check(q, { fmt: 'choice', value: q.answer })).toBe(true);
    expect(check(q, { fmt: 'choice', value: '__wrong__' })).toBe(false);
  });
});
