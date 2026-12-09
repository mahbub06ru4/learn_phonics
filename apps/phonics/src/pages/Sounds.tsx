import { useState } from 'react';
import { PHONEMES } from '@/curriculum/sounds';
import { CardView } from '@/components/lessons/Cards';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { WORD_MAP } from '@/curriculum/words';
import { DAYS } from '@/curriculum/days';

const KINDS = [['consonant', 'Consonants', 'Consonant'], ['short-vowel', 'Short vowels', 'Short vowel'], ['long-vowel', 'Long vowels', 'Long vowel'], ['diphthong', 'Diphthongs', 'Diphthong']] as const;

export default function Sounds() {
  const { t } = useStore();
  const [k, setK] = useState<(typeof KINDS)[number][0]>('consonant');
  const list = PHONEMES.filter((p) => p.kind === k);
  const dummy = DAYS[0];
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('Phonics sound library', 'Phonics sound library')}</h1>
      <p className="max-w-3xl font-semibold text-mute">{t('The 44 sounds (phonemes) of British English. Each is shown with how to make it, a Bangla note about common mix-ups, and example words. A synthetic voice cannot say an isolated sound accurately, so the sound button plays an example word until recordings are added.', 'British ইংরেজির ৪৪টি ধ্বনি (phoneme)। প্রতিটির সাথে কীভাবে উচ্চারণ করতে হয়, সাধারণ ভুলের বাংলা নোট ও উদাহরণ শব্দ আছে। synthetic voice আলাদা ধ্বনি সঠিকভাবে বলতে পারে না, তাই রেকর্ডিং আসার আগে sound বোতাম একটি উদাহরণ শব্দ বাজায়।')}</p>
      <div className="flex flex-wrap gap-2" role="tablist">{KINDS.map(([id, en, bn]) => <button key={id} role="tab" aria-selected={k === id} type="button" onClick={() => setK(id)} className={cn('btn min-h-11', k === id ? 'btn-primary' : 'btn-soft')}>{t(en, bn)} ({PHONEMES.filter((p) => p.kind === id).length})</button>)}</div>
      <CardView c={{ kind: 'sounds', ids: list.map((p) => p.id) }} spec={dummy} />
      <p className="text-sm font-semibold text-mute">{list.length} {t('sounds shown.', 'টি ধ্বনি।')} {t('Example words:', 'উদাহরণ শব্দ:')} {list.flatMap((p) => p.examples).filter((e) => WORD_MAP.has(e)).slice(0, 0).join('')}</p>
    </div>
  );
}
