# Content guidelines

- Original content only. No text, pictures or audio copied from published phonics programs.
- Words use dotted graphemes in `words.ts`, e.g. `sh.i.p`, with British IPA (`ʃɪp`), a Bangla meaning, an emoji and tags (`cvc`, `dg`, `bl`, `me`, `vt`, `voc`).
- Never spell English sounds in Bangla script. Bangla is for explanations.
- Keep child text short, concrete and kind. No scary or age-inappropriate topics.
- Teaching text should name common Bangla-speaker mix-ups (ত/থ for /θ/, ভ/ফ, ও/v/w etc.).

## Add a word
Append to `WORDS` in `src/curriculum/words.ts` with graphemes, IPA, bn, emoji, cat, tags. `npm test` checks that graphemes match the IPA phoneme count.
## Add a phoneme / letter
`src/curriculum/sounds.ts` (`PHONEMES`, `LETTERS`).
## Add a story
`src/curriculum/stories.ts`: id, day, bilingual title, lines (en/bn), ≥3 questions.
## Add a sentence or sight word
`sentences.ts`, `sightwords.ts`.
## Add a worksheet
Worksheets are generated per day. Change the day's params or `authored.ts`.
## Add an authored lesson
Add an entry to `AUTHORED` in `authored.ts` (cards, script, mistakes, main, materials, extra).
