import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '@/lib/store';
import { exportJson, parseImport, today } from '@/engines/progress';
import { useVoice } from '@/engines/audio';
import { requiredAudio } from '@/curriculum/audioList';

export default function Settings() {
  const { t, prefs, setPrefs, state, replaceState, resetAll } = useStore();
  const file = useRef<HTMLInputElement>(null); const [msg, setMsg] = useState('');
  const voice = useVoice(prefs.accent);
  const Row = ({ children }: { children: React.ReactNode }) => <div className="card space-y-2 !p-4">{children}</div>;
  const dl = () => { const b = new Blob([exportJson(state)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `skilldev-phonics-progress-${today()}.json`; a.click(); URL.revokeObjectURL(a.href); };
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl">{t('Settings', 'সেটিংস')}</h1>
      <Row><label className="block font-extrabold">{t('Language of the interface', 'ইন্টারফেসের ভাষা')}
        <select className="mt-1 block w-full rounded-2xl border-2 border-line bg-white px-3 py-2" value={prefs.lang} onChange={(e) => setPrefs({ lang: e.target.value as 'bn' | 'en' })}><option value="bn">বাংলা + English</option><option value="en">English</option></select></label></Row>
      <Row><label className="block font-extrabold">{t('English accent', 'ইংরেজি accent')}
        <select className="mt-1 block w-full rounded-2xl border-2 border-line bg-white px-3 py-2" value={prefs.accent} onChange={(e) => setPrefs({ accent: e.target.value as 'british' | 'american' })}><option value="british">British English (default)</option><option value="american">American English</option></select></label>
        <p className="text-sm font-semibold text-mute">{voice.ok ? (voice.exact ? t('A matching synthetic voice was found on this device.', 'এই ডিভাইসে মিলে যাওয়া synthetic voice পাওয়া গেছে।') : t('No voice of this accent was found; another English synthetic voice will be used and labelled.', 'এই accent-এর voice নেই; অন্য একটি ইংরেজি synthetic voice ব্যবহার হবে এবং তা লেখা থাকবে।')) : t('No English voice was found on this device. Listen buttons will say so instead of staying silent.', 'এই ডিভাইসে কোনো ইংরেজি voice পাওয়া যায়নি। Listen বোতাম চুপ না থেকে তা জানিয়ে দেবে।')}</p></Row>
      <Row><label className="block font-extrabold">{t('Normal speed', 'স্বাভাবিক গতি')}: {prefs.rate.toFixed(2)}<input type="range" min="0.5" max="1.2" step="0.05" value={prefs.rate} onChange={(e) => setPrefs({ rate: Number(e.target.value) })} className="mt-1 block w-full" /></label>
        <label className="block font-extrabold">{t('Slow speed', 'ধীর গতি')}: {prefs.slowRate.toFixed(2)}<input type="range" min="0.3" max="0.9" step="0.05" value={prefs.slowRate} onChange={(e) => setPrefs({ slowRate: Number(e.target.value) })} className="mt-1 block w-full" /></label></Row>
      {([['largeText', 'Large text', 'বড় লেখা'], ['reduceMotion', 'Reduce motion', 'কম অ্যানিমেশন'], ['autoplay', 'Play the sound automatically when a question appears', 'প্রশ্ন এলে নিজে নিজে শব্দ বাজাও']] as const).map(([k, en, bn]) => (
        <Row key={k}><label className="flex min-h-11 cursor-pointer items-center gap-3 font-extrabold"><input type="checkbox" className="h-6 w-6" checked={prefs[k]} onChange={(e) => setPrefs({ [k]: e.target.checked })} />{t(en, bn)}</label></Row>))}
      <Row><h2 className="text-xl">{t('Your progress', 'তোমার অগ্রগতি')}</h2><p className="font-semibold text-mute">{t('Saved only in this browser. Export it to keep a copy or to move to another device.', 'শুধু এই browser-এ জমা। কপি রাখতে বা অন্য ডিভাইসে নিতে export করো।')}</p>
        <div className="flex flex-wrap gap-2"><button type="button" className="btn btn-soft" onClick={dl}>{t('Export JSON', 'JSON export')}</button><button type="button" className="btn btn-soft" onClick={() => file.current?.click()}>{t('Import JSON', 'JSON import')}</button>
          <button type="button" className="btn btn-soft text-bad" onClick={() => { if (window.confirm(t('Delete all progress on this device? This cannot be undone.', 'এই ডিভাইসের সব অগ্রগতি মুছবে? আর ফেরানো যাবে না।'))) { resetAll(); setMsg(t('All progress deleted.', 'সব অগ্রগতি মুছে গেছে।')); } }}>{t('Delete all progress', 'সব অগ্রগতি মুছো')}</button></div>
        <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; const r = parseImport(await f.text()); if (r.error) setMsg(r.error); else { replaceState(r.state!); setMsg(t('Progress imported.', 'অগ্রগতি import হয়েছে।')); } }} />
        {msg && <p role="status" className="font-bold text-sky">{msg}</p>}</Row>
      <Row><h2 className="text-xl">{t('Audio recording checklist', 'Audio রেকর্ডিং checklist')}</h2><p className="font-semibold text-mute">{requiredAudio().length} {t('assets are needed for a fully recorded course.', 'টি asset লাগবে পুরো রেকর্ড করা কোর্সের জন্য।')}</p><Link to="/audio" className="btn btn-soft self-start">{t('Open checklist', 'Checklist খোলো')}</Link></Row>
      <Row><h2 className="text-xl">{t('Privacy', 'গোপনীয়তা')}</h2><p className="font-semibold text-mute">{t('No accounts, no tracking, no voice recording or upload.', 'কোনো অ্যাকাউন্ট নেই, ট্র্যাকিং নেই, কণ্ঠ রেকর্ড বা আপলোড নেই।')}</p></Row>
    </div>
  );
}
