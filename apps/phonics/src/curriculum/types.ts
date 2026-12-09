export interface Bi { en: string; bn: string }

export type PhonemeKind = 'consonant' | 'short-vowel' | 'long-vowel' | 'diphthong';

export interface Phoneme {
  id: string;            // IPA symbol(s), also the key
  ipa: string;
  kind: PhonemeKind;
  graphemes: string[];   // common spellings
  examples: string[];    // word ids
  tip: Bi;               // how to make the sound
  mistake?: string;      // Bangla note on a common confusion (not a transliteration)
}

export interface Letter {
  upper: string; lower: string;
  name: string;          // spoken form of the letter name (British)
  nameIpa: string;
  sound: string;         // phoneme(s) in IPA the letter usually makes
  soundIpa: string;
  keyword: string[];     // word ids
  vowel: boolean;
}

export type WordCat =
  | 'animals' | 'family' | 'body' | 'colours' | 'numbers' | 'school' | 'food' | 'vehicles' | 'weather'
  | 'clothes' | 'home' | 'nature' | 'actions' | 'feelings' | 'places' | 'things';

export interface Word {
  id: string;            // plain spelling
  g: string;             // spelling split into graphemes with dots, e.g. "sh.i.p"
  ipa: string;           // British IPA, no slashes
  bn: string;
  emoji: string;         // picture stand-in; empty when none fits
  cat: WordCat;
  tags: string[];
}

export interface SightWord { id: string; ipa: string; bn: string; example: string; exampleBn: string; set: 1 | 2 | 3 | 'tricky'; tricky?: string }

export interface StoryQ { q: Bi; options: string[]; answer: string }
export interface Story { id: string; day: number; title: Bi; lines: { en: string; bn: string }[]; questions: StoryQ[] }

export type Skill =
  | 'alphabet' | 'letter-names' | 'letter-sounds' | 'vowels' | 'phonemic' | 'blending' | 'segmenting' | 'cvc'
  | 'digraphs' | 'blends' | 'sight-words' | 'spelling' | 'sentences' | 'fluency' | 'comprehension';

export const SKILLS: { id: Skill; en: string; bn: string }[] = [
  { id: 'alphabet', en: 'Alphabet Recognition', bn: 'বর্ণ চেনা' },
  { id: 'letter-names', en: 'Letter Names', bn: 'বর্ণের নাম' },
  { id: 'letter-sounds', en: 'Letter Sounds', bn: 'বর্ণের ধ্বনি' },
  { id: 'vowels', en: 'Vowel Recognition', bn: 'Vowel চেনা' },
  { id: 'phonemic', en: 'Phonemic Awareness', bn: 'Sound শোনা ও আলাদা করা' },
  { id: 'blending', en: 'Blending', bn: 'Blending' },
  { id: 'segmenting', en: 'Segmenting', bn: 'Segmenting' },
  { id: 'cvc', en: 'CVC Reading', bn: 'CVC word পড়া' },
  { id: 'digraphs', en: 'Digraphs', bn: 'Digraph' },
  { id: 'blends', en: 'Consonant Blends', bn: 'Consonant blend' },
  { id: 'sight-words', en: 'Sight Words', bn: 'Sight word' },
  { id: 'spelling', en: 'Spelling', bn: 'বানান' },
  { id: 'sentences', en: 'Sentence Reading', bn: 'বাক্য পড়া' },
  { id: 'fluency', en: 'Reading Fluency', bn: 'সাবলীল পড়া' },
  { id: 'comprehension', en: 'Comprehension', bn: 'বোঝা' },
];

export type Sight = SightWord['set'];
/** Per-day parameters that choose the words, letters and sentences a lesson uses. */
export interface Params {
  l?: string;                       // focus letters, e.g. "sat"
  w?: string[];                     // explicit word ids
  tag?: string[];                   // word tags (union)
  g?: string[];                     // target graphemes, e.g. ["sh"]
  ph?: string[];                    // target phonemes (IPA)
  st?: string[];                    // story ids
  sw?: Sight[];                     // sight word sets
  sen?: [string, string][];         // sentences [English, Bangla]
  morph?: [string, string, string][];          // [base, derived, Bangla of derived]
  silent?: [string, string, string, string][]; // [word, silent letter, Bangla, emoji]
  phase?: number;
  topic?: string;
}
