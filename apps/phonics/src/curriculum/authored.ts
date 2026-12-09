import type { Card } from './lessons';
import type { Q } from '@/engines/activities';

// Hand-written teaching content for the lessons that are "fully developed". Everything else is built by the same engine
// from the day's own words, so every day still plays; these days add their own explanations and teacher script.
export interface AuthoredLesson {
  cards?: Card[];
  script?: string[];
  mistakes?: string[];
  main?: string;
  materials?: string[];
  extra?: Omit<Q, 'id'>[];
}

const T = (en: string, bn: string, ben: string, bbn: string): Card => ({ kind: 'text', title: { en, bn }, body: { en: ben, bn: bbn } });
const hello = 'শিশুকে হাসিমুখে অভিবাদন জানাও এবং আজ কী শিখবে সংক্ষেপে বলো।';
const close = 'শেষে শিশুকে প্রশংসা করো। আজকের মূল জিনিসটা আরেকবার বলাও, তারপর Homework বুঝিয়ে দাও।';

export const AUTHORED: Record<number, AuthoredLesson> = {
  1: {
    cards: [
      T('Letter name vs letter sound', 'অক্ষরের নাম বনাম অক্ষরের ধ্বনি', 'The NAME of A is "ay". In a word like apple, the letter A says /æ/. To read, we use the sound.', 'A-এর নাম "এই"। কিন্তু apple শব্দে A বলে /æ/। পড়ার সময় আমরা নাম নয়, sound ব্যবহার করি।'),
    ],
    script: [hello,
      'স্ক্রিনে A ও a দেখাও। বলো: "এটা বড় হাতের A, আর এটা ছোট হাতের a। দুটোই একই অক্ষর।"',
      'অক্ষরের নামের Listen বোতাম চাপো ("ay")। শিশু আগে শুনুক, তারপর একসাথে বলো।',
      'এবার sound-এর বোতাম চাপো (/æ/)। বলো: "অক্ষরের নাম আর শব্দের মধ্যে অক্ষর যে sound দেয় — দুটো আলাদা।" মুখ বেশ চওড়া করে খুলে /æ/ বলে দেখাও।',
      'apple, ant, alligator দেখাও। প্রতিটি শব্দ তুমি বলো, তারপর শিশু বলুক। বাংলা অর্থ দেখাও: আপেল, পিঁপড়া, অ্যালিগেটর।',
      'জিজ্ঞাসা করো: "এই তিনটি শব্দ কোন sound দিয়ে শুরু হয়?" (/æ/)। শিশুকে আরও একটি শব্দ খুঁজতে বলো (যেমন axe, add)।',
      'Practice অংশে matching game ও listening প্রশ্নগুলো শিশুকে নিজে করতে দাও। ভুল হলে হিন্ট দেখাও।', close],
    mistakes: ['A-এর নাম "এই" আর sound /æ/ গুলিয়ে ফেলা।', '/æ/-কে বাংলা "আ" বা "অ্যা" ধরে নেওয়া; মুখ আরও চওড়া ও সামনে থাকে।', 'ছোট হাতের a-কে অন্য অক্ষর ভাবা।'],
  },
  2: {
    cards: [T('Same letter, two forms', 'একই অক্ষর, দুই রূপ', 'Capital letters begin names and sentences: Rahim, Bangladesh. Small letters are used for most words.', 'নাম ও বাক্যের শুরুতে বড় হাতের অক্ষর: Rahim, Bangladesh। বেশিরভাগ শব্দে ছোট হাতের অক্ষর।')],
    script: [hello, 'কার্ডে বড় ও ছোট হাতের জোড়া দেখাও: A a, B b, C c… শিশুকে বলো কোনগুলো প্রায় একই (C c, O o, S s)।',
      'শিশু নিজের নামের প্রথম অক্ষর খাতায় বড় হাতের অক্ষরে লিখবে।', 'matching game-এ বড় ও ছোট জোড়া মেলাতে দাও।', close],
  },
  3: {
    cards: [T('Name or sound?', 'নাম না sound?', 'Say "ess" — that is the NAME. Say /s/ — that is the SOUND. In "sun" we hear /s/, not "ess".', '"এস" বললে সেটা নাম। /s/ বললে সেটা sound। "sun" শব্দে আমরা /s/ শুনি, "এস" নয়।')],
    script: [hello, 'দুটো বোতাম দেখাও: নাম আর sound। s অক্ষরের জন্য দুটোই শোনাও।', 'প্রশ্ন করো: "sun শব্দে কোনটা শোনা যায় — নাম না sound?" (sound)',
      'বলো: "পড়ার সময় আমরা sound ধরে পড়ি।" s, a, t, p, i, n-এর নাম ও sound দুটোই অনুশীলন করাও।', 'শিশু নিজে ছবি দেখে প্রথম sound-এর অক্ষর খুঁজবে।', close],
    mistakes: ['sun শব্দকে "এস-ইউ-এন" বলা। sound ধরে পড়াতে হবে।', 'sound-এর শেষে "আ" যোগ করা।'],
  },
  4: {
    cards: [T('Five vowels', 'পাঁচটি Vowel', 'a e i o u are vowels. Every English word has at least one vowel sound. The short sounds are /æ/ /e/ /ɪ/ /ɒ/ /ʌ/.', 'a e i o u হলো vowel। প্রতিটি ইংরেজি শব্দে অন্তত একটি vowel sound থাকে। ছোট sound: /æ/ /e/ /ɪ/ /ɒ/ /ʌ/।')],
    script: [hello, 'পাঁচটি ছবি দেখাও: cat, pen, pin, dog, sun। প্রতিটি শব্দের মাঝের vowel sound আলাদা করে বলো।', 'শিশু একটি করে আঙুল তুলে vowel sound বলুক।',
      'মুখের ভঙ্গি দেখাও: /æ/ চওড়া মুখ, /ɪ/ ছোট ও ঢিলে, /ʌ/ মাঝারি খোলা।', 'vowel sorting অংশে শিশু অক্ষরগুলো আলাদা করবে।', close],
    mistakes: ['short i (/ɪ/)-কে লম্বা "ঈ" বলা। sit আর seat আলাদা।', 'short a-কে বাংলা "আ" বলা।'],
  },
  5: {
    cards: [T('Say your name', 'নিজের নাম বলা', 'A long vowel says its own name: cake, bike, nose, cube. Today we only listen. We learn to read them later.', 'Long vowel নিজের নাম বলে: cake, bike, nose, cube। আজ শুধু শুনব। পড়া আমরা পরে শিখব।')],
    script: [hello, 'cat আর cake পাশাপাশি শোনাও। শিশুকে বলতে বলো কোনটার vowel লম্বা।', 'bike, nose, cube একইভাবে শোনাও।', 'বলো: "পরে শিখব কেন লম্বা হলো — শেষের e-র জন্য।" আজ শুধু শুনে চেনা।', close],
  },
  6: {
    cards: [T('Clean consonants', 'পরিষ্কার Consonant', 'Say consonant sounds short and clean: /m/ not "muh", /t/ not "tuh". Clean sounds blend into words easily.', 'Consonant sound ছোট ও পরিষ্কার বলো: /m/, "মা" নয়; /t/, "টা" নয়। পরিষ্কার sound সহজে শব্দে জোড়া লাগে।')],
    script: [hello, 'অক্ষর s, m, t, p, n, b, d, k — প্রতিটির sound ছোট করে বলো। শিশুকে হাত গলার কাছে রাখতে বলো: /b/, /d/-তে কাঁপুনি আছে, /p/, /t/-তে নেই।', 'ছবি দেখাও ও প্রথম sound বলাও।', 'শিশু প্রতিটি sound-এর জন্য একটি ছবি খুঁজবে।', close],
    mistakes: ['/b/-কে "বা", /p/-কে "পা" বলা।', '/p/ বলার সময় বাতাস না ছাড়া।'],
  },
  7: {
    cards: [T('First sound', 'প্রথম sound', 'Listen: "sun". The first sound is /s/. Now "map": the first sound is /m/. We write the first sound with one letter.', 'শোনো: "sun"। প্রথম sound /s/। এখন "map": প্রথম sound /m/। প্রথম sound আমরা একটি অক্ষর দিয়ে লিখি।')],
    script: [hello, 'কয়েকটি ছবির কার্ড সাজাও: sun, map, tap, pig, net, bus।', 'প্রতিটি ছবির শব্দ বলো (Listen বোতাম চাপো)। শিশুকে প্রথম sound আলাদা করতে বলো।', 'অক্ষর-কার্ড থেকে সঠিকটি তুলে নিতে বলো।', 'ভুল হলে হিন্ট দেখাও: "শব্দটা আবার ধীরে বলো — প্রথম sound কী?"', 'শিশু ঘরের চারপাশ থেকে একই sound দিয়ে শুরু একটি জিনিস খুঁজবে।', close],
    mistakes: ['শব্দের নাম বাংলায় বলে প্রথম sound ধরা।', 'অক্ষরের নামকে প্রথম sound ভাবা (cat-এর প্রথম sound /k/, "সি" নয়)।'],
  },
  8: {
    cards: [T('Last sound', 'শেষ sound', 'In "cat", the last sound is /t/; in "dog", /ɡ/; in "sun", /n/. Listen carefully to the end of the word.', '"cat" শব্দের শেষ sound /t/; "dog"-এর /ɡ/; "sun"-এর /n/। শব্দের শেষটা মন দিয়ে শোনো।')],
    script: [hello, 'একটি শব্দ ধীরে বলো এবং শেষ sound টেনে ধরো: caaat... /t/।', 'শিশু প্রতিটি শব্দের শেষ sound বলুক।', 'একই শেষ sound-এর শব্দ জোড়া মেলাও: cat - bat, dog - log।', close],
  },
  16: {
    cards: [T('Sounds, not letters', 'Sound, অক্ষর নয়', 'Phonemes are sounds. "ship" has THREE phonemes /ʃ/ /ɪ/ /p/ but FOUR letters. We count sounds by listening, not by counting letters.', 'Phoneme মানে sound। "ship" শব্দে চারটি অক্ষর কিন্তু তিনটি phoneme /ʃ/ /ɪ/ /p/। sound গুনতে হয় শুনে, অক্ষর গুনে নয়।')],
    script: [hello, 'বলো: "অক্ষর আমরা দেখি, phoneme আমরা শুনি।" cat শব্দের তিনটি phoneme আঙুলে গুনে দেখাও।', 'dog, sun, pen একইভাবে গোনো।', 'ship শব্দের কথা বলো: অক্ষর চারটি, sound তিনটি। শিশুকে নিজে গুনতে বলো।', 'সেগমেন্টেশন প্রশ্নে শিশু sound-গুলো ক্রমে সাজাবে।', close],
    mistakes: ['অক্ষর গুনে sound-এর সংখ্যা বলা।', 'sound-কে নামের মতো বলা।'],
  },
  17: {
    cards: [T('Three parts', 'তিনটি অংশ', 'A short word has three parts: first (beginning), middle and last (ending). pig = /p/ + /ɪ/ + /ɡ/.', 'ছোট শব্দের তিনটি অংশ: শুরু, মাঝ, শেষ। pig = /p/ + /ɪ/ + /ɡ/।')],
    script: [hello, 'তিনটি ঘর আঁকো: শুরু | মাঝ | শেষ। pig বলো আর প্রতিটি sound একটি ঘরে ফেলো (কয়েন বা বোতাম)।', 'শিশু নিজে dog, sun দিয়ে একই কাজ করবে।', 'মাঝের sound সবচেয়ে কঠিন। এটা নিয়ে বেশি অনুশীলন করাও।', close],
  },
  18: {
    cards: [T('Pushing sounds together', 'sound জোড়া লাগানো', 'Say /b/, then /iː/, then faster: /b/-/iː/ → bee. Two sounds join into one word.', '/b/ বলো, তারপর /iː/, তারপর দ্রুত: /b/-/iː/ → bee। দুটি sound জুড়ে একটি শব্দ হয়।')],
    script: [hello, 'দুই sound-এর শব্দ নিয়ে শুরু: bee, tea, sea, zoo, car। প্রতিটি দুটি sound-এ ভাগ করে বলো।', 'ধীরে বলো, তারপর দ্রুত: b... ee → bee। হাত দিয়ে দুই দিক থেকে টেনে এনে জুড়ে দেখাও।', 'শিশু একই কাজ করবে। বোতাম চাপো আর ছবি বেছে নিতে দাও।', close],
    mistakes: ['দুই sound-এর মাঝে বেশি ফাঁক রাখা।', 'প্রথম sound-এ বাড়তি "আ" যোগ করা।'],
  },
  19: {
    cards: [T('c + a + t', 'c + a + t', '/k/ + /æ/ + /t/ → cat. Say each sound, then join them. The Bangla meaning of cat is বিড়াল.', '/k/ + /æ/ + /t/ → cat। প্রতিটি sound বলো, তারপর জোড়া লাগাও। cat মানে বিড়াল।')],
    script: [hello, 'c, a, t তিনটি টাইল দেখাও। প্রতিটির sound শোনাও। রেকর্ড করা audio না থাকলে তুমি নিজে স্পষ্ট করে বলো, কারণ synthetic voice আলাদা sound ঠিকভাবে বলতে পারে না। শিশুকে একাধিকবার শুনতে দাও।', 'টাইলগুলো আস্তে আস্তে কাছে আনো আর sound জোড়া লাগাও: /k/... /æ/... /t/ → cat।',
      'শব্দটা প্রকাশ করো এবং বাংলা অর্থ বলো: বিড়াল। এখন পুরো শব্দের Listen বোতাম চাপো।', 'শিশুকে তিনটি ছবি দেখিয়ে সঠিকটি বেছে নিতে বলো।', 'আরও কয়েকটি শব্দ একইভাবে করো: bat, hat, map।', 'শিশু নিজে sound-গুলো জোড়া লাগিয়ে পড়বে।', close],
    mistakes: ['/k/-কে "ক" ও /t/-কে "ট" বলা। sound ছোট ও পরিষ্কার রাখতে হবে।', 'জোড়া লাগানোর আগে থেমে যাওয়া।'],
  },
  20: {
    cards: [T('C - V - C', 'C - V - C', 'CVC words have three sounds: Consonant, Vowel, Consonant. Each letter makes one sound: d-o-g.', 'CVC শব্দে তিনটি sound: Consonant, Vowel, Consonant। প্রতিটি অক্ষর একটি sound দেয়: d-o-g।')],
    script: [hello, 'ডিম-সাদা রঙের তিনটি ঘর আঁকো: C | V | C। শব্দ বসাও: d | o | g। C-কে এক রং, V-কে অন্য রং দাও।', 'শিশু নিজে sun, pen, pig বসাবে।', 'বলো: "vowel সবসময় মাঝখানে।"', close],
  },
  21: {
    cards: [T('Short a', 'Short a', 'Short a says /æ/. Open your mouth wide: cat, bag, map, hat, man. Do not say the Bangla "আ".', 'Short a বলে /æ/। মুখ চওড়া করে খোলো: cat, bag, map, hat, man। বাংলা "আ" বোলো না।')],
    script: [hello, 'আয়নার সামনে /æ/ বলো, মুখ চওড়া হচ্ছে কি না দেখাও।', 'cat, bag, map, hat, man — প্রতিটি শব্দ ধরে ধরে blending করো।', 'শিশু টাইল সাজিয়ে একটা শব্দ বানাবে (c-a-t)।', 'একটি অক্ষর বদলাও: cat → hat → map।', close],
    mistakes: ['/æ/-কে "আ" বা "এ" বলা।'],
  },
  22: { cards: [T('Short e', 'Short e', 'Short e says /e/: pen, hen, bed, red, leg. The mouth is half open.', 'Short e বলে /e/: pen, hen, bed, red, leg। মুখ অর্ধেক খোলা।')], script: [hello, '/e/ বলে মুখের আকার দেখাও (অর্ধেক খোলা, ঠোঁট টানা নয়)।', 'pen, hen, bed, red, leg দিয়ে blending।', 'শিশু আগের দিনের short a-র সাথে তুলনা করবে: hat বনাম hen।', close] },
  23: { cards: [T('Short i', 'Short i', 'Short i says /ɪ/: sit, pin, pig, big, lip. It is quick and relaxed.', 'Short i বলে /ɪ/: sit, pin, pig, big, lip। ছোট ও ঢিলে।')], script: [hello, 'sit আর seat পাশাপাশি শোনাও: /ɪ/ ছোট, /iː/ লম্বা।', 'pin, pig, big, lip দিয়ে blending।', 'শিশু নিজে sit-কে লম্বা করে seat বানিয়ে দেখাবে — তফাত শুনবে।', close], mistakes: ['/ɪ/-কে লম্বা "ঈ" বলা।'] },
  24: { cards: [T('Short o', 'Short o', 'Short o says /ɒ/: dog, pot, hot, log, mop. Round your lips a little.', 'Short o বলে /ɒ/: dog, pot, hot, log, mop। ঠোঁট একটু গোল।')], script: [hello, '/ɒ/ বলে ঠোঁটের আকার দেখাও (সামান্য গোল)।', 'dog, pot, hot, log, mop দিয়ে blending।', 'শিশু "hot" বলে হাত দিয়ে গরম বোঝাবে।', close], mistakes: ['/ɒ/-কে বাংলা "অ" বা "ও" বলা।'] },
  25: { cards: [T('Short u', 'Short u', 'Short u says /ʌ/: sun, cup, bus, nut, mug. Lips relaxed, mouth open in the middle.', 'Short u বলে /ʌ/: sun, cup, bus, nut, mug। ঠোঁট ঢিলে, মুখ মাঝামাঝি খোলা।')], script: [hello, '/ʌ/ ছোট করে বলো (অস্পষ্ট "আ"-এর মতো, ঠোঁট গোল না)।', 'sun, cup, bus, nut, mug দিয়ে blending।', 'পাঁচটি vowel-এর শব্দ মিশিয়ে শিশুকে vowel বলতে বলো।', close], mistakes: ['/ʌ/-কে লম্বা "আ" বা "উ" বলা।'] },
  26: {
    script: [hello, 'একটি CVC শব্দ দেখাও: hot। sound ধরে পড়ো: /h/ /ɒ/ /t/ → hot।', 'শিশুকে কয়েকটি শব্দ ধীরে ধীরে পড়তে দাও। প্রতিটি sound-এ আঙুল রাখতে বলো।', 'তারপর ছোট গল্প "The Cat on the Mat" পড়াও: আগে তুমি পড়ো, তারপর শিশু।', 'গল্পের প্রশ্ন করো: বিড়ালটা কোথায় বসল?', close],
  },
  28: {
    cards: [T('Pull a word apart', 'শব্দ ভেঙে ফেলো', 'Segmenting is the opposite of blending. Say "pig", then pull it into /p/ /ɪ/ /ɡ/. Tap once for each sound.', 'Segmenting হলো blending-এর উল্টো। "pig" বলো, তারপর ভেঙে ফেলো /p/ /ɪ/ /ɡ/। প্রতিটি sound-এ একবার টোকা দাও।')],
    script: [hello, 'টেবিলে তিনটি বোতাম বা কয়েন রাখো। শব্দ বলো: "pig"। প্রতিটি sound-এ একটি করে কয়েন সরাও।', 'শিশু একই কাজ করবে: dog, sun, hen।', 'sound গুনে বলো: "কয়টি sound?"', 'টাইল সাজিয়ে শব্দ লেখাও।', close],
  },
  31: {
    cards: [T('Two letters, one sound', 'দুই অক্ষর, এক sound', 'In "ship", the letters s and h stay together and make one sound /ʃ/. So "ship" has 3 sounds, not 4.', '"ship" শব্দে s আর h একসাথে একটি sound /ʃ/ দেয়। তাই "ship"-এ ৩টি sound, ৪টি নয়।')],
    script: [hello, 'ছয়টি digraph কার্ডে লেখো: sh, ch, th, wh, ck, ng।', 'বলো: "দুটি অক্ষর, কিন্তু একটি sound।" ship, chip, thin, when, duck, ring শব্দ বলো।', 'Blend-এর সাথে তুলনা করো: black-এ b আর l দুটি sound আলাদা শোনা যায়।', 'শিশুকে শব্দ শুনিয়ে জিজ্ঞাসা করো কয়টি sound।', close],
    mistakes: ['sh-কে s + h দুটি আলাদা sound ভাবা।', 'digraph আর blend গুলিয়ে ফেলা।'],
  },
  32: {
    cards: [
      T('One sound: /ʃ/', 'একটি sound: /ʃ/', 'The letters s and h together make /ʃ/. Round your lips and say a long "shhh".', 's আর h একসাথে /ʃ/ sound দেয়। ঠোঁট গোল করে লম্বা "শ্শ্শ্" বলো।'),
      { kind: 'compare', title: { en: 'With and without the digraph', bn: 'Digraph সহ ও ছাড়া' }, a: { label: 'sh = one sound /ʃ/', ids: ['ship', 'shop', 'fish'] }, b: { label: 'No digraph', ids: ['sit', 'sun', 'sock'] } },
    ],
    script: [hello, 'ship, shop, fish — তিনটি ছবি দেখাও ও Listen বোতামে শোনাও।', 'sh অক্ষর দুটি রং করে বা ঘিরে দেখাও (Highlighted grapheme)। বলো: "এই দুটো একসাথে একটি sound।"', 'ship আর sit তুলনা করো: sh একটি sound, s আরেকটি sound।',
      'মুখের ভঙ্গি: ঠোঁট গোল, জিভ পেছনে, বাতাস বের হচ্ছে। আয়নার সামনে করে দেখাও।', 'Practice অংশে matching ও reading challenge করাও।', close],
    mistakes: ['sh-কে "স-হ" পড়া।', 'sh-কে বাংলা "শ" বা "ছ" বলা। ঠোঁট গোল রাখলে ঠিক হয়।'],
  },
  33: { cards: [T('One sound: /tʃ/', 'একটি sound: /tʃ/', 'ch says /tʃ/: chip, chin, chat, lunch. Start like /t/ and slide into /ʃ/.', 'ch বলে /tʃ/: chip, chin, chat, lunch। /t/ দিয়ে শুরু করে /ʃ/-এ গড়িয়ে যাও।')], script: [hello, 'chip, chin, chat, lunch শোনাও।', 'ch ঘিরে দেখাও; বলো: "এটা ট আর শ নয়, একটাই sound।"', 'sh আর ch পাশাপাশি তুলনা করো: ship / chip।', close], mistakes: ['ch-কে বাংলা "চ" বলা। ইংরেজি /tʃ/ ঠোঁট একটু সামনে আনে।'] },
  34: { cards: [T('Two th sounds', 'th-এর দুটি sound', 'th has an unvoiced /θ/ (thin, bath) and a voiced /ð/ (this, that). Tongue tip between the teeth for both.', 'th-এর দুটি sound: কাঁপুনিহীন /θ/ (thin, bath) আর কাঁপুনিসহ /ð/ (this, that)। দুটোতেই জিভের ডগা দাঁতের মাঝে।')], script: [hello, 'আয়নায় জিভ দাঁতের মাঝে রাখা দেখাও।', 'thin বলে বাতাস ফুঁকো (গলা কাঁপে না)।', 'this বলে গলায় হাত রাখো (কাঁপুনি আছে)।', 'শিশুকে আয়নায় নিজে করতে বলো।', close], mistakes: ['/θ/-কে ত বা থ বলা।', '/ð/-কে দ বা ধ বলা।', 'জিভ দাঁতের ভেতরে ঢুকিয়ে ফেলা।'] },
  37: { cards: [T('The sound /ŋ/', 'sound /ŋ/', 'ng makes one nasal sound /ŋ/: ring, king, song. There is no separate /g/ sound at the end.', 'ng একটি নাকের sound /ŋ/ দেয়: ring, king, song। শেষে আলাদা /g/ sound নেই।')], script: [hello, 'ring, king, song শোনাও।', 'জিভের পেছন তালুতে ঠেকিয়ে নাক দিয়ে গুনগুন করে /ŋ/ করো।', 'বলো: "ring-এর শেষে গ শোনা যায় না।"', 'গল্প "The Ship and the Fish" পড়ে sh ও ng চিনতে বলো।', close], mistakes: ['ring-কে "রিঙ্গ" বা "রিং-গ" বলা।'] },
  38: { cards: [T('Blends: separate sounds', 'Blend: আলাদা sound', 'In a blend like st or bl, you can hear both sounds one after the other: s-t-o-p.', 'st বা bl-এর মতো blend-এ দুটি sound-ই একটার পর একটা শোনা যায়: s-t-o-p।')], script: [hello, 'stop শব্দ বলো এবং প্রতিটি sound আলাদা করে গোনো: s-t-o-p (চারটি)।', 'sh-এর সাথে তুলনা করো: ship তিনটি sound, stop চারটি।', 'ছোট শব্দ দিয়ে blending করো।', close], mistakes: ['blend-এর মাঝে বাড়তি vowel ঢুকিয়ে দেওয়া (stop-কে "সিটপ" বলা)।'] },
  43: { cards: [T('Say your name', 'নিজের নাম বলো', 'A long vowel says its name: /eɪ/ /aɪ/ /əʊ/ /iː/ /uː/. We find them in cake, bike, home, tree and moon.', 'Long vowel নিজের নাম বলে: /eɪ/ /aɪ/ /əʊ/ /iː/ /uː/। cake, bike, home, tree, moon-এ আমরা এগুলো পাই।')], script: [hello, 'cat আর cake পাশাপাশি শোনাও; তফাত বোঝাও।', 'পাঁচটি long vowel ও উদাহরণ একটি একটি করে শোনাও।', 'বলো: "লম্বা vowel লেখার অনেক উপায় আছে: a_e, ai, ay..."', 'শিশুকে শুনে vowel চিনতে বলো।', close] },
  44: { cards: [T('The silent helper', 'নীরব সাহায্যকারী', 'The final e is silent, but it makes the first vowel say its name: cap → cape, kit → kite, hop → hope, cub → cube.', 'শেষের e নীরব, কিন্তু আগের vowel-কে নিজের নাম বলতে সাহায্য করে: cap → cape, kit → kite, hop → hope, cub → cube।')], script: [hello, 'cap লিখো, পড়াও। তারপর শেষে e জুড়ে দাও: cape। শিশু পার্থক্য শুনুক।', 'kit → kite, hop → hope, cub → cube।', 'বলো: "e আওয়াজ দেয় না, কিন্তু বদলে দেয়।"', 'শিশু নিজে শব্দ জোড়া বানাবে।', close], mistakes: ['শেষের e-কে উচ্চারণ করা (cake-কে "কেক-এ" বলা)।'] },
  45: { cards: [T('ai and ay', 'ai ও ay', 'ai and ay both say /eɪ/. ai is in the middle (rain, train); ay is at the end (day, play).', 'ai ও ay দুটোই /eɪ/। ai শব্দের মাঝে (rain, train), ay শেষে (day, play)।')], script: [hello, 'rain, train, snail, day, play, way শোনাও।', 'ai আর ay ঘিরে দেখাও; দুটোর sound এক।', 'বলো: "মাঝে ai, শেষে ay।"', 'শিশুকে বানান বসাতে বলো: r_n → ai।', close] },
  46: { cards: [T('ee and ea', 'ee ও ea', 'ee and ea both say /iː/: see, tree, sleep, tea, sea, meat.', 'ee ও ea দুটোই /iː/: see, tree, sleep, tea, sea, meat।')], script: [hello, 'see, tree, sleep, tea, sea, meat শোনাও।', 'ee ও ea আলাদা রঙে লেখো।', 'বলো: "একই sound, দুইভাবে লেখা। বানান মনে রাখতে হবে।"', close] },
  51: {
    cards: [T('Sound it out', 'sound ধরে পড়ো', 'Many sight words can be sounded out: it, and, not, up. For tricky ones, we find the tricky part and remember it.', 'অনেক sight word sound ধরে পড়া যায়: it, and, not, up। কঠিনগুলোর কঠিন অংশ খুঁজে মনে রাখি।')],
  },
  55: { cards: [T('Find the tricky part', 'কঠিন অংশ খোঁজো', 'In "said", the ai says /e/. In "one", the o says /w ʌ/. Mark the tricky part and read the word in a sentence.', '"said" শব্দে ai বলে /e/। "one" শব্দে o বলে /w ʌ/। কঠিন অংশ চিহ্নিত করো আর শব্দটা বাক্যে পড়ো।')], script: [hello, 'শব্দ-কার্ড দেখাও: said, one, what, where, who।', 'প্রতিটির কঠিন অংশে দাগ দাও এবং কেন কঠিন তা বলো।', 'বাক্য পড়াও: "I have one pen."', 'শিশুকে একটি বাক্যে শব্দ বসাতে বলো।', close] },
  65: {
    cards: [T('Read word by word, then together', 'শব্দ ধরে ধরে, তারপর একসাথে', 'Each word is highlighted as it is read. First read slowly, word by word. Then read the whole sentence smoothly.', 'পড়ার সময় প্রতিটি শব্দ আলোকিত হয়। প্রথমে ধীরে, শব্দ ধরে। তারপর পুরো বাক্য একটানা পড়ো।')],
    script: [hello, 'বাক্য দেখাও: "The cat is on the mat." শিশুকে আঙুল দিয়ে শব্দ ধরে ধরে পড়তে বলো।', 'Listen বোতামে বাক্যটা শোনাও; প্রতিটি শব্দ আলোকিত হবে। শিশু শব্দ অনুসরণ করুক।', 'বাংলা অর্থ দেখাও: বিড়ালটা মাদুরের উপরে।', 'প্রশ্ন করো: "বিড়ালটা কোথায়?" "মাদুরের উপরে কে?"', 'শব্দ-কার্ড দিয়ে বাক্য সাজাতে বলো।', 'Practice-এ শব্দ সাজানো ও ছবি মেলানো করাও।', close],
    extra: [
      { activity: 'comprehension', skill: 'comprehension', fmt: 'choice', production: false, prompt: { en: 'Where is the cat?', bn: 'বিড়ালটা কোথায়?' }, passage: [{ en: 'The cat is on the mat.', bn: 'বিড়ালটা মাদুরের উপরে।' }], options: [{ id: 'on the mat', label: 'on the mat' }, { id: 'in the bag', label: 'in the bag' }, { id: 'on the bed', label: 'on the bed' }], answer: 'on the mat', hint: { en: 'Read the sentence again.', bn: 'বাক্যটা আবার পড়ো।' }, explain: { en: 'The cat is on the mat.', bn: 'বিড়ালটা মাদুরের উপরে।' } },
      { activity: 'comprehension', skill: 'comprehension', fmt: 'choice', production: false, prompt: { en: 'What is on the mat?', bn: 'মাদুরের উপরে কী?' }, passage: [{ en: 'The cat is on the mat.', bn: 'বিড়ালটা মাদুরের উপরে।' }], options: [{ id: 'the cat', label: 'the cat' }, { id: 'the dog', label: 'the dog' }, { id: 'the hen', label: 'the hen' }], answer: 'the cat', hint: { en: 'Find the word after "The".', bn: '"The"-এর পরের শব্দটা খোঁজো।' }, explain: { en: 'The cat is on the mat.', bn: 'বিড়ালটা মাদুরের উপরে।' } },
    ],
  },
  67: { cards: [T('Stop or ask', 'থামো, না জিজ্ঞাসা করো', 'A full stop (.) means the sentence is finished. A question mark (?) means someone is asking. Our voice goes up at the end of a question.', 'দাঁড়ি (.) মানে বাক্য শেষ। প্রশ্নচিহ্ন (?) মানে কেউ জিজ্ঞাসা করছে। প্রশ্নের শেষে গলা উপরে ওঠে।')], script: [hello, 'দুটি বাক্য পাশাপাশি দেখাও: "It is a cat." আর "Is it a cat?"', 'পড়ার সুরের পার্থক্য বোঝাও।', 'শিশু প্রতিটি বাক্যের শেষে সঠিক চিহ্ন বসাবে।', close] },
  87: { cards: [T('A simple pattern', 'একটি সহজ pattern', 'To describe a picture say: I see a ... It is ... It can ... Example: I see a cat. It is big. It can run.', 'ছবির বর্ণনা দিতে বলো: I see a ... It is ... It can ... উদাহরণ: I see a cat. It is big. It can run।')], script: [hello, 'একটি ছবি দেখাও (যেমন বিড়াল)। বলো: "I see a cat."', 'শিশুকে pattern ধরে ধরে বলতে সাহায্য করো: I see a ... It is ... It can ...', 'ভূমিকা বদলাও: শিশু ছবি বেছে নেবে, তুমি প্রশ্ন করবে: What do you see?', 'শিশু যা বলে তা প্রশংসা করো; ছোট ভুল পরে ধীরে ঠিক করো।', close] },
  91: { cards: [T('One asks, one answers', 'একজন প্রশ্ন, একজন উত্তর', 'In a conversation, one person asks and the other answers. "What is your name?" — "My name is Nadia."', 'কথোপকথনে একজন প্রশ্ন করে, অন্যজন উত্তর দেয়। "What is your name?" — "My name is Nadia."')], script: [hello, 'দুজন সুতার পুতুল বা কাগজের মুখ ধরে অভিনয় করো।', 'প্রশ্ন ও উত্তর বলো: What is your name? / My name is ...।', 'ভূমিকা বদলাও। শিশু প্রশ্ন করবে, তুমি উত্তর দেবে।', 'আরও প্রশ্ন যোগ করো: How old are you? / I am seven।', close] },
};
