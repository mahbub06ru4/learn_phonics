import type { Word, WordCat } from './types';

// Every entry: [graphemes split by dots, British IPA, Bangla meaning, picture emoji (or ''), category, tags].
// Tags name the phonics pattern a word teaches. 'me' = split digraph (magic e); those words are exempt from the
// letters-equal-sounds check because the final e is silent. 'x' = a letter that makes two sounds.
type Row = [string, string, string, string, WordCat, string];

const ROWS: Row[] = [
  // ---- CVC: short a
  ['c.a.t', 'kæt', 'বিড়াল', '🐱', 'animals', 'cvc a'], ['b.a.t', 'bæt', 'বাদুড়', '🦇', 'animals', 'cvc a'],
  ['m.a.p', 'mæp', 'মানচিত্র', '🗺️', 'things', 'cvc a'], ['h.a.t', 'hæt', 'টুপি', '🎩', 'clothes', 'cvc a'],
  ['m.a.n', 'mæn', 'পুরুষ মানুষ', '👨', 'family', 'cvc a'], ['p.a.n', 'pæn', 'কড়াই', '🍳', 'home', 'cvc a'],
  ['c.a.p', 'kæp', 'টুপি (ক্যাপ)', '🧢', 'clothes', 'cvc a'], ['b.a.g', 'bæɡ', 'ব্যাগ', '👜', 'school', 'cvc a'],
  ['j.a.m', 'dʒæm', 'জ্যাম', '', 'food', 'cvc a'], ['d.a.d', 'dæd', 'বাবা', '👨', 'family', 'cvc a'],
  ['s.a.d', 'sæd', 'দুঃখী', '😢', 'feelings', 'cvc a'], ['r.a.t', 'ræt', 'ইঁদুর', '🐀', 'animals', 'cvc a'],
  ['n.a.p', 'næp', 'ছোট ঘুম', '😴', 'actions', 'cvc a'], ['t.a.p', 'tæp', 'কল', '🚰', 'home', 'cvc a'],
  ['v.a.n', 'væn', 'ভ্যান গাড়ি', '🚐', 'vehicles', 'cvc a'], ['f.a.n', 'fæn', 'পাখা', '', 'home', 'cvc a'],
  ['l.a.p', 'læp', 'কোল', '', 'body', 'cvc a'], ['g.a.p', 'ɡæp', 'ফাঁক', '', 'things', 'cvc a'],
  // ---- CVC: short e
  ['p.e.n', 'pen', 'কলম', '🖊️', 'school', 'cvc e'], ['h.e.n', 'hen', 'মুরগি', '🐔', 'animals', 'cvc e'],
  ['b.e.d', 'bed', 'বিছানা', '🛏️', 'home', 'cvc e'], ['r.e.d', 'red', 'লাল', '🔴', 'colours', 'cvc e'],
  ['l.e.g', 'leɡ', 'পা', '🦵', 'body', 'cvc e'], ['w.e.b', 'web', 'মাকড়সার জাল', '🕸️', 'nature', 'cvc e'],
  ['j.e.t', 'dʒet', 'জেট বিমান', '✈️', 'vehicles', 'cvc e'], ['n.e.t', 'net', 'জাল', '🥅', 'things', 'cvc e'],
  ['w.e.t', 'wet', 'ভেজা', '💧', 'weather', 'cvc e'], ['t.e.n', 'ten', 'দশ', '🔟', 'numbers', 'cvc e'],
  ['p.e.t', 'pet', 'পোষা প্রাণী', '🐶', 'animals', 'cvc e'], ['v.e.t', 'vet', 'পশুর ডাক্তার', '', 'family', 'cvc e'],
  ['y.e.s', 'jes', 'হ্যাঁ', '', 'actions', 'cvc e'], ['g.e.t', 'ɡet', 'পাওয়া', '', 'actions', 'cvc e'],
  // ---- CVC: short i
  ['s.i.t', 'sɪt', 'বসা', '', 'actions', 'cvc i'], ['p.i.n', 'pɪn', 'পিন', '📌', 'school', 'cvc i'],
  ['p.i.g', 'pɪɡ', 'শূকর', '🐷', 'animals', 'cvc i'], ['b.i.g', 'bɪɡ', 'বড়', '', 'things', 'cvc i'],
  ['d.i.g', 'dɪɡ', 'খোঁড়া', '', 'actions', 'cvc i'], ['l.i.d', 'lɪd', 'ঢাকনা', '', 'home', 'cvc i'],
  ['h.i.t', 'hɪt', 'আঘাত করা', '', 'actions', 'cvc i'], ['f.i.n', 'fɪn', 'মাছের পাখনা', '', 'animals', 'cvc i'],
  ['t.i.n', 'tɪn', 'টিনের কৌটা', '', 'things', 'cvc i'], ['w.i.g', 'wɪɡ', 'পরচুলা', '', 'clothes', 'cvc i'],
  ['z.i.p', 'zɪp', 'চেইন', '', 'clothes', 'cvc i'], ['l.i.p', 'lɪp', 'ঠোঁট', '👄', 'body', 'cvc i'],
  ['k.i.d', 'kɪd', 'শিশু', '🧒', 'family', 'cvc i'], ['b.i.n', 'bɪn', 'ময়লার ঝুড়ি', '🗑️', 'home', 'cvc i'],
  // ---- CVC: short o
  ['d.o.g', 'dɒɡ', 'কুকুর', '🐶', 'animals', 'cvc o'], ['l.o.g', 'lɒɡ', 'কাঠের গুঁড়ি', '🪵', 'nature', 'cvc o'],
  ['p.o.t', 'pɒt', 'হাঁড়ি', '', 'home', 'cvc o'], ['h.o.t', 'hɒt', 'গরম', '🔥', 'weather', 'cvc o'],
  ['m.o.p', 'mɒp', 'মোছার মপ', '', 'home', 'cvc o'], ['t.o.p', 'tɒp', 'উপরে', '', 'things', 'cvc o'],
  ['c.o.t', 'kɒt', 'ছোট খাট', '', 'home', 'cvc o'], ['h.o.p', 'hɒp', 'লাফ দেওয়া', '', 'actions', 'cvc o'],
  ['j.o.g', 'dʒɒɡ', 'ধীরে দৌড়ানো', '', 'actions', 'cvc o'], ['f.o.g', 'fɒɡ', 'কুয়াশা', '🌫️', 'weather', 'cvc o'],
  ['r.o.d', 'rɒd', 'লম্বা দণ্ড', '', 'things', 'cvc o'], ['d.o.t', 'dɒt', 'বিন্দু', '', 'things', 'cvc o'],
  // ---- CVC: short u
  ['s.u.n', 'sʌn', 'সূর্য', '☀️', 'weather', 'cvc u'], ['c.u.p', 'kʌp', 'কাপ', '☕', 'home', 'cvc u'],
  ['b.u.s', 'bʌs', 'বাস', '🚌', 'vehicles', 'cvc u'], ['n.u.t', 'nʌt', 'বাদাম', '🥜', 'food', 'cvc u'],
  ['r.u.g', 'rʌɡ', 'কার্পেট', '', 'home', 'cvc u'], ['m.u.g', 'mʌɡ', 'মগ', '', 'home', 'cvc u'],
  ['b.u.g', 'bʌɡ', 'পোকা', '🐛', 'animals', 'cvc u'], ['j.u.g', 'dʒʌɡ', 'জগ', '', 'home', 'cvc u'],
  ['t.u.b', 'tʌb', 'টাব', '', 'home', 'cvc u'], ['f.u.n', 'fʌn', 'মজা', '🎉', 'feelings', 'cvc u'],
  ['h.u.g', 'hʌɡ', 'জড়িয়ে ধরা', '🤗', 'actions', 'cvc u'], ['m.u.d', 'mʌd', 'কাদা', '', 'nature', 'cvc u'],
  ['p.u.p', 'pʌp', 'কুকুরছানা', '🐕', 'animals', 'cvc u'], ['c.u.t', 'kʌt', 'কাটা', '✂️', 'actions', 'cvc u'],
  // ---- digraph sh
  ['sh.i.p', 'ʃɪp', 'জাহাজ', '🚢', 'vehicles', 'dg sh'], ['sh.o.p', 'ʃɒp', 'দোকান', '🏪', 'places', 'dg sh'],
  ['f.i.sh', 'fɪʃ', 'মাছ', '🐟', 'animals', 'dg sh'], ['sh.e.ll', 'ʃel', 'ঝিনুক', '🐚', 'nature', 'dg sh'],
  ['w.i.sh', 'wɪʃ', 'ইচ্ছা', '', 'feelings', 'dg sh'], ['d.i.sh', 'dɪʃ', 'থালা', '🍽️', 'home', 'dg sh'],
  ['sh.e.d', 'ʃed', 'ছাউনি', '', 'places', 'dg sh'], ['b.u.sh', 'bʊʃ', 'ঝোপ', '🌿', 'nature', 'dg sh'],
  ['sh.ee.p', 'ʃiːp', 'ভেড়া', '🐑', 'animals', 'dg sh vt ee'], ['sh.ir.t', 'ʃɜːt', 'শার্ট', '👕', 'clothes', 'dg sh vt ir'],
  // ---- digraph ch
  ['ch.i.p', 'tʃɪp', 'চিপ্‌স', '🍟', 'food', 'dg ch'], ['ch.o.p', 'tʃɒp', 'কোপ দেওয়া', '🪓', 'actions', 'dg ch'],
  ['ch.i.n', 'tʃɪn', 'থুতনি', '', 'body', 'dg ch'], ['ch.e.ss', 'tʃes', 'দাবা', '♟️', 'things', 'dg ch'],
  ['ch.a.t', 'tʃæt', 'গল্প করা', '💬', 'actions', 'dg ch'], ['ch.i.ck', 'tʃɪk', 'মুরগির ছানা', '🐤', 'animals', 'dg ch ck'],
  ['r.i.ch', 'rɪtʃ', 'ধনী', '', 'things', 'dg ch'], ['m.u.ch', 'mʌtʃ', 'অনেক', '', 'things', 'dg ch'],
  ['l.u.n.ch', 'lʌntʃ', 'দুপুরের খাবার', '🍱', 'food', 'dg ch'], ['b.e.n.ch', 'bentʃ', 'বেঞ্চ', '', 'school', 'dg ch'],
  // ---- digraph th
  ['th.i.n', 'θɪn', 'রোগা', '', 'things', 'dg th'], ['th.i.ck', 'θɪk', 'মোটা', '', 'things', 'dg th ck'],
  ['th.a.t', 'ðæt', 'ওটা', '', 'things', 'dg th'], ['th.e.n', 'ðen', 'তারপর', '', 'things', 'dg th'],
  ['th.i.s', 'ðɪs', 'এটা', '', 'things', 'dg th'], ['b.a.th', 'bɑːθ', 'স্নান', '🛁', 'home', 'dg th'],
  ['w.i.th', 'wɪð', 'সঙ্গে', '', 'things', 'dg th'], ['m.o.th', 'mɒθ', 'মথ', '🦋', 'animals', 'dg th'],
  ['c.l.o.th', 'klɒθ', 'কাপড়', '', 'clothes', 'dg th bl'], ['th.i.n.k', 'θɪŋk', 'ভাবা', '💭', 'actions', 'dg th'],
  // ---- digraph wh
  ['wh.e.n', 'wen', 'কখন', '', 'things', 'dg wh'], ['wh.i.ch', 'wɪtʃ', 'কোনটা', '', 'things', 'dg wh'],
  ['wh.a.t', 'wɒt', 'কী', '', 'things', 'dg wh'], ['wh.y', 'waɪ', 'কেন', '', 'things', 'dg wh'],
  ['wh.ee.l', 'wiːl', 'চাকা', '🛞', 'vehicles', 'dg wh vt ee'], ['wh.i.p', 'wɪp', 'চাবুক', '', 'things', 'dg wh'],
  // ---- digraph ck
  ['d.u.ck', 'dʌk', 'হাঁস', '🦆', 'animals', 'dg ck'], ['s.o.ck', 'sɒk', 'মোজা', '🧦', 'clothes', 'dg ck'],
  ['c.l.o.ck', 'klɒk', 'ঘড়ি', '🕐', 'home', 'dg ck bl'], ['k.i.ck', 'kɪk', 'লাথি', '', 'actions', 'dg ck'],
  ['r.o.ck', 'rɒk', 'পাথর', '🪨', 'nature', 'dg ck'], ['n.e.ck', 'nek', 'ঘাড়', '', 'body', 'dg ck'],
  ['b.a.ck', 'bæk', 'পিঠ', '', 'body', 'dg ck'], ['p.i.ck', 'pɪk', 'বেছে নেওয়া', '', 'actions', 'dg ck'],
  ['t.r.u.ck', 'trʌk', 'ট্রাক', '🚚', 'vehicles', 'dg ck bl'], ['l.u.ck', 'lʌk', 'ভাগ্য', '', 'feelings', 'dg ck'],
  // ---- digraph ng
  ['s.i.ng', 'sɪŋ', 'গান গাওয়া', '🎤', 'actions', 'dg ng'], ['r.i.ng', 'rɪŋ', 'আংটি', '💍', 'things', 'dg ng'],
  ['k.i.ng', 'kɪŋ', 'রাজা', '🤴', 'family', 'dg ng'], ['w.i.ng', 'wɪŋ', 'ডানা', '🪽', 'animals', 'dg ng'],
  ['l.o.ng', 'lɒŋ', 'লম্বা', '', 'things', 'dg ng'], ['s.o.ng', 'sɒŋ', 'গান', '🎵', 'things', 'dg ng'],
  ['h.a.ng', 'hæŋ', 'ঝোলানো', '', 'actions', 'dg ng'], ['s.w.i.ng', 'swɪŋ', 'দোলনা', '', 'things', 'dg ng bl'],
  // ---- initial blends
  ['b.l.a.ck', 'blæk', 'কালো', '⚫', 'colours', 'bl bl-'], ['b.l.o.ck', 'blɒk', 'ব্লক', '🧱', 'things', 'bl bl-'],
  ['c.l.a.p', 'klæp', 'হাততালি', '👏', 'actions', 'bl cl-'], ['c.l.i.p', 'klɪp', 'ক্লিপ', '📎', 'school', 'bl cl-'],
  ['c.l.a.m', 'klæm', 'ঝিনুক', '', 'animals', 'bl cl-'], ['f.l.a.g', 'flæɡ', 'পতাকা', '🚩', 'things', 'bl fl-'],
  ['f.l.i.p', 'flɪp', 'উল্টানো', '', 'actions', 'bl fl-'], ['f.l.a.t', 'flæt', 'সমতল', '', 'things', 'bl fl-'],
  ['g.l.a.d', 'ɡlæd', 'খুশি', '😊', 'feelings', 'bl gl-'], ['g.l.a.ss', 'ɡlɑːs', 'গ্লাস', '🥛', 'home', 'bl gl-'],
  ['p.l.a.n', 'plæn', 'পরিকল্পনা', '', 'things', 'bl pl-'], ['p.l.u.g', 'plʌɡ', 'প্লাগ', '🔌', 'home', 'bl pl-'],
  ['p.l.u.m', 'plʌm', 'আলুবোখারা', '', 'food', 'bl pl-'], ['p.l.u.s', 'plʌs', 'যোগ', '➕', 'school', 'bl pl-'],
  ['b.r.i.ck', 'brɪk', 'ইট', '🧱', 'things', 'bl br- ck'], ['b.r.u.sh', 'brʌʃ', 'ব্রাশ', '🖌️', 'things', 'bl br- sh'],
  ['c.r.a.b', 'kræb', 'কাঁকড়া', '🦀', 'animals', 'bl cr-'], ['c.r.o.p', 'krɒp', 'ফসল', '🌾', 'nature', 'bl cr-'],
  ['d.r.u.m', 'drʌm', 'ঢোল', '🥁', 'things', 'bl dr-'], ['d.r.e.ss', 'dres', 'জামা', '👗', 'clothes', 'bl dr-'],
  ['d.r.i.p', 'drɪp', 'ফোঁটা', '💧', 'weather', 'bl dr-'], ['f.r.o.g', 'frɒɡ', 'ব্যাঙ', '🐸', 'animals', 'bl fr-'],
  ['f.r.e.sh', 'freʃ', 'তাজা', '', 'food', 'bl fr- sh'], ['g.r.a.b', 'ɡræb', 'ধরে ফেলা', '', 'actions', 'bl gr-'],
  ['g.r.i.n', 'ɡrɪn', 'দাঁত বের করা হাসি', '😁', 'feelings', 'bl gr-'], ['t.r.a.p', 'træp', 'ফাঁদ', '', 'things', 'bl tr-'],
  ['t.r.i.p', 'trɪp', 'ভ্রমণ', '🧳', 'actions', 'bl tr-'], ['t.r.a.m', 'træm', 'ট্রাম', '🚋', 'vehicles', 'bl tr-'],
  ['s.t.o.p', 'stɒp', 'থামা', '🛑', 'actions', 'bl st-'], ['s.l.i.p', 'slɪp', 'পিছলে যাওয়া', '', 'actions', 'bl sl-'],
  ['s.n.a.p', 'snæp', 'টুকরো করে ভাঙা', '', 'actions', 'bl sn-'], ['s.p.o.t', 'spɒt', 'দাগ', '', 'things', 'bl sp-'],
  // ---- final blends
  ['h.a.n.d', 'hænd', 'হাত', '✋', 'body', 'bl -nd'], ['s.a.n.d', 'sænd', 'বালি', '🏖️', 'nature', 'bl -nd'],
  ['w.i.n.d', 'wɪnd', 'বাতাস', '🌬️', 'weather', 'bl -nd'], ['b.e.n.d', 'bend', 'বাঁকানো', '', 'actions', 'bl -nd'],
  ['b.e.s.t', 'best', 'সেরা', '🏆', 'things', 'bl -st'], ['n.e.s.t', 'nest', 'পাখির বাসা', '🪺', 'nature', 'bl -st'],
  ['f.i.s.t', 'fɪst', 'মুষ্টি', '✊', 'body', 'bl -st'], ['l.i.s.t', 'lɪst', 'তালিকা', '📋', 'school', 'bl -st'],
  ['m.u.s.t', 'mʌst', 'অবশ্যই করতে হবে', '', 'actions', 'bl -st'], ['l.a.m.p', 'læmp', 'বাতি', '💡', 'home', 'bl -mp'],
  ['j.u.m.p', 'dʒʌmp', 'লাফ', '', 'actions', 'bl -mp'], ['c.a.m.p', 'kæmp', 'শিবির', '⛺', 'places', 'bl -mp'],
  ['d.a.m.p', 'dæmp', 'স্যাঁতসেঁতে', '', 'weather', 'bl -mp'], ['p.u.m.p', 'pʌmp', 'পাম্প', '', 'things', 'bl -mp'],
  ['a.n.t', 'ænt', 'পিঁপড়া', '🐜', 'animals', 'bl -nt'], ['t.e.n.t', 'tent', 'তাঁবু', '⛺', 'places', 'bl -nt'],
  ['p.l.a.n.t', 'plɑːnt', 'গাছ', '🌱', 'nature', 'bl -nt pl-'], ['m.i.n.t', 'mɪnt', 'পুদিনা', '', 'food', 'bl -nt'],
  ['d.e.n.t', 'dent', 'টোল', '', 'things', 'bl -nt'], ['h.u.n.t', 'hʌnt', 'শিকার করা', '', 'actions', 'bl -nt'],
  // ---- magic e (split digraph)
  ['c.a.k.e', 'keɪk', 'কেক', '🎂', 'food', 'me a'], ['m.a.k.e', 'meɪk', 'বানানো', '', 'actions', 'me a'],
  ['g.a.m.e', 'ɡeɪm', 'খেলা', '🎮', 'things', 'me a'], ['l.a.k.e', 'leɪk', 'হ্রদ', '', 'nature', 'me a'],
  ['n.a.m.e', 'neɪm', 'নাম', '', 'things', 'me a'], ['s.n.a.k.e', 'sneɪk', 'সাপ', '🐍', 'animals', 'me a'],
  ['b.i.k.e', 'baɪk', 'সাইকেল', '🚲', 'vehicles', 'me i'], ['k.i.t.e', 'kaɪt', 'ঘুড়ি', '🪁', 'things', 'me i'],
  ['h.i.d.e', 'haɪd', 'লুকানো', '', 'actions', 'me i'], ['l.i.k.e', 'laɪk', 'পছন্দ করা', '', 'feelings', 'me i'],
  ['n.i.n.e', 'naɪn', 'নয়', '9️⃣', 'numbers', 'me i'], ['h.o.m.e', 'həʊm', 'বাড়ি', '🏠', 'places', 'me o'],
  ['b.o.n.e', 'bəʊn', 'হাড়', '🦴', 'body', 'me o'], ['n.o.s.e', 'nəʊz', 'নাক', '👃', 'body', 'me o'],
  ['r.o.s.e', 'rəʊz', 'গোলাপ', '🌹', 'nature', 'me o'], ['c.u.b.e', 'kjuːb', 'ঘনক', '🧊', 'things', 'me u'],
  ['t.u.n.e', 'tjuːn', 'সুর', '🎶', 'things', 'me u'], ['c.u.t.e', 'kjuːt', 'মিষ্টি দেখতে', '🥰', 'feelings', 'me u'],
  // ---- vowel teams
  ['r.ai.n', 'reɪn', 'বৃষ্টি', '🌧️', 'weather', 'vt ai'], ['t.r.ai.n', 'treɪn', 'ট্রেন', '🚆', 'vehicles', 'vt ai bl'],
  ['m.ai.l', 'meɪl', 'চিঠি/ডাক', '📬', 'things', 'vt ai'], ['t.ai.l', 'teɪl', 'লেজ', '', 'animals', 'vt ai'],
  ['p.ai.n', 'peɪn', 'ব্যথা', '', 'body', 'vt ai'], ['s.n.ai.l', 'sneɪl', 'শামুক', '🐌', 'animals', 'vt ai bl'],
  ['d.ay', 'deɪ', 'দিন', '', 'things', 'vt ay'], ['p.l.ay', 'pleɪ', 'খেলা', '🎲', 'actions', 'vt ay bl'],
  ['s.t.ay', 'steɪ', 'থাকা', '', 'actions', 'vt ay bl'], ['w.ay', 'weɪ', 'পথ', '', 'things', 'vt ay'],
  ['h.ay', 'heɪ', 'খড়', '', 'nature', 'vt ay'], ['t.r.ay', 'treɪ', 'ট্রে', '', 'home', 'vt ay'],
  ['s.ee', 'siː', 'দেখা', '👀', 'actions', 'vt ee'], ['b.ee', 'biː', 'মৌমাছি', '🐝', 'animals', 'vt ee'],
  ['t.r.ee', 'triː', 'গাছ', '🌳', 'nature', 'vt ee bl'], ['f.ee.t', 'fiːt', 'পায়ের পাতা (দুই পা)', '🦶', 'body', 'vt ee'],
  ['s.l.ee.p', 'sliːp', 'ঘুমানো', '😴', 'actions', 'vt ee bl'], ['w.ee.k', 'wiːk', 'সপ্তাহ', '📅', 'things', 'vt ee'],
  ['t.ea', 'tiː', 'চা', '🍵', 'food', 'vt ea'], ['s.ea', 'siː', 'সমুদ্র', '🌊', 'nature', 'vt ea'],
  ['m.ea.t', 'miːt', 'মাংস', '🍖', 'food', 'vt ea'], ['ea.t', 'iːt', 'খাওয়া', '🍽️', 'actions', 'vt ea'],
  ['r.ea.d', 'riːd', 'পড়া', '📖', 'actions', 'vt ea'], ['b.ea.n', 'biːn', 'শিম', '🫘', 'food', 'vt ea'],
  ['l.ea.f', 'liːf', 'পাতা', '🍃', 'nature', 'vt ea'],
  ['b.oa.t', 'bəʊt', 'নৌকা', '⛵', 'vehicles', 'vt oa'], ['c.oa.t', 'kəʊt', 'কোট', '🧥', 'clothes', 'vt oa'],
  ['g.oa.t', 'ɡəʊt', 'ছাগল', '🐐', 'animals', 'vt oa'], ['s.oa.p', 'səʊp', 'সাবান', '🧼', 'home', 'vt oa'],
  ['r.oa.d', 'rəʊd', 'রাস্তা', '🛣️', 'places', 'vt oa'], ['t.oa.d', 'təʊd', 'কোলা ব্যাঙ', '', 'animals', 'vt oa'],
  ['s.n.ow', 'snəʊ', 'তুষার', '❄️', 'weather', 'vt ow bl'], ['b.l.ow', 'bləʊ', 'ফুঁ দেওয়া', '', 'actions', 'vt ow bl'],
  ['g.r.ow', 'ɡrəʊ', 'বেড়ে ওঠা', '🌱', 'actions', 'vt ow bl'], ['r.ow', 'rəʊ', 'সারি', '', 'things', 'vt ow'],
  ['c.ow', 'kaʊ', 'গরু', '🐄', 'animals', 'vt ow2'], ['n.ow', 'naʊ', 'এখন', '', 'things', 'vt ow2'],
  ['h.ow', 'haʊ', 'কীভাবে', '', 'things', 'vt ow2'], ['t.ow.n', 'taʊn', 'শহর', '🏘️', 'places', 'vt ow2'],
  ['d.ow.n', 'daʊn', 'নিচে', '⬇️', 'things', 'vt ow2'], ['b.r.ow.n', 'braʊn', 'বাদামি', '🟤', 'colours', 'vt ow2 bl'],
  ['m.oo.n', 'muːn', 'চাঁদ', '🌙', 'nature', 'vt oo'], ['s.p.oo.n', 'spuːn', 'চামচ', '🥄', 'home', 'vt oo bl'],
  ['z.oo', 'zuː', 'চিড়িয়াখানা', '🦁', 'places', 'vt oo'], ['f.oo.d', 'fuːd', 'খাবার', '🍲', 'food', 'vt oo'],
  ['b.oo.t', 'buːt', 'বুট জুতা', '🥾', 'clothes', 'vt oo'], ['r.oo.m', 'ruːm', 'ঘর', '🚪', 'home', 'vt oo'],
  ['b.oo.k', 'bʊk', 'বই', '📚', 'school', 'vt oo-short'], ['l.oo.k', 'lʊk', 'তাকানো', '👀', 'actions', 'vt oo-short'],
  ['c.oo.k', 'kʊk', 'রান্না করা', '🍳', 'actions', 'vt oo-short'], ['f.oo.t', 'fʊt', 'পা', '🦶', 'body', 'vt oo-short'],
  ['g.oo.d', 'ɡʊd', 'ভালো', '👍', 'feelings', 'vt oo-short'],
  ['c.ar', 'kɑː', 'গাড়ি', '🚗', 'vehicles', 'vt ar'], ['s.t.ar', 'stɑː', 'তারা', '⭐', 'nature', 'vt ar bl'],
  ['f.ar', 'fɑː', 'দূরে', '', 'things', 'vt ar'], ['j.ar', 'dʒɑː', 'বয়াম', '🫙', 'home', 'vt ar'],
  ['p.ar.k', 'pɑːk', 'পার্ক', '🏞️', 'places', 'vt ar'], ['sh.ar.k', 'ʃɑːk', 'হাঙর', '🦈', 'animals', 'vt ar sh'],
  ['f.or', 'fɔː', 'জন্য', '', 'things', 'vt or'], ['c.or.n', 'kɔːn', 'ভুট্টা', '🌽', 'food', 'vt or'],
  ['h.or.n', 'hɔːn', 'শিং', '', 'animals', 'vt or'], ['f.or.k', 'fɔːk', 'কাঁটাচামচ', '🍴', 'home', 'vt or'],
  ['h.or.se', 'hɔːs', 'ঘোড়া', '🐴', 'animals', 'vt or'],
  ['b.ir.d', 'bɜːd', 'পাখি', '🐦', 'animals', 'vt ir'], ['g.ir.l', 'ɡɜːl', 'মেয়ে', '👧', 'family', 'vt ir'],
  ['t.ur.n', 'tɜːn', 'ঘোরা', '', 'actions', 'vt ur'],
  ['h.ou.se', 'haʊs', 'বাড়ি', '🏠', 'places', 'vt ou'], ['m.ou.se', 'maʊs', 'ছোট ইঁদুর', '🐭', 'animals', 'vt ou'],
  ['ou.t', 'aʊt', 'বাইরে', '', 'things', 'vt ou'],
  ['c.oi.n', 'kɔɪn', 'মুদ্রা', '🪙', 'things', 'vt oi'], ['b.oi.l', 'bɔɪl', 'ফোটানো', '', 'actions', 'vt oi'],
  ['oi.l', 'ɔɪl', 'তেল', '🛢️', 'things', 'vt oi'], ['t.oy', 'tɔɪ', 'খেলনা', '🧸', 'things', 'vt oy'],
  ['b.oy', 'bɔɪ', 'ছেলে', '👦', 'family', 'vt oy'],
];

// Everyday vocabulary. Spelling is not split into graphemes (these words are for meaning and listening, not decoding).
// [spelling, IPA, Bangla, emoji, category]
type V = [string, string, string, string, WordCat];
const VOC: V[] = [
  ['lion', 'ˈlaɪən', 'সিংহ', '🦁', 'animals'], ['tiger', 'ˈtaɪɡə', 'বাঘ', '🐯', 'animals'], ['elephant', 'ˈelɪfənt', 'হাতি', '🐘', 'animals'],
  ['monkey', 'ˈmʌŋki', 'বানর', '🐒', 'animals'], ['rabbit', 'ˈræbɪt', 'খরগোশ', '🐰', 'animals'], ['horse', 'hɔːs', 'ঘোড়া', '🐴', 'animals'],
  ['zebra', 'ˈzebrə', 'জেব্রা', '🦓', 'animals'], ['giraffe', 'dʒəˈrɑːf', 'জিরাফ', '🦒', 'animals'], ['snake', 'sneɪk', 'সাপ', '🐍', 'animals'],
  ['butterfly', 'ˈbʌtəflaɪ', 'প্রজাপতি', '🦋', 'animals'], ['crow', 'krəʊ', 'কাক', '🐦‍⬛', 'animals'], ['parrot', 'ˈpærət', 'টিয়া পাখি', '🦜', 'animals'],
  ['cow', 'kaʊ', 'গরু', '🐄', 'animals'], ['goat', 'ɡəʊt', 'ছাগল', '🐐', 'animals'], ['duck', 'dʌk', 'হাঁস', '🦆', 'animals'],
  ['mother', 'ˈmʌðə', 'মা', '👩', 'family'], ['father', 'ˈfɑːðə', 'বাবা', '👨', 'family'], ['brother', 'ˈbrʌðə', 'ভাই', '👦', 'family'],
  ['sister', 'ˈsɪstə', 'বোন', '👧', 'family'], ['grandmother', 'ˈɡrænmʌðə', 'দাদি/নানি', '👵', 'family'], ['grandfather', 'ˈɡrænfɑːðə', 'দাদা/নানা', '👴', 'family'],
  ['baby', 'ˈbeɪbi', 'শিশু', '👶', 'family'], ['friend', 'frend', 'বন্ধু', '🧑‍🤝‍🧑', 'family'], ['teacher', 'ˈtiːtʃə', 'শিক্ষক', '🧑‍🏫', 'family'],
  ['head', 'hed', 'মাথা', '🙂', 'body'], ['eye', 'aɪ', 'চোখ', '👁️', 'body'], ['ear', 'ɪə', 'কান', '👂', 'body'], ['mouth', 'maʊθ', 'মুখ', '👄', 'body'],
  ['hand', 'hænd', 'হাত', '✋', 'body'], ['finger', 'ˈfɪŋɡə', 'আঙুল', '☝️', 'body'], ['tooth', 'tuːθ', 'দাঁত', '🦷', 'body'], ['arm', 'ɑːm', 'বাহু', '💪', 'body'],
  ['blue', 'bluː', 'নীল', '🔵', 'colours'], ['green', 'ɡriːn', 'সবুজ', '🟢', 'colours'], ['yellow', 'ˈjeləʊ', 'হলুদ', '🟡', 'colours'], ['white', 'waɪt', 'সাদা', '⚪', 'colours'],
  ['orange', 'ˈɒrɪndʒ', 'কমলা', '🟠', 'colours'], ['purple', 'ˈpɜːpl', 'বেগুনি', '🟣', 'colours'                                     ],
  ['one', 'wʌn', 'এক', '1️⃣', 'numbers'], ['two', 'tuː', 'দুই', '2️⃣', 'numbers'], ['three', 'θriː', 'তিন', '3️⃣', 'numbers'], ['four', 'fɔː', 'চার', '4️⃣', 'numbers'],
  ['five', 'faɪv', 'পাঁচ', '5️⃣', 'numbers'], ['six', 'sɪks', 'ছয়', '6️⃣', 'numbers'], ['seven', 'ˈsevn', 'সাত', '7️⃣', 'numbers'], ['eight', 'eɪt', 'আট', '8️⃣', 'numbers'],
  ['pencil', 'ˈpensl', 'পেন্সিল', '✏️', 'school'], ['school', 'skuːl', 'স্কুল', '🏫', 'school'], ['desk', 'desk', 'ডেস্ক', '', 'school'], ['chair', 'tʃeə', 'চেয়ার', '🪑', 'school'],
  ['board', 'bɔːd', 'বোর্ড', '', 'school'], ['paper', 'ˈpeɪpə', 'কাগজ', '📄', 'school'], ['ruler', 'ˈruːlə', 'স্কেল', '📏', 'school'], ['eraser', 'ɪˈreɪzə', 'রাবার', '', 'school'],
  ['rice', 'raɪs', 'ভাত', '🍚', 'food'], ['egg', 'eɡ', 'ডিম', '🥚', 'food'], ['milk', 'mɪlk', 'দুধ', '🥛', 'food'], ['bread', 'bred', 'রুটি/পাউরুটি', '🍞', 'food'],
  ['apple', 'ˈæpl', 'আপেল', '🍎', 'food'], ['banana', 'bəˈnɑːnə', 'কলা', '🍌', 'food'], ['mango', 'ˈmæŋɡəʊ', 'আম', '🥭', 'food'], ['water', 'ˈwɔːtə', 'পানি', '💧', 'food'],
  ['fish', 'fɪʃ', 'মাছ', '🐟', 'food'], ['tomato', 'təˈmɑːtəʊ', 'টমেটো', '🍅', 'food'], ['carrot', 'ˈkærət', 'গাজর', '🥕', 'food'], ['potato', 'pəˈteɪtəʊ', 'আলু', '🥔', 'food'],
  ['car', 'kɑː', 'গাড়ি', '🚗', 'vehicles'], ['bicycle', 'ˈbaɪsɪkl', 'সাইকেল', '🚲', 'vehicles'], ['aeroplane', 'ˈeərəpleɪn', 'বিমান', '✈️', 'vehicles'], ['boat', 'bəʊt', 'নৌকা', '⛵', 'vehicles'],
  ['rain', 'reɪn', 'বৃষ্টি', '🌧️', 'weather'], ['cloud', 'klaʊd', 'মেঘ', '☁️', 'weather'], ['wind', 'wɪnd', 'বাতাস', '🌬️', 'weather'], ['storm', 'stɔːm', 'ঝড়', '⛈️', 'weather'],
  ['rainbow', 'ˈreɪnbəʊ', 'রংধনু', '🌈', 'weather'], ['cold', 'kəʊld', 'ঠান্ডা', '🥶', 'weather'],
  ['shirt', 'ʃɜːt', 'শার্ট', '👕', 'clothes'], ['shoe', 'ʃuː', 'জুতা', '👟', 'clothes'], ['skirt', 'skɜːt', 'স্কার্ট', '', 'clothes'], ['umbrella', 'ʌmˈbrelə', 'ছাতা', '☂️', 'clothes'],
  ['door', 'dɔː', 'দরজা', '🚪', 'home'], ['window', 'ˈwɪndəʊ', 'জানালা', '🪟', 'home'], ['table', 'ˈteɪbl', 'টেবিল', '', 'home'], ['kitchen', 'ˈkɪtʃɪn', 'রান্নাঘর', '', 'home'],
  ['lamp', 'læmp', 'বাতি', '💡', 'home'], ['key', 'kiː', 'চাবি', '🔑', 'home'], ['clock', 'klɒk', 'ঘড়ি', '🕐', 'home'],
  ['river', 'ˈrɪvə', 'নদী', '🏞️', 'nature'], ['flower', 'ˈflaʊə', 'ফুল', '🌸', 'nature'], ['mountain', 'ˈmaʊntɪn', 'পাহাড়', '⛰️', 'nature'], ['moon', 'muːn', 'চাঁদ', '🌙', 'nature'],
  ['star', 'stɑː', 'তারা', '⭐', 'nature'], ['grass', 'ɡrɑːs', 'ঘাস', '', 'nature'],
  ['run', 'rʌn', 'দৌড়ানো', '🏃', 'actions'], ['jump', 'dʒʌmp', 'লাফানো', '', 'actions'], ['write', 'raɪt', 'লেখা', '✍️', 'actions'], ['drink', 'drɪŋk', 'পান করা', '', 'actions'],
  ['walk', 'wɔːk', 'হাঁটা', '🚶', 'actions'], ['sleep', 'sliːp', 'ঘুমানো', '😴', 'actions'],
  ['happy', 'ˈhæpi', 'খুশি', '😀', 'feelings'], ['angry', 'ˈæŋɡri', 'রাগী', '😠', 'feelings'], ['tired', 'ˈtaɪəd', 'ক্লান্ত', '😩', 'feelings'], ['hungry', 'ˈhʌŋɡri', 'ক্ষুধার্ত', '', 'feelings'],
  ['market', 'ˈmɑːkɪt', 'বাজার', '🛒', 'places'], ['hospital', 'ˈhɒspɪtl', 'হাসপাতাল', '🏥', 'places'], ['mosque', 'mɒsk', 'মসজিদ', '🕌', 'places'], ['village', 'ˈvɪlɪdʒ', 'গ্রাম', '🏡', 'places'],
  ['playground', 'ˈpleɪɡraʊnd', 'খেলার মাঠ', '', 'places'], ['garden', 'ˈɡɑːdn', 'বাগান', '🌷', 'places'],
  ['ball', 'bɔːl', 'বল', '⚽', 'things'], ['kite', 'kaɪt', 'ঘুড়ি', '🪁', 'things'], ['phone', 'fəʊn', 'ফোন', '📱', 'things'], ['picture', 'ˈpɪktʃə', 'ছবি', '🖼️', 'things'],
  ['gift', 'ɡɪft', 'উপহার', '🎁', 'things'], ['alligator', 'ˈælɪɡeɪtə', 'কুমির জাতীয় প্রাণী (অ্যালিগেটর)', '🐊', 'animals'], ['queen', 'kwiːn', 'রানি', '👸', 'family'], ['box', 'bɒks', 'বাক্স', '📦', 'things'], ['fox', 'fɒks', 'শেয়াল', '🦊', 'animals'], ['go', 'ɡəʊ', 'যাওয়া', '', 'actions'], ['deer', 'dɪə', 'হরিণ', '🦌', 'animals'], ['bear', 'beə', 'ভালুক', '🐻', 'animals'], ['pure', 'pjʊə', 'বিশুদ্ধ', '', 'things'], ['television', 'ˈtelɪvɪʒn', 'টেলিভিশন', '📺', 'things'],
];

const seen = new Set<string>();
const phon: Word[] = ROWS.map(([g, ipa, bn, emoji, cat, tags]) => ({ id: g.replace(/\./g, ''), g, ipa, bn, emoji, cat, tags: tags.split(' ') }));
const voc: Word[] = VOC.map(([id, ipa, bn, emoji, cat]) => ({ id, g: id, ipa, bn, emoji, cat, tags: ['voc'] }));

// Phonics words win over a vocabulary duplicate of the same spelling.
export const WORDS: Word[] = [...phon, ...voc].filter((w) => (seen.has(w.id) ? false : (seen.add(w.id), true)));
export const WORD_MAP = new Map(WORDS.map((w) => [w.id, w]));
export const word = (id: string): Word => {
  const w = WORD_MAP.get(id);
  if (!w) throw new Error(`Unknown word: ${id}`);
  return w;
};
export const wordsWithTag = (tag: string): Word[] => WORDS.filter((w) => w.tags.includes(tag));
export const wordsWithAny = (tags: string[]): Word[] => WORDS.filter((w) => tags.some((t) => w.tags.includes(t)));
export const pictureWords = (ws: Word[]): Word[] => ws.filter((w) => w.emoji);
export const graphemesOf = (w: Word): string[] => w.g.split('.');
