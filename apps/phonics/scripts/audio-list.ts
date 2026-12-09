// Prints the audio assets the course needs, marking which are already in content/audio-manifest.json.
import { readFileSync } from 'node:fs';
import { requiredAudio } from '../src/curriculum/audioList';

const m = JSON.parse(readFileSync(new URL('../content/audio-manifest.json', import.meta.url), 'utf8')) as { id: string }[];
const have = new Set(m.map((a) => a.id));
const all = requiredAudio();
const by = new Map<string, number>();
all.forEach((r) => by.set(r.type, (by.get(r.type) ?? 0) + 1));
console.log(`Required audio assets: ${all.length} (recorded: ${all.filter((r) => have.has(r.id)).length})`);
by.forEach((n, t) => console.log(`  ${t}: ${n}`));
if (process.argv.includes('--csv')) { console.log('id,type,text,ipa,status'); all.forEach((r) => console.log([r.id, r.type, JSON.stringify(r.text), r.ipa ?? '', have.has(r.id) ? 'recorded' : 'needed'].join(','))); }
