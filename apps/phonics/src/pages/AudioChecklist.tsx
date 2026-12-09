import { useMemo, useState } from 'react';
import { requiredAudio } from '@/curriculum/audioList';
import manifest from '../../content/audio-manifest.json';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const TYPES = ['all', 'letter-name', 'phoneme', 'word', 'sentence', 'story'] as const;

export default function AudioChecklist() {
  const { t } = useStore();
  const [ty, setTy] = useState<(typeof TYPES)[number]>('letter-name');
  const all = useMemo(() => requiredAudio(), []);
  const have = new Set((manifest as { id: string }[]).map((a) => a.id));
  const list = all.filter((r) => ty === 'all' || r.type === ty);
  const csv = () => { const rows = ['id,type,text,ipa,status', ...all.map((r) => [r.id, r.type, JSON.stringify(r.text), r.ipa ?? '', have.has(r.id) ? 'recorded' : 'needed'].join(','))]; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' })); a.download = 'audio-checklist.csv'; a.click(); URL.revokeObjectURL(a.href); };
  return (
    <div className="space-y-4">
      <h1 className="text-3xl">{t('Audio recording checklist', 'Audio রেকর্ডিং checklist')}</h1>
      <p className="max-w-3xl font-semibold text-mute">{t(`${all.length} assets are needed. ${all.filter((r) => have.has(r.id)).length} are recorded. Until a recording exists, the app uses a clearly labelled synthetic voice, and never presents it as a recording. Add files and list them in content/audio-manifest.json (see AUDIO_GUIDE.md).`, `${all.length}টি asset দরকার। ${all.filter((r) => have.has(r.id)).length}টি রেকর্ড হয়েছে। রেকর্ডিং না থাকলে app স্পষ্ট লেবেলসহ synthetic voice ব্যবহার করে, কখনো সেটাকে রেকর্ডিং বলে না। ফাইল যোগ করে content/audio-manifest.json-এ তালিকাভুক্ত করো (AUDIO_GUIDE.md দেখো)।`)}</p>
      <div className="flex flex-wrap gap-2">{TYPES.map((x) => <button key={x} type="button" onClick={() => setTy(x)} className={cn('btn min-h-11', ty === x ? 'btn-primary' : 'btn-soft')}>{x} ({x === 'all' ? all.length : all.filter((r) => r.type === x).length})</button>)}<button type="button" className="btn btn-orange" onClick={csv}>{t('Download CSV', 'CSV নামাও')}</button></div>
      <div className="card overflow-x-auto !p-2"><table className="w-full text-left text-sm font-semibold"><thead><tr className="border-b-2 border-line"><th className="p-2">ID</th><th>{t('Say', 'বলতে হবে')}</th><th>IPA</th><th>{t('Status', 'অবস্থা')}</th></tr></thead>
        <tbody>{list.slice(0, 400).map((r) => <tr key={r.id} className="border-b border-line"><td className="p-2 font-mono text-xs">{r.id}</td><td>{r.text}</td><td>{r.ipa ? `/${r.ipa}/` : ''}</td><td>{have.has(r.id) ? '✓' : t('needed', 'দরকার')}</td></tr>)}</tbody></table>
        {list.length > 400 && <p className="p-2 text-sm text-mute">{t(`Showing 400 of ${list.length}. Download the CSV for the full list.`, `${list.length}-এর মধ্যে ৪০০টি দেখানো হলো। পুরো তালিকা CSV-তে।`)}</p>}</div>
    </div>
  );
}
