import type { SightWord } from './types';

// High-frequency words. "Tricky" words have a part that does not follow the pattern taught so far; the note says which part.
// [word, IPA, Bangla, example, example Bangla, set, tricky part]
type R = [string, string, string, string, string, SightWord['set'], string?];

const ROWS: R[] = [
  // Set 1
  ['the', 'ðə', '(নির্দিষ্ট করে বোঝায়)', 'The cat is on the mat.', 'বিড়ালটা মাদুরের উপরে।', 1],
  ['a', 'ə', 'একটি', 'A dog can run.', 'একটা কুকুর দৌড়াতে পারে।', 1],
  ['is', 'ɪz', 'হয়/আছে', 'The sun is hot.', 'সূর্য গরম।', 1],
  ['in', 'ɪn', 'ভেতরে', 'The pen is in the bag.', 'কলমটা ব্যাগের ভেতরে।', 1],
  ['it', 'ɪt', 'এটা', 'It is a hen.', 'এটা একটা মুরগি।', 1],
  ['on', 'ɒn', 'উপরে', 'The cup is on the mat.', 'কাপটা মাদুরের উপরে।', 1],
  ['and', 'ænd', 'এবং', 'A cat and a dog.', 'একটা বিড়াল আর একটা কুকুর।', 1],
  ['at', 'æt', 'এ/তে', 'Look at the sun.', 'সূর্যের দিকে তাকাও।', 1],
  ['can', 'kæn', 'পারা', 'I can run.', 'আমি দৌড়াতে পারি।', 1],
  ['not', 'nɒt', 'না', 'It is not hot.', 'এটা গরম না।', 1],
  ['up', 'ʌp', 'উপরে', 'Look up.', 'উপরে তাকাও।', 1],
  ['we', 'wiː', 'আমরা', 'We can sit.', 'আমরা বসতে পারি।', 1],
  // Set 2
  ['I', 'aɪ', 'আমি', 'I like rice.', 'আমি ভাত পছন্দ করি।', 2, 'The letter I says its name here, not /ɪ/.'],
  ['to', 'tuː', 'দিকে/কে', 'We go to school.', 'আমরা স্কুলে যাই।', 2, 'The o says /uː/.'],
  ['go', 'ɡəʊ', 'যাওয়া', 'Let us go home.', 'চলো বাড়ি যাই।', 2, 'The o says its name /əʊ/.'],
  ['no', 'nəʊ', 'না', 'No, thank you.', 'না, ধন্যবাদ।', 2, 'The o says its name /əʊ/.'],
  ['he', 'hiː', 'সে (ছেলে)', 'He is my brother.', 'সে আমার ভাই।', 2],
  ['she', 'ʃiː', 'সে (মেয়ে)', 'She is my sister.', 'সে আমার বোন।', 2],
  ['me', 'miː', 'আমাকে', 'Look at me.', 'আমার দিকে তাকাও।', 2],
  ['my', 'maɪ', 'আমার', 'This is my bag.', 'এটা আমার ব্যাগ।', 2],
  ['you', 'juː', 'তুমি', 'You are good.', 'তুমি ভালো।', 2, 'The ou says /uː/.'],
  ['are', 'ɑː', '(তুমি/আমরা) হও/আছ', 'You are kind.', 'তুমি দয়ালু।', 2, 'The are says /ɑː/.'],
  ['was', 'wɒz', 'ছিল', 'It was a big dog.', 'ওটা একটা বড় কুকুর ছিল।', 2, 'The a says /ɒ/ and the s says /z/.'],
  ['his', 'hɪz', 'তার (ছেলের)', 'His hat is red.', 'তার টুপিটা লাল।', 2, 'The s says /z/.'],
  // Set 3
  ['said', 'sed', 'বলল', 'Mum said stop.', 'মা বলল থামো।', 3, 'The ai says /e/.'],
  ['have', 'hæv', 'আছে/থাকা', 'I have a pen.', 'আমার একটা কলম আছে।', 3, 'English words do not end in v alone; the e is silent.'],
  ['like', 'laɪk', 'পছন্দ করা', 'I like mangoes.', 'আমি আম পছন্দ করি।', 3],
  ['they', 'ðeɪ', 'তারা', 'They can run.', 'তারা দৌড়াতে পারে।', 3, 'The ey says /eɪ/.'],
  ['with', 'wɪð', 'সঙ্গে', 'Come with me.', 'আমার সঙ্গে এসো।', 3],
  ['for', 'fɔː', 'জন্য', 'This is for you.', 'এটা তোমার জন্য।', 3],
  ['of', 'ɒv', 'এর', 'A cup of tea.', 'এক কাপ চা।', 3, 'The f says /v/.'],
  ['do', 'duː', 'করা', 'What do you do?', 'তুমি কী করো?', 3, 'The o says /uː/.'],
  ['some', 'sʌm', 'কিছু', 'Some rice, please.', 'একটু ভাত দাও।', 3, 'The o says /ʌ/ and the e is silent.'],
  ['come', 'kʌm', 'আসা', 'Come here.', 'এখানে এসো।', 3, 'The o says /ʌ/ and the e is silent.'],
  ['there', 'ðeə', 'ওখানে', 'The ball is there.', 'বলটা ওখানে।', 3, 'The ere says /eə/.'],
  ['little', 'ˈlɪtl', 'ছোট', 'A little bird.', 'একটা ছোট পাখি।', 3],
  // Tricky words
  ['one', 'wʌn', 'এক', 'I have one pen.', 'আমার একটা কলম আছে।', 'tricky', 'The o says /w ʌ/. It does not look like its sound.'],
  ['two', 'tuː', 'দুই', 'Two ducks swim.', 'দুটো হাঁস সাঁতার কাটছে।', 'tricky', 'The w is silent.'],
  ['what', 'wɒt', 'কী', 'What is that?', 'ওটা কী?', 'tricky', 'The a says /ɒ/.'],
  ['when', 'wen', 'কখন', 'When can we go?', 'আমরা কখন যেতে পারি?', 'tricky', 'wh says /w/.'],
  ['where', 'weə', 'কোথায়', 'Where is my bag?', 'আমার ব্যাগ কোথায়?', 'tricky', 'The ere says /eə/.'],
  ['who', 'huː', 'কে', 'Who is that?', 'ওটা কে?', 'tricky', 'The w is silent; o says /uː/.'],
  ['were', 'wɜː', 'ছিলাম/ছিলে/ছিল', 'We were happy.', 'আমরা খুশি ছিলাম।', 'tricky', 'The ere says /ɜː/.'],
  ['could', 'kʊd', 'পারতাম', 'I could see it.', 'আমি এটা দেখতে পেতাম।', 'tricky', 'The l is silent; ou says /ʊ/.'],
  ['said', 'sed', 'বলল', 'He said hello.', 'সে হ্যালো বলল।', 'tricky', 'The ai says /e/.'],
  ['friend', 'frend', 'বন্ধু', 'She is my friend.', 'সে আমার বন্ধু।', 'tricky', 'The ie says /e/.'],
  ['school', 'skuːl', 'স্কুল', 'I go to school.', 'আমি স্কুলে যাই।', 'tricky', 'ch says /k/ here; oo says /uː/.'],
  ['was', 'wɒz', 'ছিল', 'It was fun.', 'এটা মজার ছিল।', 'tricky', 'a says /ɒ/.'],
];

const seen = new Set<string>();
export const SIGHT_WORDS: SightWord[] = ROWS.map(([id, ipa, bn, example, exampleBn, set, tricky]) => ({ id, ipa, bn, example, exampleBn, set, tricky }))
  .filter((w) => { const k = `${w.id}:${w.set}`; if (seen.has(k)) return false; seen.add(k); return true; });

export const sightSet = (s: SightWord['set']): SightWord[] => SIGHT_WORDS.filter((w) => w.set === s);
