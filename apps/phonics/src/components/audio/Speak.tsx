import { useState } from 'react';
import { Turtle, Volume2 } from 'lucide-react';
import { audioUrl, playAudio, useVoice, type AudioKind, type PlayResult } from '@/engines/audio';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

/**
 * Listen / Slow buttons. Says plainly what it played: a recording, a synthetic voice, an example word (for isolated
 * sounds, which a synthetic voice cannot say accurately), or nothing at all.
 */
export function Speak({ text, kind, id, example, label, compact, className }: { text: string; kind: AudioKind; id?: string; example?: string; label?: string; compact?: boolean; className?: string }) {
  const { prefs, t } = useStore();
  const v = useVoice(prefs.accent);
  const [res, setRes] = useState<PlayResult | null>(null);
  const can = v.ok || !!audioUrl(id);
  const play = async (rate: number) => setRes(await playAudio({ text, kind, id, rate, accent: prefs.accent, exampleWord: example }));
  const what = label ?? text;
  if (!can) return <span role="note" className="text-sm font-semibold text-bad">{t('Audio is not available on this device.', 'এই ডিভাইসে audio পাওয়া যাচ্ছে না।')}</span>;
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-2 align-middle', className)}>
      <button type="button" className="btn btn-primary min-h-12 px-4" onClick={() => play(prefs.rate)} aria-label={`${t('Listen', 'শোনো')}: ${what}`}>
        <Volume2 className="h-5 w-5" aria-hidden /> {!compact && t('Listen', 'শোনো')}
      </button>
      <button type="button" className="btn btn-soft min-h-12 px-4" onClick={() => play(prefs.slowRate)} aria-label={`${t('Listen slowly', 'ধীরে শোনো')}: ${what}`}>
        <Turtle className="h-5 w-5" aria-hidden /> {!compact && t('Slow', 'ধীরে')}
      </button>
      {res === 'synthetic' && <span role="status" className="text-xs font-semibold text-mute">{t('Synthetic voice, not a recording.', 'Synthetic voice, রেকর্ডিং নয়।')}</span>}
      {res === 'example-word' && <span role="status" className="text-xs font-semibold text-orange">{t(`No recording of this sound yet. Playing the example word "${example}" instead.`, `এই sound-এর রেকর্ডিং এখনো নেই। এর বদলে উদাহরণ শব্দ "${example}" শোনানো হলো।`)}</span>}
      {res === 'unavailable' && <span role="status" className="text-xs font-semibold text-bad">{t('Nothing to play for this item.', 'এটার জন্য শোনানোর কিছু নেই।')}</span>}
    </span>
  );
}

export function WordChip({ id, ipa, bn, emoji, onClick }: { id: string; ipa: string; bn: string; emoji?: string; onClick?: () => void }) {
  return (
    <div className="card flex items-center gap-4 !p-4" onClick={onClick}>
      {emoji ? <span className="text-5xl" aria-hidden>{emoji}</span> : <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-soft text-2xl font-extrabold text-indigo" aria-hidden>{id[0]}</span>}
      <div className="min-w-0 flex-1">
        <p className="text-2xl font-extrabold leading-tight">{id}</p>
        <p className="text-sm font-semibold text-mute">/{ipa}/ · <span lang="bn">{bn}</span></p>
      </div>
      <Speak text={id} kind="word" id={`word:${id.toLowerCase()}`} compact label={id} />
    </div>
  );
}
