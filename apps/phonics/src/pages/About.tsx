import { useStore } from '@/lib/store';
import { AUTHORED_COUNT } from '@/curriculum/lessons';

export default function About() {
  const { t } = useStore();
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="text-3xl">{t('About SkillDev Academy and SkillDev Phonics', 'SkillDev Academy ও SkillDev Phonics সম্পর্কে')}</h1>
      <section className="card space-y-2"><h2 className="text-xl">SkillDev Academy</h2><p className="font-semibold">{t('SkillDev Academy builds careful learning products for Bangladeshi learners. SkillDev Phonics is its English literacy product. The aim is that a parent or teacher, even without phonics training, can teach English sounds and reading step by step.', 'SkillDev Academy বাংলাদেশের শিক্ষার্থীদের জন্য যত্ন করে শেখার পণ্য তৈরি করে। SkillDev Phonics তার ইংরেজি সাক্ষরতার পণ্য। লক্ষ্য হলো phonics-এ প্রশিক্ষণ ছাড়াও একজন অভিভাবক বা শিক্ষক যেন ধাপে ধাপে ইংরেজির ধ্বনি ও পড়া শেখাতে পারেন।')}</p><p className="font-semibold">{t('Learn Sounds. Read Words. Speak with Confidence.', 'শব্দের সঠিক ধ্বনি শিখি, ইংরেজি পড়ি ও আত্মবিশ্বাসের সাথে বলি!')}</p></section>
      <section className="card space-y-2"><h2 className="text-xl">{t('How the course teaches', 'কোর্স কীভাবে শেখায়')}</h2>
        <ul className="list-disc space-y-1 pl-5 font-semibold">
          <li>{t('Systematic synthetic phonics: sounds first, then blending to read and segmenting to spell.', 'Systematic synthetic phonics: আগে ধ্বনি, তারপর পড়ার জন্য blending ও বানানের জন্য segmenting।')}</li>
          <li>{t('British English (Received Pronunciation) is the model. IPA is shown beside words. The 44 phonemes are taught through words, not as isolated memorisation.', 'British English (Received Pronunciation) হলো মডেল। শব্দের পাশে IPA দেখানো হয়। ৪৪টি phoneme মুখস্থ নয়, শব্দের মধ্য দিয়ে শেখানো হয়।')}</li>
          <li>{t('Letter names, letter sounds, phonemes and graphemes are kept apart. Bangla is used to explain; it is never used as a spelling of English sounds.', 'অক্ষরের নাম, অক্ষরের ধ্বনি, phoneme ও grapheme আলাদা রাখা হয়েছে। বাংলা ব্যাখ্যার জন্য, ইংরেজি ধ্বনি লেখার বানান হিসেবে নয়।')}</li>
        </ul></section>
      <section className="card space-y-2"><h2 className="text-xl">{t('Honest notes about this release', 'এই সংস্করণ সম্পর্কে সৎ কিছু কথা')}</h2>
        <ul className="list-disc space-y-1 pl-5 font-semibold">
          <li>{t('There are no recorded native voices yet. Listen buttons use your device\'s synthetic English voice and say so. A synthetic voice cannot say an isolated sound accurately, so a sound button plays an example word instead until recordings are added.', 'এখনো কোনো রেকর্ড করা ভয়েস নেই। Listen বোতাম তোমার ডিভাইসের synthetic ইংরেজি voice ব্যবহার করে এবং সেটা লেখা থাকে। synthetic voice আলাদা ধ্বনি সঠিকভাবে বলতে পারে না, তাই রেকর্ডিং না আসা পর্যন্ত sound বোতাম উদাহরণ শব্দ বাজায়।')}</li>
          <li>{t(`All lessons, questions, stories, IPA and Bangla text are original, AI-assisted drafts. They should be reviewed by a phonics teacher and a Bangla reviewer before being treated as final. ${AUTHORED_COUNT()} lessons have hand-written teaching content; the other days are built from the same engine using that day's own words.`, `সব পাঠ, প্রশ্ন, গল্প, IPA ও বাংলা লেখা মৌলিক, AI-সহায়তায় তৈরি খসড়া। চূড়ান্ত হিসেবে ধরার আগে একজন phonics শিক্ষক ও একজন বাংলা পর্যালোচকের দেখা উচিত। ${AUTHORED_COUNT()}টি পাঠে হাতে লেখা teaching content আছে; বাকি দিনগুলো একই ইঞ্জিনে সেই দিনের নিজস্ব শব্দ দিয়ে তৈরি।`)}</li>
          <li>{t('Pictures are emoji stand-ins. Original illustrations can replace them later.', 'ছবিগুলো আপাতত emoji। পরে মৌলিক illustration দিয়ে বদলানো যাবে।')}</li>
        </ul></section>
      <section className="card space-y-2"><h2 className="text-xl">{t('Privacy', 'গোপনীয়তা')}</h2><p className="font-semibold">{t('No accounts, personal information, public profiles, leaderboards, advertising or tracking. No voice is recorded or uploaded. Progress is stored only in this browser and can be exported or deleted from Settings.', 'কোনো অ্যাকাউন্ট, ব্যক্তিগত তথ্য, পাবলিক প্রোফাইল, লিডারবোর্ড, বিজ্ঞাপন বা ট্র্যাকিং নেই। কোনো কণ্ঠ রেকর্ড বা আপলোড হয় না। অগ্রগতি শুধু এই browser-এ জমা থাকে এবং Settings থেকে export বা মুছে ফেলা যায়।')}</p>
        <p className="font-semibold"><a className="text-indigo underline" href="https://skilldev.org" rel="noopener">skilldev.org</a></p></section>
    </div>
  );
}
