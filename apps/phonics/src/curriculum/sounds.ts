import type { Letter, Phoneme } from './types';

// The 44 phonemes of British English (Received Pronunciation as the model). Tips are written for Bangla-speaking
// learners and describe the mouth, not a Bangla spelling. Examples are word ids from words.ts.
const P = (id: string, kind: Phoneme['kind'], graphemes: string[], examples: string[], en: string, bn: string, mistake?: string): Phoneme =>
  ({ id, ipa: id, kind, graphemes, examples, tip: { en, bn }, mistake });

export const PHONEMES: Phoneme[] = [
  P('p', 'consonant', ['p'], ['pen', 'pig', 'pin'], 'Lips closed, then a puff of air.', 'দুই ঠোঁট বন্ধ করে হঠাৎ এক ঝলক বাতাস ছাড়ো। হাতের তালু মুখের সামনে ধরলে বাতাস টের পাবে।'),
  P('b', 'consonant', ['b'], ['bed', 'bag', 'bin'], 'Lips closed, voice on.', 'ঠোঁট বন্ধ করে গলার কাঁপুনিসহ ছাড়ো। গলায় হাত রাখলে কাঁপুনি টের পাবে।'),
  P('t', 'consonant', ['t'], ['ten', 'tap', 'top'], 'Tongue tip behind the top teeth, a small puff.', 'জিভের ডগা উপরের দাঁতের একটু পেছনে ঠেকিয়ে বাতাস ছাড়ো।'),
  P('d', 'consonant', ['d'], ['dog', 'dad', 'dig'], 'Same place as /t/ but with voice.', '/t/-এর জায়গাতেই জিভ রাখো, কিন্তু গলার কাঁপুনি দাও।'),
  P('k', 'consonant', ['c', 'k', 'ck'], ['cat', 'cup', 'kid'], 'Back of the tongue touches the roof of the mouth.', 'জিভের পেছনের অংশ তালুতে ঠেকিয়ে বাতাস ছাড়ো। c, k আর ck একই ধ্বনি দেয়।'),
  P('ɡ', 'consonant', ['g'], ['go', 'goat', 'dog'], 'Same place as /k/ but with voice.', '/k/-এর জায়গাতেই, কিন্তু গলার কাঁপুনিসহ।'),
  P('f', 'consonant', ['f', 'ff', 'ph'], ['fish', 'fan', 'fog'], 'Top teeth touch the lower lip, blow air.', 'উপরের দাঁত নিচের ঠোঁটে হালকা ছুঁইয়ে বাতাস ফুঁকো। দুই ঠোঁট এক হয় না।', 'ফ বলার মতো দুই ঠোঁট এক করো না; দাঁত আর নিচের ঠোঁট লাগবে।'),
  P('v', 'consonant', ['v'], ['van', 'vet'], 'Same as /f/ but with voice.', '/f/-এর মতো দাঁত ও নিচের ঠোঁট ছুঁইয়ে, কিন্তু গলার কাঁপুনিসহ।', 'ভ (বাতাসসহ দুই ঠোঁট) নয়। উপরের দাঁত আর নিচের ঠোঁট ছুঁতে হবে।'),
  P('θ', 'consonant', ['th'], ['thin', 'thick', 'bath'], 'Tongue tip between the teeth, blow air, no voice.', 'জিভের ডগা দুই সারি দাঁতের মাঝখানে একটু বের করে বাতাস ফুঁকো। গলার কাঁপুনি নেই।', 'ত বা থ নয়। জিভ দাঁতের ভেতরে ঢুকে গেলে ভুল হয়; ডগা একটু বাইরে থাকবে।'),
  P('ð', 'consonant', ['th'], ['this', 'that', 'then', 'with'], 'Same place as /θ/ but with voice.', '/θ/-এর মতোই জিভ দাঁতের মাঝে রাখো, কিন্তু গলার কাঁপুনিসহ।', 'দ বা ধ নয়। জিভের ডগা দাঁতের মাঝে রেখে কাঁপুনি দাও।'),
  P('s', 'consonant', ['s', 'ss', 'c'], ['sun', 'sit', 'sock'], 'Teeth close, tongue behind them, hiss like a snake.', 'দাঁত কাছাকাছি, জিভ পেছনে। সাপের মতো সরু শিস দাও।'),
  P('z', 'consonant', ['z', 's'], ['zoo', 'zip', 'nose'], 'Same as /s/ but with voice, like a bee.', '/s/-এর জায়গাতেই, কিন্তু গলার কাঁপুনিসহ। মৌমাছির গুনগুনের মতো।', 'জ (/dʒ/) নয়। এখানে জিভ তালু ছোঁয় না, শুধু বাতাস ঘষে বের হয়।'),
  P('ʃ', 'consonant', ['sh'], ['ship', 'shop', 'fish'], 'Lips rounded, tongue pulled back, a long hush.', 'ঠোঁট একটু গোল করে সামনে আনো, জিভ একটু পেছনে। "চুপ!" বলার মতো লম্বা শব্দ।', 'sh একটিই ধ্বনি। s আর h আলাদা করে বলো না।'),
  P('ʒ', 'consonant', ['si', 's'], ['television'], 'Same as /ʃ/ but with voice. Rare in Beginner words.', '/ʃ/-এর মতো, কিন্তু গলার কাঁপুনিসহ। শুরুর শব্দে খুব কম আসে।'),
  P('h', 'consonant', ['h'], ['hat', 'hen', 'hot'], 'Just breathe out through an open mouth.', 'মুখ খোলা রেখে শুধু নিশ্বাস ছাড়ো, যেন আয়না ঝাপসা করছ।'),
  P('tʃ', 'consonant', ['ch', 'tch'], ['chip', 'chin', 'chat'], 'A /t/ that slides into /ʃ/. One sound.', '/t/ দিয়ে শুরু করে সঙ্গে সঙ্গে /ʃ/-এ যাও। দুটো মিলে একটাই ধ্বনি।'),
  P('dʒ', 'consonant', ['j', 'g', 'dge'], ['jam', 'jet', 'jug'], 'Same as /tʃ/ but with voice.', '/tʃ/-এর মতো, কিন্তু গলার কাঁপুনিসহ।'),
  P('m', 'consonant', ['m'], ['man', 'map', 'mud'], 'Lips closed, hum through the nose.', 'ঠোঁট বন্ধ, নাক দিয়ে গুনগুন।'),
  P('n', 'consonant', ['n'], ['net', 'nut', 'nap'], 'Tongue tip behind top teeth, hum through the nose.', 'জিভের ডগা উপরের দাঁতের পেছনে, নাক দিয়ে গুনগুন।'),
  P('ŋ', 'consonant', ['ng', 'n'], ['ring', 'king', 'song'], 'Back of the tongue up, hum through the nose.', 'জিভের পেছন তালুতে ঠেকিয়ে নাক দিয়ে গুনগুন। শব্দের শেষে g আলাদা করে বলো না।', 'ring শব্দে শেষে আলাদা "গ" যোগ করো না। ng একটিই ধ্বনি।'),
  P('l', 'consonant', ['l', 'll'], ['leg', 'lip', 'lid'], 'Tongue tip on the ridge behind the top teeth, voice on.', 'জিভের ডগা উপরের দাঁতের পেছনের উঁচু অংশে ঠেকাও, বাতাস দুই পাশ দিয়ে বের হয়।'),
  P('r', 'consonant', ['r', 'wr'], ['red', 'rat', 'rug'], 'Tongue curls back, does not touch the roof.', 'জিভ একটু পেছনে গুটাও, কিন্তু তালু ছুঁয়ো না। জিভ কাঁপাবে না।', 'জিভ কাঁপিয়ে বা ঝাপটা মেরে বলো না।'),
  P('w', 'consonant', ['w', 'wh'], ['web', 'wet', 'wig'], 'Round the lips, then open quickly.', 'ঠোঁট গোল করে ছোট ফাঁক রাখো, তারপর দ্রুত খোলো।', 'ভ বা ও নয়। দাঁত লাগবে না, ঠোঁট গোল হবে।'),
  P('j', 'consonant', ['y'], ['yes', 'yellow'], 'Tongue high at the front, glide into the next vowel.', 'জিভের সামনের অংশ তালুর কাছে তুলে পরের vowel-এ গড়িয়ে যাও।'),
  P('ɪ', 'short-vowel', ['i'], ['sit', 'pin', 'big'], 'Short, relaxed. Mouth slightly open.', 'ছোট ও ঢিলে ধ্বনি। মুখ সামান্য খোলা।', 'লম্বা "ঈ" (/iː/) নয়। sit আর seat আলাদা শব্দ।'),
  P('e', 'short-vowel', ['e', 'ea'], ['pen', 'bed', 'red'], 'Mouth half open, tongue forward.', 'মুখ অর্ধেক খোলা, জিভ সামনে।'),
  P('æ', 'short-vowel', ['a'], ['cat', 'bag', 'map'], 'Mouth open wide, tongue low and forward.', 'মুখ বেশ চওড়া করে খোলো, জিভ নিচু আর সামনে।', 'বাংলা "আ" নয়। cat-এর a-তে মুখ আরও চওড়া ও সামনে থাকে।'),
  P('ɒ', 'short-vowel', ['o', 'a'], ['dog', 'pot', 'hot'], 'Lips slightly round, mouth open, short.', 'ঠোঁট সামান্য গোল, মুখ খোলা, ধ্বনি ছোট।'),
  P('ʌ', 'short-vowel', ['u', 'o'], ['sun', 'cup', 'bus'], 'Short and open in the middle of the mouth.', 'মুখের মাঝখান থেকে ছোট খোলা ধ্বনি, ঠোঁট গোল হয় না।', 'বাংলা "আ"-এর চেয়ে ছোট। ঠোঁট গোল করো না।'),
  P('ʊ', 'short-vowel', ['oo', 'u'], ['book', 'look', 'foot'], 'Short, lips lightly rounded.', 'ছোট ধ্বনি, ঠোঁট হালকা গোল।', 'লম্বা "উ" (/uː/) নয়। book আর boot আলাদা।'),
  P('ə', 'short-vowel', ['a', 'er', 'or'], ['banana', 'teacher'], 'The "schwa": a weak, lazy sound in unstressed syllables.', 'জোর-না-পড়া syllable-এর দুর্বল, অলস ধ্বনি। teacher-এর শেষ অংশের মতো।'),
  P('iː', 'long-vowel', ['ee', 'ea', 'e'], ['bee', 'sea', 'tea'], 'Long. Lips spread a little, tongue high.', 'লম্বা ধ্বনি, ঠোঁট একটু টানা, জিভ উঁচু।'),
  P('ɑː', 'long-vowel', ['ar', 'a'], ['car', 'star', 'park'], 'Long, mouth wide open, tongue low and back.', 'লম্বা ধ্বনি, মুখ বড় করে খোলা। ডাক্তারের সামনে "আ" বলার মতো।'),
  P('ɔː', 'long-vowel', ['or', 'aw'], ['for', 'corn', 'fork'], 'Long, lips rounded.', 'লম্বা ধ্বনি, ঠোঁট গোল।'),
  P('uː', 'long-vowel', ['oo', 'ue'], ['moon', 'zoo', 'food'], 'Long, lips tightly rounded.', 'লম্বা ধ্বনি, ঠোঁট সরু করে গোল।'),
  P('ɜː', 'long-vowel', ['ir', 'ur', 'er'], ['bird', 'girl', 'turn'], 'Long, lips relaxed, tongue in the middle.', 'লম্বা ধ্বনি, ঠোঁট ঢিলে, জিভ মাঝখানে। শেষে "র" আলাদা করে বলো না।', 'bird-এ শেষের r আলাদা করে বলো না (British উচ্চারণ)।'),
  P('eɪ', 'diphthong', ['ai', 'ay', 'a_e'], ['rain', 'day', 'cake'], 'Glide from /e/ to /ɪ/.', '/e/ থেকে শুরু করে /ɪ/-এর দিকে গড়িয়ে যাও। দুটি অংশ, একটি ধ্বনি।'),
  P('aɪ', 'diphthong', ['i_e', 'igh', 'y'], ['bike', 'kite', 'nine'], 'Glide from /a/ to /ɪ/.', '/a/ থেকে /ɪ/-এ গড়িয়ে যাও।'),
  P('ɔɪ', 'diphthong', ['oi', 'oy'], ['coin', 'toy', 'boy'], 'Glide from /ɔ/ to /ɪ/.', '/ɔ/ থেকে /ɪ/-এ গড়িয়ে যাও।'),
  P('əʊ', 'diphthong', ['oa', 'ow', 'o_e'], ['boat', 'snow', 'home'], 'Glide from /ə/ to /ʊ/.', '/ə/ থেকে /ʊ/-এ গড়িয়ে যাও, ঠোঁট ক্রমে গোল হয়।'),
  P('aʊ', 'diphthong', ['ou', 'ow'], ['house', 'cow', 'town'], 'Glide from /a/ to /ʊ/.', '/a/ থেকে /ʊ/-এ গড়িয়ে যাও।'),
  P('ɪə', 'diphthong', ['ear', 'eer'], ['ear', 'deer'], 'Glide from /ɪ/ to /ə/.', '/ɪ/ থেকে /ə/-এ।'),
  P('eə', 'diphthong', ['air', 'are'], ['chair', 'bear'], 'Glide from /e/ to /ə/.', '/e/ থেকে /ə/-এ।'),
  P('ʊə', 'diphthong', ['ure'], ['pure'], 'Glide from /ʊ/ to /ə/. Less common.', '/ʊ/ থেকে /ə/-এ। কম ব্যবহৃত।'),
];

export const PHONEME_MAP = new Map(PHONEMES.map((p) => [p.id, p]));

// IPA symbols sorted longest first, for splitting a word's IPA into phonemes.
// 'i' is the weak vowel at the end of words like happy and monkey. It is not one of the 44 phonemes (it is heard as a short /ɪ/-like sound).
export const WEAK_I = 'i';
const SYMBOLS = [...PHONEMES.map((p) => p.id), WEAK_I].sort((a, b) => b.length - a.length);

/** Split an IPA string into phonemes. Stress marks and dots are skipped. Returns null if a symbol is not recognised. */
export function splitIpa(ipa: string): string[] | null {
  const out: string[] = [];
  let i = 0;
  while (i < ipa.length) {
    if ('ˈˌ.'.includes(ipa[i])) { i++; continue; }
    const hit = SYMBOLS.find((s) => ipa.startsWith(s, i));
    if (!hit) return null;
    out.push(hit);
    i += hit.length;
  }
  return out;
}

const L = (u: string, name: string, nameIpa: string, sound: string, kw: string[], vowel = false): Letter =>
  ({ upper: u, lower: u.toLowerCase(), name, nameIpa, sound, soundIpa: sound, keyword: kw, vowel });

// Letter names (British). The sound column is the sound the letter most often makes at the start of a word.
export const LETTERS: Letter[] = [
  L('A', 'ay', 'eɪ', 'æ', ['apple', 'ant', 'alligator'], true), L('B', 'bee', 'biː', 'b', ['ball', 'bag', 'bed']),
  L('C', 'see', 'siː', 'k', ['cat', 'cup', 'cap']), L('D', 'dee', 'diː', 'd', ['dog', 'dad', 'duck']),
  L('E', 'ee', 'iː', 'e', ['egg', 'elephant', 'pen'], true), L('F', 'eff', 'ef', 'f', ['fish', 'fan', 'frog']),
  L('G', 'jee', 'dʒiː', 'ɡ', ['goat', 'girl', 'glass']), L('H', 'aitch', 'eɪtʃ', 'h', ['hat', 'hen', 'horse']),
  L('I', 'eye', 'aɪ', 'ɪ', ['pig', 'pin', 'sit'], true), L('J', 'jay', 'dʒeɪ', 'dʒ', ['jam', 'jug', 'jet']),
  L('K', 'kay', 'keɪ', 'k', ['kite', 'kid', 'king']), L('L', 'el', 'el', 'l', ['leg', 'lip', 'lamp']),
  L('M', 'em', 'em', 'm', ['moon', 'man', 'map']), L('N', 'en', 'en', 'n', ['nut', 'net', 'nose']),
  L('O', 'oh', 'əʊ', 'ɒ', ['dog', 'pot', 'orange'], true), L('P', 'pee', 'piː', 'p', ['pen', 'pig', 'pan']),
  L('Q', 'queue', 'kjuː', 'kw', ['queen']), L('R', 'ar', 'ɑː', 'r', ['red', 'rat', 'rain']),
  L('S', 'ess', 'es', 's', ['sun', 'sock', 'snake']), L('T', 'tee', 'tiː', 't', ['ten', 'tap', 'tree']),
  L('U', 'you', 'juː', 'ʌ', ['sun', 'cup', 'umbrella'], true), L('V', 'vee', 'viː', 'v', ['van', 'vet']),
  L('W', 'double you', 'ˈdʌbl juː', 'w', ['web', 'wet', 'window']), L('X', 'ex', 'eks', 'ks', ['box', 'fox']),
  L('Y', 'why', 'waɪ', 'j', ['yes', 'yellow']), L('Z', 'zed', 'zed', 'z', ['zoo', 'zip', 'zebra']),
];
