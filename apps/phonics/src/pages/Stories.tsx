import { Link, useParams } from 'react-router-dom';
import { STORIES, STORY_MAP } from '@/curriculum/stories';
import { StoryBody } from '@/components/lessons/Cards';
import { Runner } from '@/components/lessons/Runner';
import { makeQuestions, mulberry32 } from '@/engines/activities';
import { useStore } from '@/lib/store';
import { WORDS } from '@/curriculum/words';
import NotFound from './NotFound';

export default function Stories() {
  const { id } = useParams();
  const { t, bi, state } = useStore();
  if (id) {
    const s = STORY_MAP.get(id); if (!s) return <NotFound />;
    const qs = [...makeQuestions('comprehension', { pool: WORDS, rng: mulberry32(7), p: { st: [id] } }, s.questions.length), ...makeQuestions('sentence-order', { pool: WORDS, rng: mulberry32(9), p: { st: [id] } }, 2)];
    return (
      <div className="space-y-5">
        <Link to="/stories" className="btn btn-soft min-h-11">← {t('All stories', 'সব গল্প')}</Link>
        <div className="card"><StoryBody id={id} /></div>
        <h2 className="text-2xl">{t('Questions', 'প্রশ্ন')}</h2>
        <Runner qs={qs} />
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{t('Reading stories', 'পড়ার গল্প')}</h1>
      <p className="font-semibold text-mute">{t('15 short original stories. Each appears after the lesson day where most of its sounds have been taught, but any story can be opened at any time.', '১৫টি ছোট মৌলিক গল্প। যে দিনে এর বেশিরভাগ ধ্বনি শেখানো হয়, সেই দিনের পর গল্পটা আসে; তবে যেকোনো সময় যেকোনো গল্প খোলা যায়।')}</p>
      <ul className="grid gap-3 md:grid-cols-2">{[...STORIES].sort((a, b) => a.day - b.day).map((s) => (
        <li key={s.id}><Link to={`/stories/${s.id}`} className="card flex items-center gap-3 transition hover:-translate-y-0.5"><span className="chip">{t('Day', 'দিন')} {s.day}+</span><span className="min-w-0 flex-1"><span className="block text-lg font-extrabold">{bi(s.title)}</span><span className="text-sm font-semibold text-mute">{s.lines.length} {t('sentences', 'টি বাক্য')}</span></span>{state.stories[s.id] ? <span className="chip bg-good-soft text-good">✓ {t('read', 'পড়া')}</span> : null}</Link></li>))}</ul>
    </div>
  );
}
