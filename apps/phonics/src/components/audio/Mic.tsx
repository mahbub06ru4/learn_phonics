import { useRef, useState } from 'react';
import { Mic as MicIcon, ShieldCheck } from 'lucide-react';
import { useStore } from '@/lib/store';

// Optional microphone practice using the browser's Web Speech API. Nothing is uploaded or stored by this app;
// note that some browsers send the audio to their own speech service, which the explanation below says.
type Rec = { lang: string; interimResults: boolean; maxAlternatives: number; onresult: ((e: { results: { 0: { 0: { transcript: string } } } }) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null; start: () => void; stop: () => void };
const getRec = (): (new () => Rec) | null => {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};
export const micSupported = () => typeof window !== 'undefined' && !!getRec();

const clean = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, '').trim();

export function MicPractice({ target }: { target: string }) {
  const { t, prefs } = useStore();
  const [asked, setAsked] = useState(false);
  const [state, setState] = useState<'idle' | 'listening' | 'done' | 'error'>('idle');
  const [heard, setHeard] = useState(''); const [err, setErr] = useState('');
  const rec = useRef<Rec | null>(null);
  if (!micSupported()) return <p className="text-sm font-semibold text-mute" role="note">{t('Microphone practice is not available in this browser. Use Listen and Repeat instead: listen, say it aloud, then tick "I said it".', 'এই browser-এ microphone অনুশীলন নেই। এর বদলে শুনে জোরে বলো, তারপর "আমি বলেছি" চাপো।')}</p>;
  const start = () => {
    const R = getRec()!; const r = new R(); rec.current = r;
    r.lang = prefs.accent === 'british' ? 'en-GB' : 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => { setHeard(e.results[0][0].transcript); setState('done'); };
    r.onerror = (e) => { setErr(e.error); setState('error'); };
    r.onend = () => setState((s) => (s === 'listening' ? 'done' : s));
    setState('listening'); setHeard(''); setErr('');
    try { r.start(); } catch { setState('error'); setErr('start-failed'); }
  };
  const match = heard && clean(heard) === clean(target);
  return (
    <div className="rounded-2xl border-2 border-dashed border-line p-4">
      {!asked ? (
        <div className="space-y-3">
          <p className="flex items-start gap-2 text-sm font-semibold"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-good" aria-hidden />
            {t('The microphone is used only to hear you say this word. SkillDev Phonics does not record, upload or save your voice. Your browser may use its own speech service to turn speech into text.', 'Microphone শুধু তোমার বলা শব্দটা শোনার জন্য ব্যবহার হবে। SkillDev Phonics তোমার কণ্ঠ রেকর্ড, আপলোড বা সংরক্ষণ করে না। তবে তোমার browser নিজস্ব speech service ব্যবহার করে কথাকে লেখায় রূপ দিতে পারে।')}</p>
          <button type="button" className="btn btn-soft" onClick={() => setAsked(true)}>{t('I understand. Show the microphone button', 'বুঝেছি। microphone বোতাম দেখাও')}</button>
        </div>
      ) : (
        <div className="space-y-2">
          <button type="button" className="btn btn-orange" onClick={start} disabled={state === 'listening'}>
            <MicIcon className="h-5 w-5" aria-hidden /> {state === 'listening' ? t('Listening…', 'শুনছি…') : t('Press and say the word', 'চাপো আর শব্দটা বলো')}
          </button>
          <div aria-live="polite" className="text-base font-bold">
            {state === 'done' && (heard
              ? <p>{t('The browser heard:', 'Browser শুনেছে:')} <span className="text-indigo">"{heard}"</span> {match ? '👍' : <span className="text-mute">— {t('Try again if it is different. This is a practice aid, not a score.', 'আলাদা হলে আবার চেষ্টা করো। এটা অনুশীলনের সাহায্য, নম্বর নয়।')}</span>}</p>
              : <p className="text-mute">{t('Nothing was heard. Try again.', 'কিছু শোনা যায়নি। আবার চেষ্টা করো।')}</p>)}
            {state === 'error' && <p className="text-bad">{err === 'not-allowed' ? t('The microphone is blocked. You can allow it in the browser, or just use Listen and Repeat.', 'Microphone বন্ধ আছে। browser-এ অনুমতি দিতে পারো, অথবা শুধু শুনে বলো।') : t('The microphone could not start. Use Listen and Repeat instead.', 'Microphone চালু হয়নি। এর বদলে শুনে বলো।')}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
