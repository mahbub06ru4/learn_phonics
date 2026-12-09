import { Link } from 'react-router-dom';
import { Ear, GraduationCap, Mic, Printer, ShieldCheck, Users } from 'lucide-react';
import { useStore } from '@/lib/store';
import { getLesson } from '@/curriculum/lessons';
import { PHASES } from '@/curriculum/days';

const SAMPLES: { day: number; en: string; bn: string }[] = [
  { day: 1, en: 'Lesson 1: Letter A', bn: 'পাঠ ১: অক্ষর A' }, { day: 7, en: 'Lesson 2: Beginning Sound', bn: 'পাঠ ২: শুরুর ধ্বনি' },
  { day: 19, en: 'Lesson 3: CVC Blending', bn: 'পাঠ ৩: CVC Blending' }, { day: 32, en: 'Lesson 4: Digraph sh', bn: 'পাঠ ৪: Digraph sh' },
  { day: 65, en: 'Lesson 5: Simple Sentence Reading', bn: 'পাঠ ৫: সহজ বাক্য পড়া' },
];

export default function Landing() {
  const { t, bi } = useStore();
  return (
    <div className="space-y-10">
      <section className="card bg-gradient-to-br from-indigo-soft via-white to-orange-soft text-center">
        <p className="chip">SkillDev Academy</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">SkillDev Phonics</h1>
        <p className="mt-2 text-xl font-extrabold text-indigo">{t('Learn Sounds. Read Words. Speak with Confidence.', 'শব্দের সঠিক ধ্বনি শিখি, ইংরেজি পড়ি ও আত্মবিশ্বাসের সাথে বলি!')}</p>
        <p className="mx-auto mt-3 max-w-2xl text-lg font-semibold text-mute">{t('A 100-day journey: letters and sounds, blending, reading words, sentences and stories. For children aged 4 to 8, their parents and teachers.', '১০০ দিনের যাত্রা: অক্ষর ও ধ্বনি, blending, শব্দ, বাক্য ও গল্প পড়া। ৪ থেকে ৮ বছরের শিশু, তাদের অভিভাবক ও শিক্ষকদের জন্য।')}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link to="/start" className="btn btn-orange">{t('Start learning', 'শেখা শুরু করো')}</Link>
          <Link to="/lesson/1" className="btn btn-soft">{t('Try Lesson 1 now', 'এখনই পাঠ ১ দেখো')}</Link>
          <Link to="/teacher" className="btn btn-soft">{t('Teacher Mode', 'শিক্ষক মোড')}</Link>
        </div>
      </section>

      <section aria-labelledby="samples">
        <h2 id="samples" className="mb-3 text-2xl">{t('Try a sample lesson', 'একটি নমুনা পাঠ দেখো')}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLES.map((s) => (
            <Link key={s.day} to={`/lesson/${s.day}`} className="card block transition hover:-translate-y-0.5">
              <p className="chip mb-2">{t('Day', 'দিন')} {s.day}</p>
              <p className="text-lg font-extrabold">{t(s.en, s.bn)}</p>
              <p className="text-sm font-semibold text-mute">{bi(getLesson(s.day).title)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="levels">
        <h2 id="levels" className="mb-3 text-2xl">{t('Three learning levels', 'তিনটি শেখার স্তর')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { k: 'A', en: 'Little Learners', bn: 'Little Learners', age: '4–5', d: t('Listening, letters, alphabet sounds, simple words, songs and rhymes.', 'শোনা, অক্ষর, বর্ণমালার ধ্বনি, সহজ শব্দ, ছড়া।') },
            { k: 'B', en: 'Junior Readers', bn: 'Junior Readers', age: '5–7', d: t('Phonemic awareness, blending, segmenting, CVC words, digraphs, sight words, simple sentences.', 'Phonemic awareness, blending, segmenting, CVC word, digraph, sight word, সহজ বাক্য।') },
            { k: 'C', en: 'Confident Readers', bn: 'Confident Readers', age: '7–9+', d: t('Vowel teams, silent letters, longer words, fluency, comprehension and speaking.', 'Vowel team, silent letter, বড় শব্দ, সাবলীল পড়া, বোঝা ও কথা বলা।') },
          ].map((l) => (<article key={l.k} className="card space-y-2"><p className="chip">{t('Level', 'স্তর')} {l.k} · {t('Age', 'বয়স')} {l.age}</p><h3 className="text-xl">{l.en}</h3><p className="font-semibold text-mute">{l.d}</p></article>))}
        </div>
        <p className="mt-2 text-sm font-semibold text-mute">{t('Ages are only a guide. Older learners can start at the beginning, and a placement check can suggest where to begin.', 'বয়স শুধু একটি নির্দেশনা। বড়রাও শুরু থেকে শুরু করতে পারে, আর placement check বলে দিতে পারে কোথা থেকে শুরু করবে।')}</p>
      </section>

      <section aria-labelledby="phases">
        <h2 id="phases" className="mb-3 text-2xl">{t('Five phases, 100 days', 'পাঁচটি ধাপ, ১০০ দিন')}</h2>
        <ol className="grid gap-3 md:grid-cols-2">
          {PHASES.map((p) => (<li key={p.n} className="card"><p className="chip mb-1">{t('Days', 'দিন')} {p.from}–{p.to}</p><h3 className="text-lg">{p.n}. {bi({ en: p.en, bn: p.bn })}</h3><p className="text-sm font-semibold text-mute">{bi(p.goal)}</p></li>))}
        </ol>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" aria-label={t('Features', 'বৈশিষ্ট্য')}>
        {[
          { i: Ear, en: 'Listen first', bn: 'আগে শোনো', d: t('Letter names and letter sounds are taught separately. Audio is clearly labelled.', 'অক্ষরের নাম ও ধ্বনি আলাদা করে শেখানো হয়। audio কী ধরনের তা পরিষ্কার লেখা থাকে।') },
          { i: Users, en: 'Teacher Mode', bn: 'শিক্ষক মোড', d: t('A Bangla teaching script, questions, activities and checklist for every lesson.', 'প্রতিটি পাঠের জন্য বাংলায় teaching script, প্রশ্ন, কার্যক্রম ও checklist।') },
          { i: Mic, en: 'Say it aloud', bn: 'জোরে বলো', d: t('Optional microphone practice, with no recording or uploading.', 'ঐচ্ছিক microphone অনুশীলন, কোনো রেকর্ড বা আপলোড নেই।') },
          { i: Printer, en: 'Printable', bn: 'প্রিন্ট করা যায়', d: t('Worksheets, lesson plans and a progress report.', 'ওয়ার্কশিট, পাঠ-পরিকল্পনা ও অগ্রগতির রিপোর্ট।') },
        ].map(({ i: Icon, en, bn, d }) => (<article key={en} className="card space-y-2"><Icon className="h-8 w-8 text-indigo" aria-hidden /><h3 className="text-lg">{t(en, bn)}</h3><p className="text-sm font-semibold text-mute">{d}</p></article>))}
      </section>

      <section className="card flex flex-wrap items-start gap-4 bg-good-soft/50">
        <ShieldCheck className="h-10 w-10 shrink-0 text-good" aria-hidden />
        <div className="min-w-0 flex-1"><h2 className="text-xl">{t('Safe for children', 'শিশুদের জন্য নিরাপদ')}</h2>
          <p className="font-semibold">{t('No accounts, no personal information, no public profiles or leaderboards, no advertising or tracking, and no voice recordings are stored. Progress is saved only in this browser.', 'কোনো অ্যাকাউন্ট নেই, ব্যক্তিগত তথ্য নেই, পাবলিক প্রোফাইল বা লিডারবোর্ড নেই, বিজ্ঞাপন বা ট্র্যাকিং নেই, এবং কোনো কণ্ঠ রেকর্ড সংরক্ষণ হয় না। অগ্রগতি শুধু এই browser-এ জমা থাকে।')}</p></div>
        <Link to="/about" className="btn btn-soft"><GraduationCap className="h-5 w-5" aria-hidden /> {t('About', 'পরিচিতি')}</Link>
      </section>
    </div>
  );
}
