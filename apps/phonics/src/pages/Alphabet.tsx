import { useState } from 'react';
import { LETTERS } from '@/curriculum/sounds';
import { CardView } from '@/components/lessons/Cards';
import { DAYS } from '@/curriculum/days';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function Alphabet() {
  const { t } = useStore();
  const [sel, setSel] = useState('a'); const [upper, setUpper] = useState(true);
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('Alphabet explorer', 'বর্ণমালা explorer')}</h1>
      <p className="font-semibold text-mute">{t('Tap a letter. Each letter has a NAME and usually a SOUND. They are different.', 'একটি অক্ষরে ট্যাপ করো। প্রতিটি অক্ষরের একটি নাম আছে এবং সাধারণত একটি ধ্বনিও আছে। দুটি আলাদা।')}</p>
      <button type="button" className="btn btn-soft" onClick={() => setUpper(!upper)}>{upper ? t('Show small letters', 'ছোট হাতের অক্ষর দেখাও') : t('Show capital letters', 'বড় হাতের অক্ষর দেখাও')}</button>
      <div className="grid grid-cols-7 gap-2 sm:grid-cols-9 lg:grid-cols-13" role="group" aria-label={t('Letters', 'অক্ষর')}>
        {LETTERS.map((l) => (
          <button key={l.lower} type="button" onClick={() => setSel(l.lower)} aria-pressed={sel === l.lower}
            className={cn('tile aspect-square !text-3xl', l.vowel && 'border-orange', sel === l.lower && 'border-indigo bg-indigo-soft')}>{upper ? l.upper : l.lower}</button>
        ))}
      </div>
      <p className="text-sm font-semibold text-mute"><span className="mr-1 inline-block h-3 w-3 rounded border-2 border-orange align-middle" /> {t('Vowels have an orange border.', 'Vowel-এর বর্ডার কমলা।')}</p>
      <CardView c={{ kind: 'letters', letters: [sel] }} spec={DAYS[0]} />
    </div>
  );
}
