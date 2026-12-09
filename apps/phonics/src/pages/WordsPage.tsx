import { useMemo, useState } from 'react';
import { WORDS } from '@/curriculum/words';
import { WordChip } from '@/components/audio/Speak';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const CATS = ['all', 'animals', 'family', 'body', 'colours', 'numbers', 'school', 'food', 'vehicles', 'weather', 'clothes', 'home', 'nature', 'actions', 'feelings', 'places', 'things'];
const PATTERNS = [['all', 'All', 'সব'], ['cvc', 'CVC', 'CVC'], ['dg', 'Digraphs', 'Digraph'], ['bl', 'Blends', 'Blend'], ['me', 'Magic e', 'Magic e'], ['vt', 'Vowel teams', 'Vowel team'], ['voc', 'Vocabulary', 'শব্দভান্ডার']] as const;

export default function WordsPage() {
  const { t } = useStore();
  const [cat, setCat] = useState('all'); const [pat, setPat] = useState('all'); const [q, setQ] = useState(''); const [more, setMore] = useState(1);
  const list = useMemo(() => WORDS.filter((w) => (cat === 'all' || w.cat === cat) && (pat === 'all' || w.tags.includes(pat)) && (!q || w.id.includes(q.toLowerCase()) || w.bn.includes(q))), [cat, pat, q]);
  const shown = list.slice(0, 24 * more);
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('Word library', 'শব্দ ভান্ডার')}</h1>
      <p className="font-semibold text-mute">{WORDS.length} {t('words with IPA, Bangla meaning and audio. Pictures are emoji stand-ins.', 'টি শব্দ, IPA, বাংলা অর্থ ও audio সহ। ছবিগুলো আপাতত emoji।')}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block text-sm font-extrabold">{t('Search', 'খোঁজো')}<input value={q} onChange={(e) => { setQ(e.target.value); setMore(1); }} className="mt-1 w-full rounded-2xl border-2 border-line bg-white px-3 py-2 text-lg" /></label>
        <label className="block text-sm font-extrabold">{t('Topic', 'বিষয়')}<select value={cat} onChange={(e) => { setCat(e.target.value); setMore(1); }} className="mt-1 w-full rounded-2xl border-2 border-line bg-white px-3 py-2 text-lg">{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="block text-sm font-extrabold">{t('Pattern', 'Pattern')}<select value={pat} onChange={(e) => { setPat(e.target.value); setMore(1); }} className="mt-1 w-full rounded-2xl border-2 border-line bg-white px-3 py-2 text-lg">{PATTERNS.map(([id, en, bn]) => <option key={id} value={id}>{t(en, bn)}</option>)}</select></label>
      </div>
      <p aria-live="polite" className="font-bold">{list.length} {t('words', 'টি শব্দ')}</p>
      <div className={cn('grid gap-3 md:grid-cols-2')}>{shown.map((w) => <WordChip key={w.id} id={w.id} ipa={w.ipa} bn={w.bn} emoji={w.emoji} />)}</div>
      {shown.length < list.length && <button type="button" className="btn btn-primary" onClick={() => setMore((m) => m + 1)}>{t('Show more', 'আরও দেখাও')}</button>}
    </div>
  );
}
