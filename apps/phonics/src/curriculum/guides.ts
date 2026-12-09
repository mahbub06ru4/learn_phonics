import type { Word } from './types';
import type { DaySpec, Kind } from './days';
import { phaseOf } from './days';
import { PHONEME_MAP, splitIpa, LETTERS } from './sounds';
import { STORY_MAP } from './stories';
import { SIGHT_WORDS } from './sightwords';
import { graphemesOf } from './words';
import type { AuthoredLesson } from './authored';

// Teacher guide for one lesson. The text is Bangla with phonics terms kept in English. Every guide is built from the
// lesson's own words, sounds and sentences, so no two lessons share the same examples.
export interface Guide {
  prep: { materials: string[]; prior: string; minutes: number; setup: string };
  script: string[];
  demo: { show: string; say: string; ask: string; child: string; mistakes: string[] };
  questions: { type: 'Recognition' | 'Listening' | 'Speaking' | 'Application'; q: string; a: string }[];
  activities: { warm: string; main: string; guided: string; independent: string; revision: string };
  homework: string[];
  checklist: string[];
}

type Family = 'letter' | 'listen' | 'blend' | 'pattern' | 'sight' | 'word' | 'sentence' | 'story' | 'speak' | 'assess';
const FAMILY: Record<Kind, Family> = {
  alphabet: 'letter', case: 'letter', namesound: 'letter', shortvowels: 'letter', longaware: 'letter', consonants: 'letter', letterpic: 'letter', alphagames: 'letter', vcsort: 'letter',
  beginning: 'listen', ending: 'listen', soundmatch: 'listen', listenid: 'listen', phoneme: 'listen', bme: 'listen', rhyme: 'listen', syllables: 'listen',
  blend2: 'blend', blend3: 'blend', cvcintro: 'blend', blendintro: 'blend', blendgroup: 'blend', segment: 'blend', tiles: 'blend', dictation: 'blend', cvcvowel: 'blend', readcvc: 'blend', wordbuild: 'blend', spellchallenge: 'blend',
  dgintro: 'pattern', digraph: 'pattern', longvowels: 'pattern', magice: 'pattern', vteam: 'pattern', patterns: 'pattern', silent: 'pattern',
  sightintro: 'sight', sight: 'sight', tricky: 'sight', families: 'word', prefix: 'word', suffix: 'word', vocab: 'word',
  sentences: 'sentence', capitals: 'sentence', punct: 'sentence', questions: 'sentence', instructions: 'sentence', picsentence: 'sentence', sentform: 'sentence', guided: 'sentence', expression: 'sentence',
  story: 'story', comp: 'story', paragraph: 'story', listencomp: 'story', retell: 'story', wh: 'story', independent: 'story', fluency: 'story',
  speak: 'speak', assess: 'assess', review: 'assess', final: 'assess',
};

const fmtW = (w: Word) => `${w.id} /${w.ipa}/ (${w.bn})`;

function targetLabel(spec: DaySpec, pool: Word[]): string {
  const p = spec.p;
  if (p.g?.length) {
    const ph = (p.ph ?? []).map((x) => `/${x}/`).join(' ');
    return `${p.g.slice(0, 6).join(', ')}${ph ? ' ' + ph : ''}`;
  }
  if (p.ph?.length) return p.ph.map((x) => `/${x}/`).join(' ');
  if (p.l && p.l.length <= 8) return p.l.split('').map((c) => c.toUpperCase() + c).join(' ');
  return spec.t.en + (pool[0] ? ` (${pool[0].id})` : '');
}

const MINUTES: Partial<Record<Family, number>> = { letter: 20, listen: 20, blend: 25, pattern: 25, sight: 20, word: 20, sentence: 25, story: 30, speak: 25, assess: 30 };

export function buildGuide(spec: DaySpec, pool: Word[], a?: AuthoredLesson): Guide {
  const fam = FAMILY[spec.k]; const T = targetLabel(spec, pool);
  const ws = pool.filter((w) => w.emoji).slice(0, 6); const show = ws.length >= 3 ? ws : pool.slice(0, 6);
  const [w1, w2, w3] = [show[0], show[1], show[2]];
  const list = show.slice(0, 4).map((w) => `${w.id} (${w.bn})`).join(', ');
  const st = spec.p.st?.[0] ? STORY_MAP.get(spec.p.st[0]) : undefined;
  const sen = spec.p.sen?.[0];
  const sight = spec.p.sw ? SIGHT_WORDS.filter((s) => spec.p.sw!.includes(s.set)).slice(0, 6).map((s) => s.id) : [];
  const prior = spec.d === 1 ? 'কোনো পূর্ব-জ্ঞান লাগবে না। শিশু শুধু শুনতে ও বলতে পারলেই হবে।' : `আগের দিনের পাঠ (দিন ${spec.d - 1}) ঠিকমতো শেষ করা। না হলে সেটা একবার দেখে নাও।`;

  const hello = 'শিশুকে হাসিমুখে অভিবাদন জানাও। আগের দিনে যা শিখেছিল তার থেকে একটা জিনিস বলতে বলো।';
  const praise = 'শেষে শিশুকে প্রশংসা করো ("ভালো করেছ!") এবং আজকের মূল জিনিসটা আবার একবার বলাও।';
  const noAnswer = 'Practice অংশ শিশুকে নিজে করতে দাও। ভুল হলে হিন্ট দেখাও, সঙ্গে সঙ্গে উত্তর বলে দিও না।';

  let script: string[]; let mistakes: string[]; let main: string; let guided: string; let independent: string; let warm: string;
  let materials = ['এই পাতার ছবি ও শব্দ (স্ক্রিনে দেখাও বা প্রিন্ট করো)', 'অক্ষরের কার্ড বা টাইল (কাগজ কেটে বানানো যায়)', 'খাতা ও পেন্সিল'];

  switch (fam) {
    case 'letter':
      script = [hello, `বলো: "আজ আমরা ${T} নিয়ে কাজ করব। মনে রাখো: অক্ষরের নাম আর অক্ষরের sound দুটি আলাদা জিনিস।"`,
        `অক্ষর ও ছবি দেখাও: ${list}। প্রতিটি শব্দ আগে তুমি স্পষ্টভাবে বলো, তারপর শিশুকে বলতে বলো।`,
        'Listen বোতাম চাপো; শিশু আগে শুনুক, তারপর একসাথে বলো। বুঝতে কষ্ট হলে Slow বোতাম চাপো।',
        'জিজ্ঞাসা করো: "এই শব্দগুলো কোন sound দিয়ে শুরু হয়?" শিশুকে নিজে উত্তর বলতে দাও।',
        'শিশুকে একই sound দিয়ে শুরু আরও একটা শব্দ খুঁজতে বলো (ঘরের জিনিস, প্রাণী বা ফল থেকে)।', noAnswer, praise];
      mistakes = ['অক্ষরের নাম ("বি") আর sound (/b/) গুলিয়ে ফেলা।', 'sound-এর শেষে বাড়তি "আ" বা "উ" জুড়ে দেওয়া (/b/-কে "বা" বলা)। sound ছোট ও পরিষ্কার রাখো।', 'ইংরেজি sound-কে বাংলা বর্ণ দিয়ে প্রতিস্থাপন করা (যেমন /æ/-কে "আ" বলা)।'];
      warm = 'আগের দিনের অক্ষরগুলো কার্ডে দেখিয়ে নাম ও sound জিজ্ঞাসা করো (২ মিনিট)।';
      main = `${T} নিয়ে ছবি-শব্দ মেলানো: প্রতিটি ছবির প্রথম sound শিশুকে বলাও এবং সঠিক অক্ষর খুঁজে নিতে বলো।`;
      guided = 'শিশু আঙুল দিয়ে অক্ষর ছুঁয়ে বলবে; তুমি ভুল হলে সংশোধন করবে। প্রতিবার sound একবার বলবে।';
      independent = 'Practice অংশের প্রশ্নগুলো শিশু নিজে সমাধান করবে। তুমি শুধু পাশে বসে দেখবে।';
      break;
    case 'listen':
      script = [hello, 'বলো: "আজ আমরা মন দিয়ে শব্দ শুনব। চোখ বন্ধ করে শুনলে sound ধরা সহজ হয়।"',
        `একটি শব্দ ধীরে বলো: ${w1 ? fmtW(w1) : ''}। প্রতিটি sound-এর জন্য একটি আঙুল তোলো।`,
        `এবার শিশুকে বলো: "${w2 ? w2.id : 'শব্দ'} শব্দটার প্রথম sound কী?" আর "শেষ sound কী?"`,
        `তিনটি শব্দ একসাথে বলে জিজ্ঞাসা করো কোনটা আলাদা: ${list}।`,
        'শিশুকে নিজে একটা শব্দ বলতে দাও; তুমি প্রথম বা শেষ sound বলবে।', noAnswer, praise];
      mistakes = ['অক্ষরের নাম শুনে উত্তর দেওয়া, sound শুনে নয়।', 'শব্দের শেষ sound বাদ দিয়ে ফেলা (cat-কে "ক্যা" বলা)।', 'ছবি দেখে নাম বাংলায় বলা। শিশুকে ইংরেজি শব্দটা বলতে সাহায্য করো।'];
      warm = 'একটি ছোট খেলা: "I spy with my little eye something that starts with /s/" (২ মিনিট)।';
      main = `${list} শব্দগুলোর শুরুর ও শেষের sound নিয়ে খেলা: যে sound শুনবে সেটার ছবি বা কার্ড তুলে ধরবে।`;
      guided = 'তুমি শব্দ বলো; শিশু প্রথম sound বলে। এরপর ভূমিকা বদলাও: শিশু শব্দ বলে, তুমি sound বলো।';
      independent = 'Practice অংশে শিশু নিজে শুনে উত্তর বেছে নেবে। না বুঝলে Listen আবার চাপবে।';
      break;
    case 'blend':
      script = [hello, `বলো: "আজ আমরা sound জোড়া লাগিয়ে শব্দ পড়ব।${spec.k === 'segment' ? ' আর শব্দ ভেঙে sound বের করব।' : ''}"`,
        w1 ? `${graphemesOf(w1).join(' - ')} দেখাও। প্রতিটি sound আলাদা করে বলো, তারপর ধীরে ধীরে জুড়ে বলো: ${graphemesOf(w1).join('... ')} → ${w1.id}।` : 'একটি শব্দের অক্ষর ধরে ধরে sound বলো, তারপর জুড়ে বলো।',
        `শিশুকে একই কাজ করতে বলো। শব্দ: ${list}। প্রথমে আঙুলে sound গোনো, তারপর জুড়ে পড়ো।`,
        'একটি অক্ষর বদলে নতুন শব্দ বানাও (যেমন cat → cap)। শিশু বলুক কোন sound বদলাল।',
        'শিশু নিজে টাইল সাজিয়ে একটা শব্দ বানাবে; তারপর পড়ে শোনাবে।', noAnswer, praise];
      mistakes = ['প্রতিটি sound-এর পরে বাড়তি "আ" বা "উ" যোগ করা (c-uh a-uh t-uh) যার ফলে জোড়া লাগালে শব্দ হয় না।', 'অক্ষরের নাম দিয়ে জোড়া দেওয়া (সি-এ-টি)। sound ব্যবহার করতে হবে।', 'শেষ sound ছেড়ে দেওয়া।', 'বাংলা বর্ণ দিয়ে ইংরেজি vowel-এর উচ্চারণ করা।'];
      warm = 'গত দিনের ৩টি শব্দ blending করে পড়ো (২ মিনিট)।';
      main = `টাইল দিয়ে শব্দ বানানো: ${list} শব্দগুলো শিশু তৈরি করবে এবং জোরে পড়বে।`;
      guided = 'তুমি sound বলো, শিশু জোড়া লাগায়। তারপর শিশু sound বলে, তুমি জোড়া লাগাও। ভুল হলে ধীরে আবার বলো।';
      independent = 'Practice অংশে শিশু নিজে শব্দ গঠন করবে ও বানান লিখবে।';
      materials = [...materials, 'অক্ষরের টাইল (প্রতিটি sound-এর জন্য আলাদা)'];
      break;
    case 'pattern':
      script = [hello, `বলো: "আজ আমরা একটি নতুন pattern শিখব: ${T}।" স্পষ্ট করে বলো: Digraph মানে দুই অক্ষর, এক sound। Blend মানে দুই sound, আলাদা শোনা যায়।`,
        `উদাহরণ শব্দ দেখাও: ${list}। pattern-এর অক্ষরগুলো রং করে বা আঙুল দিয়ে ঘিরে দেখাও।`,
        'Listen বোতামে শব্দগুলো শোনাও। শিশুকে বলতে বলো: "কয়টি sound শুনলে?"',
        'মুখের ভঙ্গি দেখাও (আয়নার সামনে বসলে ভালো): জিভ, ঠোঁট ও দাঁত কোথায় থাকছে।',
        'শিশুকে pattern ছাড়া একটা শব্দের সাথে তুলনা করতে বলো (যেমন ship আর sip)।', noAnswer, praise];
      mistakes = ['দুই অক্ষরের জোড়াকে দুটি আলাদা sound হিসেবে পড়া (s-h)।', 'ইংরেজি sound-কে নিকটতম বাংলা বর্ণ দিয়ে বলা। মুখের ভঙ্গি আবার দেখাও।', 'pattern-এর অক্ষর চিনতে পারলেও শব্দে sound না জোড়া।'];
      warm = 'গত দিনের pattern-এর ৩টি শব্দ পড়ো (২ মিনিট)।';
      main = `${T} pattern-এর শব্দগুলো খুঁজে বের করা: শব্দ-কার্ডের মধ্যে যেগুলোতে pattern আছে সেগুলো আলাদা করো।`;
      guided = 'তুমি ও শিশু পালা করে শব্দ পড়ো। যে শব্দে pattern আছে সেটা আঙুল দিয়ে ঘিরে দাও।';
      independent = 'Practice অংশে শিশু নিজে pattern চিনবে ও বানান বসাবে।';
      break;
    case 'sight':
      script = [hello, 'বলো: "আজ আমরা এমন কিছু শব্দ শিখব যা আমরা প্রায়ই পড়ি।" মনে করিয়ে দাও: প্রতিটি শব্দের অক্ষর ও sound দেখতে হবে, শুধু আকার মুখস্থ করলে হবে না।',
        `শব্দগুলো একটা একটা করে দেখাও: ${sight.join(', ') || list}। প্রতিটির জন্য বাক্য বলো।`,
        'কোন অংশটা sound ধরে পড়া যায় আর কোন অংশটা কঠিন তা রঙ দিয়ে বা আঙুল দিয়ে দেখাও।',
        'শব্দ-কার্ড উল্টো করে রাখো; শিশু একটা তুলে পড়বে।', 'শিশু প্রতিটি শব্দ দিয়ে একটা ছোট বাক্য বলবে।', noAnswer, praise];
      mistakes = ['কঠিন অংশ না দেখে শুধু আকার দেখে অনুমান করা।', 'a ও I শব্দের উচ্চারণ গুলিয়ে ফেলা (a /ə/, I /aɪ/)।', 'the-কে "দি" না বলে "দ" বলা; /ðə/ উচ্চারণে জিভ দাঁতের মাঝে রাখতে হয়।'];
      warm = 'গত দিনের শব্দ-কার্ড দ্রুত দেখিয়ে পড়াও (২ মিনিট)।';
      main = 'শব্দ-কার্ড দিয়ে "Snap" খেলা: শিশু শব্দ শুনে সঠিক কার্ড তুলে ধরবে।';
      guided = 'বাক্যের মধ্যে শব্দ বসাও: "I ___ a pen." — শিশু বাদ পড়া শব্দ বলবে।';
      independent = 'Practice অংশ শিশু নিজে করবে।';
      break;
    case 'word':
      script = [hello, `বলো: "আজ আমরা শব্দ নিয়ে নতুন কিছু শিখব: ${spec.t.bn}।"`,
        spec.p.morph ? `উদাহরণ দেখাও: ${spec.p.morph.slice(0, 3).map(([b, d, bn]) => `${b} → ${d} (${bn})`).join('; ')}।` : `উদাহরণ শব্দ: ${list}।`,
        'প্রতিটি শব্দ তুমি বলো, শিশু পুনরাবৃত্তি করুক। ছবি বা অর্থ বলতে বলো।', 'শিশুকে জিজ্ঞাসা করো: "কোন অংশটা আগের শব্দ থেকে আলাদা?"',
        'শিশুকে নিজে আরেকটি উদাহরণ বলতে উৎসাহিত করো।', noAnswer, praise];
      mistakes = ['শব্দের অংশ (prefix/suffix) আলাদা করে না চেনা।', 'অর্থ না বুঝে শুধু উচ্চারণ করা।', 'বানান আর উচ্চারণ গুলিয়ে ফেলা।'];
      warm = 'গত দিনের ৩টি শব্দ মনে করো (২ মিনিট)।'; main = 'কার্ড মেলানো খেলা: শব্দ ও তার অংশ বা পরিবার মিলিয়ে সাজাও।';
      guided = 'পালা করে শব্দ বলো ও ব্যাখ্যা করো।'; independent = 'Practice অংশ শিশু নিজে করবে।';
      break;
    case 'sentence':
      script = [hello, `বলো: "আজ আমরা বাক্য পড়ব: ${spec.t.bn}।"`,
        `বাক্য দেখাও: ${sen ? `"${sen[0]}" (${sen[1]})` : '"The cat is on the mat."'}। শিশুকে আঙুল দিয়ে শব্দ ধরে ধরে পড়তে বলো।`,
        'প্রথমে প্রতিটি শব্দ আলাদা করে পড়াও, তারপর পুরো বাক্য একটানা পড়াও।', 'Listen বোতামে বাক্যটি শোনাও; কণ্ঠস্বরের উঠানামা ও থামা লক্ষ করতে বলো।',
        'শিশুকে বাক্যের অর্থ বাংলায় বলতে বলো; তুমি Bangla meaning দেখে মিলিয়ে নাও।', 'শব্দ-কার্ড সাজিয়ে বাক্য বানাতে বলো।', noAnswer, praise];
      mistakes = ['প্রতিটি শব্দে থেমে থেমে পড়া। বাক্যটা একটানা পড়তে অভ্যাস করাও।', 'বড় হাতের অক্ষর ও দাঁড়ি-প্রশ্নচিহ্ন লক্ষ না করা।', 'শব্দ বাদ দিয়ে ফেলা বা বদলে ফেলা।'];
      warm = 'তিনটি sight word দ্রুত পড়ো (২ মিনিট)।'; main = 'শব্দ-কার্ড সাজিয়ে বাক্য বানানো এবং জোরে পড়া।';
      guided = 'তুমি এক লাইন পড়ো, শিশু সেই লাইন পড়ে — "echo reading"।'; independent = 'Practice অংশে শিশু নিজে বাক্য সাজাবে ও ছবি মেলাবে।';
      break;
    case 'story':
      script = [hello, `বলো: "আজ আমরা একটা গল্প পড়ব${st ? `: ${st.title.en} (${st.title.bn})` : ''}।"`,
        'পড়ার আগে ছবি বা শিরোনাম দেখে অনুমান করতে বলো: "গল্পটা কী নিয়ে হবে?"',
        'Listen বোতামে গল্প শোনাও। শিশু শুনুক।', 'এবার শিশু নিজে এক লাইন এক লাইন করে পড়বে। কঠিন শব্দ এলে sound ধরে পড়ার কথা মনে করাও।',
        'পড়া শেষে প্রশ্ন করো: কে, কী, কোথায়। উত্তর গল্প দেখে খুঁজতে বলো।', 'শিশুকে নিজের ভাষায় গল্পটা বলতে বলো (প্রথমে, তারপর, শেষে)।', noAnswer, praise];
      mistakes = ['না পড়ে অনুমান করে উত্তর দেওয়া। গল্পে ফিরে গিয়ে উত্তর খুঁজতে বলো।', 'কঠিন শব্দে থেমে যাওয়া। sound ধরে পড়তে সাহায্য করো।', 'শুধু শব্দ পড়া, অর্থ না বোঝা।'];
      warm = 'গত দিনের গল্পের একটি লাইন জোরে পড়ো (২ মিনিট)।'; main = 'গল্প পড়া, শোনা ও প্রশ্নের উত্তর দেওয়া।';
      guided = 'তুমি এক বাক্য পড়ো, শিশু পরের বাক্য পড়ে।'; independent = 'শিশু নিজে গল্প পড়ে প্রশ্নের উত্তর দেবে।';
      break;
    case 'speak':
      script = [hello, `বলো: "আজ আমরা ইংরেজিতে কথা বলার অনুশীলন করব: ${spec.t.bn}।"`,
        `বাক্য দেখাও: ${spec.p.sen?.slice(0, 3).map(([e, b]) => `"${e}" (${b})`).join('; ') ?? ''}।`, 'Listen বোতাম চাপো। শিশু একবার শুনুক, তারপর বাক্যটি পুনরাবৃত্তি করুক।',
        'শিশু বাক্যগুলো বলার সময় তুমি ধীরে সংশোধন করবে, কিন্তু তাড়াহুড়ো করবে না।', 'ভূমিকা বদলাও: তুমি প্রশ্ন করো, শিশু উত্তর দেয়। তারপর উল্টো।',
        'শিশুকে নিজের জীবন থেকে একটা বাক্য বলতে উৎসাহ দাও।', 'ঐচ্ছিক: Pronunciation Practice পাতায় মাইক্রোফোন ব্যবহার করো (ফল শুধু অনুশীলনের সাহায্য)।', praise];
      mistakes = ['বাংলায় চিন্তা করে ইংরেজিতে শব্দ বদল করা।', 'ভয়ে চুপ করে থাকা। ছোট বাক্যে প্রশংসা করো।', 'th, v, z উচ্চারণে বাংলা বর্ণের ছাপ।'];
      warm = 'Hello! বলে অভিবাদন বিনিময় করো (১ মিনিট)।'; main = 'ছবি বা ঘটনা বর্ণনা করা এবং প্রশ্ন-উত্তর খেলা।';
      guided = 'তুমি বাক্যের শুরু বলো, শিশু শেষ করে।'; independent = 'শিশু নিজে ২-৩টি বাক্যে বলবে।';
      break;
    case 'assess':
      script = [hello, 'বলো: "আজ আমরা দেখব তুমি কী কী শিখেছ। ভুল হলে ঠিক আছে — এখান থেকেও শেখা যায়।"',
        'শিশুকে আশ্বস্ত করো: এটা পরীক্ষা নয়, খেলা। কোনো সময়ের চাপ নেই।', 'শিশু নিজে প্রশ্নগুলো করবে। তুমি সাহায্য করবে না; শুধু প্রযুক্তি সমস্যায় সাহায্য করো।',
        'শেষে ফল দেখাও। কোন skill শক্ত আর কোনটায় আরও অনুশীলন দরকার তা একসাথে দেখো।', 'দুর্বল skill-এর জন্য ২-৩টি আগের পাঠ আবার করার পরিকল্পনা করো।', praise];
      mistakes = ['শিশুকে উত্তর বলে দেওয়া। এতে সঠিক মূল্যায়ন হয় না।', 'ভুল হলে বকা। এতে শিশু ভয় পায়।', 'শুধু MCQ-এর ফল দেখে "শিখে গেছে" ধরে নেওয়া। বানান লেখা ও পড়া শোনাও পরীক্ষা করো।'];
      warm = 'শিশুকে স্বস্তি দেওয়ার জন্য একটি সহজ প্রশ্ন দিয়ে শুরু করো।'; main = 'মূল্যায়নের প্রশ্ন সমাধান।';
      guided = 'প্রয়োজনে প্রশ্ন বুঝিয়ে দাও, উত্তর নয়।'; independent = 'পুরো মূল্যায়ন শিশু নিজে করবে।';
      break;
  }
  if (a?.script) script = a.script;
  if (a?.mistakes) mistakes = a.mistakes;
  if (a?.main) main = a.main;

  const first = (w: Word) => graphemesOf(w)[0];
  const qs: Guide['questions'] = [];
  if (w1) qs.push({ type: 'Recognition', q: `${w1.emoji || ''} ছবিটা দেখে বলো — এটা ইংরেজিতে কী? (${w1.bn})`.trim(), a: `${w1.id} /${w1.ipa}/` });
  if (w2) qs.push({ type: 'Listening', q: `আমি একটি শব্দ বলব: "${w2.id}"। শব্দটার প্রথম sound কোনটা?`, a: `/${splitIpa(w2.ipa)?.[0] ?? ''}/ (${first(w2)})` });
  if (w3) qs.push({ type: 'Listening', q: `"${w3.id}" শব্দটার শেষ sound কোনটা?`, a: `/${splitIpa(w3.ipa)?.slice(-1)[0] ?? ''}/` });
  if (w1) qs.push({ type: 'Speaking', q: `"${w1.id}" শব্দটা ধীরে ধীরে sound ধরে বলো, তারপর জুড়ে বলো।`, a: `${(splitIpa(w1.ipa) ?? []).map((x) => `/${x}/`).join(' ')} → ${w1.id}` });
  if (w2) qs.push({ type: 'Application', q: `"${w2.id}"-এর মতো একই sound দিয়ে শুরু হয় এমন আরেকটি শব্দ বলো।`, a: 'যেকোনো সঠিক শব্দ (শিশুর উত্তর গ্রহণযোগ্য হলে প্রশংসা করো)' });
  if (sen) qs.push({ type: 'Recognition', q: `বাক্যটা পড়ো: "${sen[0]}" — এর অর্থ কী?`, a: sen[1] });
  if (st) qs.push({ type: 'Application', q: `গল্পের প্রশ্ন: ${st.questions[0].q.bn}`, a: st.questions[0].answer });
  if (sight[0]) qs.push({ type: 'Recognition', q: `"${sight[0]}" শব্দটা পড়ো। শব্দটার কোন অংশ কঠিন?`, a: SIGHT_WORDS.find((s) => s.id === sight[0])?.tricky ?? 'সব অংশ sound ধরে পড়া যায়।' });
  if (spec.p.morph) { const [b, d, bn] = spec.p.morph[0]; qs.push({ type: 'Application', q: `"${b}" শব্দের সাথে কী যোগ করলে "${d}" হয়? (${bn})`, a: d.replace(b, '') || d }); }
  if (spec.p.silent) { const [w, l, bn] = spec.p.silent[0]; qs.push({ type: 'Listening', q: `"${w}" (${bn}) শব্দে কোন অক্ষরের sound শোনা যায় না?`, a: l }); }
  if (spec.p.ph?.length) { const p0 = PHONEME_MAP.get(spec.p.ph[0]); if (p0) qs.push({ type: 'Speaking', q: `/${p0.ipa}/ sound-টা তৈরি করার সময় মুখের ভেতরে কী হয়? বলো।`, a: p0.tip.bn }); }
  const lt = spec.p.l?.[0] ? LETTERS.find((l) => l.lower === spec.p.l![0]) : undefined;
  if (lt) qs.push({ type: 'Recognition', q: `অক্ষর ${lt.upper} ${lt.lower}-এর নাম কী, আর শব্দের মধ্যে এর sound কী?`, a: `নাম: "${lt.name}"; sound: /${lt.sound}/` });
  while (qs.length < 5) qs.push({ type: 'Application', q: `আজ শেখা একটা শব্দ দিয়ে বাক্য বলো।`, a: 'শিশুর যেকোনো সঠিক বাক্য।' });

  const base = pool[0] ? pool.slice(0, 3).map((w) => w.id).join(', ') : spec.t.en;
  return {
    prep: { materials: a?.materials ?? materials, prior, minutes: MINUTES[fam] ?? 20, setup: 'শান্ত জায়গায় শিশুর পাশে বসো যাতে স্ক্রিন ও শব্দ দুটোই সে দেখতে ও শুনতে পারে। একটা খাতা ও পেন্সিল কাছে রাখো। শিশুকে কখনো তাড়া দিও না।' },
    script, demo: {
      show: `${fam === 'story' || fam === 'sentence' || fam === 'speak' ? 'বাক্য বা গল্পের লাইন' : 'ছবি ও শব্দ'}: ${list || spec.t.en}।`,
      say: `আগে তুমি স্পষ্ট ও ধীরে বলো, তারপর একটু দ্রুত। শব্দ: ${base}।`,
      ask: 'শিশুকে প্রশ্ন করো: "এটা কী?", "প্রথম sound কোনটা?", "আবার বলো।"',
      child: 'শিশু শুনবে, বলবে, আঙুল দিয়ে অক্ষর বা শব্দ দেখাবে, এবং Practice-এর প্রশ্ন সমাধান করবে।', mistakes,
    },
    questions: qs.slice(0, 8),
    activities: {
      warm, main, guided, independent,
      revision: `দিনের শেষে বা পরের দিন শুরুতে ৫ মিনিট: আজকের শব্দগুলো (${base}) আবার পড়ো এবং একটা করে sound বলো।`,
    },
    homework: [
      `আজ শেখা শব্দগুলো (${base}) কাউকে পড়ে শোনাও।`,
      'ঘরের ৩টি জিনিসের নাম ইংরেজিতে বলো (যে sound শিখেছ তা দিয়ে শুরু হলে ভালো)।',
      'খাতায় আজকের একটি শব্দ ৩ বার লেখো: sound বলতে বলতে লেখো।',
    ],
    checklist: [
      `আজকের sound/pattern (${T}) চিনতে পারে`, 'sound-টা নিজে উচ্চারণ করতে পারে', 'sound-কে অক্ষর বা অক্ষর-জোড়ার সাথে মেলাতে পারে',
      'শব্দের মধ্যে sound চিনতে পারে (শুরু/মাঝ/শেষ)', 'Practice অংশ নিজে (সাহায্য ছাড়া) শেষ করতে পেরেছে',
    ],
  };
}

export const familyOf = (k: Kind): Family => FAMILY[k];
export { phaseOf };
