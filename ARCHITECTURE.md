# Architecture

Vite + React 19 + TypeScript + Tailwind + react-router (HashRouter). No backend.

- `src/curriculum/` data: types, sounds, words, sightwords, sentences, stories, days, lessons, guides, authored, audioList.
- `src/engines/` logic: `activities` (26 generators, `check`), `progress` (local state, mastery, export/import), `assessment` (placement, phase, final), `audio` (manifest → labelled synthetic).
- `src/components/` lesson cards, question views (6 formats), runner, audio and mic widgets.
- `src/pages/` the 19 pages plus the audio checklist.
- `src/lib/store.tsx` preferences, progress and `t(en, bn)`.
- Progress key in localStorage; the only network access is loading the site itself. The microphone uses the browser Web Speech API on explicit consent and nothing is recorded by the app.
- Tests: `npm test` (content integrity, activities, progress, mastery, assessment).
