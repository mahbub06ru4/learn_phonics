import { useEffect, useState } from 'react';
import manifest from '../../content/audio-manifest.json';

// Audio resolution order: (1) a recorded file listed in the manifest; (2) for isolated phonemes, the example word on the
// synthetic voice (a browser voice cannot say an isolated sound accurately, so it never fakes one); (3) a labelled
// synthetic voice (en-GB first); (4) an explicit "unavailable" result. Nothing is ever presented as a native recording
// unless it is a manifest file marked verified.

export type AudioKind = 'phoneme' | 'letter-name' | 'word' | 'sentence' | 'story';
export interface AudioAsset {
  id: string;
  text: string;
  audioUrl: string;
  accent: 'British' | 'American';
  type: AudioKind;
  ipa?: string;
  verified: boolean;
}
export type PlayResult = 'file' | 'synthetic' | 'example-word' | 'unavailable';

const assets = new Map((manifest as AudioAsset[]).map((a) => [a.id, a]));
export const audioUrl = (id?: string | null): string | null => {
  const a = id ? assets.get(id) : undefined;
  return a ? `${import.meta.env.BASE_URL}${a.audioUrl}` : null;
};
export const recordedCount = () => assets.size;

export const audioId = {
  word: (w: string) => `word:${w.toLowerCase()}`,
  letter: (l: string) => `letter:${l.toLowerCase()}`,
  phoneme: (p: string) => `phoneme:${p}`,
  sentence: (s: string) => `sentence:${s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  story: (s: string) => `story:${s}`,
};

export type Accent = 'british' | 'american';
const synth = () => (typeof window !== 'undefined' ? window.speechSynthesis : undefined);

export function pickVoice(accent: Accent = 'british'): SpeechSynthesisVoice | undefined {
  const vs = synth()?.getVoices() ?? [];
  const want = accent === 'british' ? /^en[-_]GB/i : /^en[-_]US/i;
  return vs.find((v) => want.test(v.lang)) ?? vs.find((v) => /^en/i.test(v.lang));
}

export function useVoice(accent: Accent): { ok: boolean; exact: boolean } {
  const read = () => { const v = pickVoice(accent); return { ok: !!v, exact: !!v && (accent === 'british' ? /^en[-_]GB/i : /^en[-_]US/i).test(v.lang) }; };
  const [s, setS] = useState(read);
  useEffect(() => {
    const y = synth();
    if (!y) return;
    const on = () => setS(read());
    on();
    y.addEventListener?.('voiceschanged', on);
    return () => y.removeEventListener?.('voiceschanged', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accent]);
  return s;
}

let current: HTMLAudioElement | undefined;
export function stopAudio() { current?.pause(); current = undefined; synth()?.cancel(); }

export interface PlayOpts { text: string; id?: string; kind: AudioKind; rate?: number; accent?: Accent; /** word to say instead when kind is phoneme and no recording exists */ exampleWord?: string }

function speak(text: string, rate: number, accent: Accent): PlayResult {
  const s = synth(); const v = pickVoice(accent);
  if (!s || !v) return 'unavailable';
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = rate;
  s.speak(u);
  return 'synthetic';
}

export async function playAudio(o: PlayOpts): Promise<PlayResult> {
  stopAudio();
  const rate = o.rate ?? 1; const accent = o.accent ?? 'british';
  const url = audioUrl(o.id);
  if (url) {
    const el = new Audio(url); current = el; el.playbackRate = rate;
    (el as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    try { await el.play(); return 'file'; } catch { /* fall through */ }
  }
  if (o.kind === 'phoneme') {
    if (!o.exampleWord) return 'unavailable';
    const r = speak(o.exampleWord, Math.min(rate, 0.7), accent);
    return r === 'synthetic' ? 'example-word' : r;
  }
  return speak(o.text, rate, accent);
}

/** Say several lines one after another on the synthetic voice (used for reading a story or sentence word by word). */
export function playSequence(texts: string[], rate = 1, accent: Accent = 'british', onEach?: (i: number) => void): PlayResult {
  stopAudio();
  const s = synth(); const v = pickVoice(accent);
  if (!s || !v) return 'unavailable';
  texts.forEach((t, i) => {
    const u = new SpeechSynthesisUtterance(t);
    u.voice = v; u.lang = v.lang; u.rate = rate;
    if (onEach) u.onstart = () => onEach(i);
    s.speak(u);
  });
  return 'synthetic';
}

/** Spoken form of a letter name for the synthetic voice (a bare "A" would be read as the word "a"). */
export const LETTER_SPOKEN: Record<string, string> = {
  a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'jee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'el', m: 'em',
  n: 'en', o: 'oh', p: 'pee', q: 'queue', r: 'are', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double you', x: 'ex', y: 'why', z: 'zed',
};
