# Curriculum

| Phase | Days | Focus |
|---|---|---|
| 1 | 1–15 | Listening, alphabet names and sounds, beginning sounds |
| 2 | 16–30 | Blending, segmenting, CVC words (a, e, i, o, u), first stories |
| 3 | 31–50 | Digraphs (sh, ch, th, wh, ck, ng), blends, sight words |
| 4 | 51–75 | Magic e, vowel teams, silent letters, sentence reading |
| 5 | 76–100 | Fluency, stories, comprehension, speaking, final assessment |

Assessment days: 15, 30, 50, 75 (phase), 99/100 (final). Exact day titles and Bangla titles live in `src/curriculum/days.ts`.

## Levels
A Little Learners (4–5, start Day 1), B Junior Readers (5–7, Day 16), C Confident Readers (7–9+, Day 51). Ages are a guide; the placement check recommends a start day (1, 16, 31 or 51).

## How a day is made
`DaySpec` (kind, title, concept, params) → `getLesson(day)` builds cards, a practice plan and a teacher guide → `practiceFor(day, seed)` generates questions from that day's words. 36 days add hand-written cards, script and questions in `authored.ts`.

## Mastery rule
A skill is *mastered* with ≥10 answers at ≥80% **and** ≥3 practical tasks (build, type, sort, pairs, say) at ≥75%, or a teacher's confirmation. Otherwise it is *secure* or *practising*.

## Update the curriculum
Edit `days.ts` (titles, params) and re-run `npm test`: tests require 100 days, ≥6 valid questions per day and complete teacher guides.
