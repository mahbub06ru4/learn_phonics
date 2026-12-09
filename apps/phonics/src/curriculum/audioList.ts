import { LETTERS, PHONEMES } from './sounds';
import { WORDS } from './words';
import { SIGHT_WORDS } from './sightwords';
import { STORIES } from './stories';
import { SENTENCES } from './sentences';
import { DAYS } from './days';
import { audioId, type AudioKind } from '@/engines/audio';

export interface Required { id: string; text: string; type: AudioKind; ipa?: string }

/** Every audio asset the course needs recorded. The checklist page and `npm run audio-list` read this. */
export function requiredAudio(): Required[] {
  const out = new Map<string, Required>();
  const add = (r: Required) => { if (!out.has(r.id)) out.set(r.id, r); };
  LETTERS.forEach((l) => add({ id: audioId.letter(l.lower), text: l.name, type: 'letter-name', ipa: l.nameIpa }));
  PHONEMES.forEach((p) => add({ id: audioId.phoneme(p.ipa), text: `/${p.ipa}/ as in ${p.examples[0]}`, type: 'phoneme', ipa: p.ipa }));
  WORDS.forEach((w) => add({ id: audioId.word(w.id), text: w.id, type: 'word', ipa: w.ipa }));
  SIGHT_WORDS.forEach((w) => { add({ id: audioId.word(w.id), text: w.id, type: 'word', ipa: w.ipa }); add({ id: audioId.sentence(w.example), text: w.example, type: 'sentence' }); });
  SENTENCES.forEach(([e]) => add({ id: audioId.sentence(e), text: e, type: 'sentence' }));
  DAYS.forEach((d) => d.p.sen?.forEach(([e]) => add({ id: audioId.sentence(e), text: e, type: 'sentence' })));
  STORIES.forEach((s) => { add({ id: audioId.story(s.id), text: s.lines.map((l) => l.en).join(' '), type: 'story' }); s.lines.forEach((l) => add({ id: audioId.sentence(l.en), text: l.en, type: 'sentence' })); });
  DAYS.forEach((d) => d.p.morph?.forEach(([b, x]) => { add({ id: audioId.word(b), text: b, type: 'word' }); add({ id: audioId.word(x), text: x, type: 'word' }); }));
  DAYS.forEach((d) => d.p.silent?.forEach(([w]) => add({ id: audioId.word(w), text: w, type: 'word' })));
  return [...out.values()];
}
