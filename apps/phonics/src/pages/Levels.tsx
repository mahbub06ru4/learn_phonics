import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '@/lib/store';

const LV = [
  { k: 'A' as const, en: 'Little Learners', age: '4–5', day: 1, d: { en: 'Start at Day 1. Listening, letters and sounds.', bn: 'Day 1 থেকে শুরু। শোনা, অক্ষর ও ধ্বনি।' } },
  { k: 'B' as const, en: 'Junior Readers', age: '5–7', day: 16, d: { en: 'Start at Day 16 if the letters and first sounds are already known: blending and CVC words.', bn: 'অক্ষর ও প্রথম ধ্বনি জানা থাকলে Day 16 থেকে: blending ও CVC word।' } },
  { k: 'C' as const, en: 'Confident Readers', age: '7–9+', day: 51, d: { en: 'Start at Day 51 if blending and digraphs are secure: sight words, sentences and stories.', bn: 'Blending ও digraph ভালো জানা থাকলে Day 51 থেকে: sight word, বাক্য ও গল্প।' } },
];

export default function Levels() {
  const { t, bi, state, chooseLevel } = useStore();
  const nav = useNavigate();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">{t('Choose a learning level', 'শেখার স্তর বেছে নাও')}</h1>
      <p className="max-w-2xl text-lg font-semibold text-mute">{t('Ages are only a guide. Any learner can begin at Day 1. If you are not sure, take the short placement check.', 'বয়স শুধু একটি নির্দেশনা। যে কেউ Day 1 থেকে শুরু করতে পারে। নিশ্চিত না হলে ছোট placement check করো।')}</p>
      <div className="grid gap-4 md:grid-cols-3">
        {LV.map((l) => (
          <article key={l.k} className="card flex flex-col gap-3">
            <p className="chip self-start">{t('Level', 'স্তর')} {l.k} · {t('Age', 'বয়স')} {l.age}</p>
            <h2 className="text-2xl">{l.en}</h2>
            <p className="flex-1 font-semibold text-mute">{bi(l.d)}</p>
            <button type="button" className="btn btn-primary" onClick={() => { chooseLevel(l.k); nav(`/lesson/${l.day}`); }}>{t(`Start at Day ${l.day}`, `Day ${l.day} থেকে শুরু`)}</button>
            {state.level === l.k && <p className="text-sm font-extrabold text-good">✓ {t('Your current level', 'তোমার বর্তমান স্তর')}</p>}
          </article>
        ))}
      </div>
      <div className="card flex flex-wrap items-center gap-4"><div className="min-w-0 flex-1"><h2 className="text-xl">{t('Not sure? Take the placement check', 'নিশ্চিত নও? placement check দাও')}</h2><p className="font-semibold text-mute">{t('About 24 questions on letters, sounds, blending, words and sentences. There is no pass or fail.', 'অক্ষর, ধ্বনি, blending, শব্দ ও বাক্য নিয়ে প্রায় ২৪টি প্রশ্ন। পাস-ফেল নেই।')}</p></div><Link to="/assess/placement" className="btn btn-orange">{t('Start placement check', 'Placement check শুরু করো')}</Link></div>
    </div>
  );
}
