# Audio guide

**Standard:** British English (RP) by default, with an American option in Settings.

## How audio is resolved
1. A recorded file listed in `content/audio-manifest.json` (a JSON array of `AudioAsset`: id, text, audioUrl, accent, type, ipa, verified).
2. For a phoneme with no recording: the example word on a synthetic voice, labelled.
3. A synthetic `en-GB` voice from the device, labelled "synthetic".
4. Otherwise the button says audio is unavailable. Nothing is faked.

Speech synthesis is **not** an accurate model of isolated phonemes; do not rely on it for them.

## What to record
`npm run audio-list` summarises; `npm run audio-list -- --csv` prints every id. Currently 739: 26 letter names, 44 phonemes (clean isolated sounds, no added "uh"), 432 words, 222 sentences, 15 stories. The in-app checklist is at `/#/audio` with CSV download.

## Add a recording
1. Record mono WAV/MP3, quiet room, same speaker and distance.
2. Save under `apps/phonics/public/audio/`, e.g. `audio/word-cat.mp3`.
3. Add `{ "id": "word:cat", "text": "cat", "audioUrl": "audio/word-cat.mp3", "accent": "British", "type": "word", "ipa": "kæt", "verified": true }` to `content/audio-manifest.json`. Only set `verified: true` for real recordings.
4. Rebuild. The checklist shows it as recorded.
