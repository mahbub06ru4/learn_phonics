# SkillDev Phonics

**Learn Sounds. Read Words. Speak with Confidence.**
*শব্দের সঠিক ধ্বনি শিখি, ইংরেজি পড়ি ও আত্মবিশ্বাসের সাথে বলি!*

A 100-day interactive English phonics, reading, pronunciation and vocabulary program by SkillDev Academy, for Bangladeshi children aged 4–8 (and older beginners), their parents and teachers. Live at https://phonics.skilldev.org once DNS is set.

## What is in it
- 100 days in 5 phases, each with a lesson, practice and a Bangla teacher guide.
- 44 British English phonemes, 26 letters (name and sound kept apart), ~370 words with IPA and Bangla, 15 stories, 34+ sentences, sight words.
- 26 activity generators in six question formats (choice, pairs, sort, build, type, say). Mastery never rests on multiple choice alone.
- 12 games, placement test, weekly/phase/final assessments, progress report, printable worksheets and lesson plans, Teacher Mode with an answer-key toggle.
- No accounts, no trackers, no voice upload. Progress is stored in the browser and can be exported/imported as JSON.

## Honest status
- **No recorded audio yet.** The app uses a clearly labelled synthetic voice and never presents it as a recording. `npm run audio-list` prints the 739 assets to record. See AUDIO_GUIDE.md.
- Content is original AI-assisted drafting and needs review by a phonics teacher and a Bangla reviewer. 36 days have hand-written teaching content; the rest are generated from the same engine with that day's words.
- Pictures are emoji placeholders.

## Develop
```bash
cd apps/phonics
npm install
npm run dev        # http://localhost:5173
npm test           # content, progress and assessment tests
npm run build      # typecheck + production build
npm run deploy     # build into ../../docs with CNAME phonics.skilldev.org
```

Docs: CURRICULUM.md, TEACHER_GUIDE.md, AUDIO_GUIDE.md, CONTENT_GUIDELINES.md, DEPLOYMENT.md, ARCHITECTURE.md.
