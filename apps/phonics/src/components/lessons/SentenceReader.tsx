import { useState } from 'react';
import { BookOpenCheck, Square } from 'lucide-react';
import { playSequence, stopAudio } from '@/engines/audio';
import { useStore } from '@/lib/store';
import { Speak } from '@/components/audio/Speak';
import { cn } from '@/lib/utils';

/** A sentence with its Bangla meaning. "Read along" speaks it word by word and highlights each word as it is said. */
export function SentenceReader({ en, bn, big }: { en: string; bn: string; big?: boolean }) {
  const { t, prefs } = useStore();
  const words = en.split(' ');
  const [on, setOn] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const along = () => {
    setBusy(true);
    const r = playSequence(words, prefs.slowRate + 0.1, prefs.accent, (i) => setOn(i));
    if (r === 'unavailable') { setBusy(false); return; }
    const total = words.length * 900;
    setTimeout(() => { setOn(null); setBusy(false); }, total);
  };
  const stop = () => { stopAudio(); setOn(null); setBusy(false); };
  return (
    <div className="space-y-2 rounded-2xl bg-indigo-soft/60 p-4">
      <p className={cn('flex flex-wrap gap-x-2 gap-y-1 font-extrabold', big ? 'text-3xl' : 'text-2xl')} aria-label={en}>
        {words.map((w, i) => <span key={i} className={cn('rounded-lg px-1 transition', on === i && 'bg-sun-soft text-orange ring-2 ring-orange')}>{w}</span>)}
      </p>
      <p lang="bn" className="text-base font-semibold text-mute">{bn}</p>
      <div className="flex flex-wrap items-center gap-2">
        <Speak text={en} kind="sentence" id={`sentence:${en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`} label={en} />
        {!busy ? <button type="button" className="btn btn-soft" onClick={along}><BookOpenCheck className="h-5 w-5" aria-hidden /> {t('Read along', 'শব্দ ধরে পড়ো')}</button>
          : <button type="button" className="btn btn-soft" onClick={stop}><Square className="h-5 w-5" aria-hidden /> {t('Stop', 'থামো')}</button>}
      </div>
    </div>
  );
}
