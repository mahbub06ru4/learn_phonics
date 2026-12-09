import { Link } from 'react-router-dom';
import { BookOpenText, Code2 } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function Home() {
  const { t } = useStore();
  return (
    <div className="space-y-10">
      <section className="card bg-gradient-to-br from-indigo-soft via-white to-sky-soft text-center">
        <img src="/skilldev-logo-horizontal.png" alt="SkillDev Academy" className="mx-auto h-14 w-auto" width="200" height="56" />
        <h1 className="mt-4 text-3xl sm:text-4xl">{t('Learning products by SkillDev Academy', 'SkillDev Academy-র শেখার পণ্য')}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg font-semibold text-mute">{t('Careful, structured courses for Bangladeshi children, parents and teachers. Free to use, with no accounts and no tracking.', 'বাংলাদেশের শিশু, অভিভাবক ও শিক্ষকদের জন্য যত্নে তৈরি, ধাপে ধাপে সাজানো কোর্স। বিনামূল্যে, কোনো অ্যাকাউন্ট ছাড়া, কোনো ট্র্যাকিং ছাড়া।')}</p>
      </section>
      <section className="grid gap-5 md:grid-cols-2" aria-label={t('Products', 'পণ্যসমূহ')}>
        <article className="card space-y-3 border-indigo">
          <BookOpenText className="h-10 w-10 text-indigo" aria-hidden />
          <h2 className="text-2xl">SkillDev Phonics</h2>
          <p className="font-semibold text-mute">{t('A 100-day English phonics, reading, pronunciation and vocabulary program for children aged 4 to 8, and older beginners.', '৪ থেকে ৮ বছরের শিশু এবং বড় নতুন শিক্ষার্থীদের জন্য ১০০ দিনের ইংরেজি phonics, পড়া, উচ্চারণ ও শব্দভান্ডারের কোর্স।')}</p>
          <p className="font-bold text-indigo">{t('Learn Sounds. Read Words. Speak with Confidence.', 'শব্দের সঠিক ধ্বনি শিখি, ইংরেজি পড়ি ও আত্মবিশ্বাসের সাথে বলি!')}</p>
          <Link to="/phonics" className="btn btn-primary">{t('Open SkillDev Phonics', 'SkillDev Phonics খোলো')}</Link>
        </article>
        <article className="card space-y-3 opacity-90">
          <Code2 className="h-10 w-10 text-purple" aria-hidden />
          <h2 className="text-2xl">SkillDev Coding</h2>
          <p className="font-semibold text-mute">{t('Programming and computational thinking for young learners.', 'কম বয়সী শিক্ষার্থীদের জন্য প্রোগ্রামিং ও computational thinking।')}</p>
          <span className="chip bg-sun-soft text-sun">{t('Not part of this site yet', 'এই সাইটে এখনো নেই')}</span>
        </article>
      </section>
    </div>
  );
}
