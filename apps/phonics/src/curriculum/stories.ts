import type { Story } from './types';

// 15 original short passages, introduced at the stage where the reader has met most of the sounds in them.
// All text is original to SkillDev Academy. Characters have common Bangladeshi names.
const S = (id: string, day: number, en: string, bn: string, lines: [string, string][],
  qs: [string, string, string[], string][]): Story => ({
  id, day, title: { en, bn },
  lines: lines.map(([e, b]) => ({ en: e, bn: b })),
  questions: qs.map(([qe, qb, options, answer]) => ({ q: { en: qe, bn: qb }, options, answer })),
});

export const STORIES: Story[] = [
  S('cat-mat', 26, 'The Cat on the Mat', 'মাদুরের উপরে বিড়াল', [
    ['A cat sat on a mat.', 'একটা বিড়াল একটা মাদুরের উপরে বসল।'],
    ['The cat is fat.', 'বিড়ালটা মোটা।'],
    ['A rat ran past.', 'একটা ইঁদুর দৌড়ে চলে গেল।'],
    ['The cat can not nap.', 'বিড়ালটা ঘুমাতে পারছে না।'],
  ], [
    ['Where did the cat sit?', 'বিড়ালটা কোথায় বসল?', ['on a mat', 'on a bed', 'in a bag'], 'on a mat'],
    ['What ran past?', 'কী দৌড়ে চলে গেল?', ['a dog', 'a rat', 'a hen'], 'a rat'],
  ]),
  S('red-bus', 30, 'The Red Bus', 'লাল বাস', [
    ['Sam has a red bus.', 'সামের একটা লাল বাস আছে।'],
    ['The bus is big.', 'বাসটা বড়।'],
    ['A pup sits in the bus.', 'একটা কুকুরছানা বাসের ভেতরে বসে আছে।'],
    ['The bus can run fast.', 'বাসটা জোরে দৌড়াতে পারে।'],
  ], [
    ['What colour is the bus?', 'বাসটার রং কী?', ['red', 'blue', 'green'], 'red'],
    ['Who sits in the bus?', 'বাসের ভেতরে কে বসে আছে?', ['a pup', 'a cat', 'a duck'], 'a pup'],
  ]),
  S('ship-fish', 37, 'The Ship and the Fish', 'জাহাজ আর মাছ', [
    ['A ship is on the sea.', 'একটা জাহাজ সমুদ্রে আছে।'],
    ['A fish swims by the ship.', 'একটা মাছ জাহাজের পাশ দিয়ে সাঁতার কাটছে।'],
    ['The fish has a shell.', 'মাছটার কাছে একটা ঝিনুক আছে।'],
    ['The shell is shiny.', 'ঝিনুকটা চকচকে।'],
    ['Then the fish says, "Hello, ship!"', 'তারপর মাছটা বলে, "হ্যালো, জাহাজ!"'],
  ], [
    ['Where is the ship?', 'জাহাজটা কোথায়?', ['on the sea', 'on a hill', 'in a shop'], 'on the sea'],
    ['What does the fish have?', 'মাছটার কাছে কী আছে?', ['a shell', 'a hat', 'a cup'], 'a shell'],
  ]),
  S('frog-log', 42, 'The Frog on the Log', 'কাঠের গুঁড়ির উপরে ব্যাঙ', [
    ['A frog sits on a log.', 'একটা ব্যাঙ কাঠের গুঁড়ির উপরে বসে আছে।'],
    ['The frog can jump.', 'ব্যাঙটা লাফাতে পারে।'],
    ['Plop! The frog jumps into the pond.', 'ঝপ! ব্যাঙটা পুকুরে লাফ দেয়।'],
    ['The frog is wet.', 'ব্যাঙটা ভিজে গেছে।'],
    ['It swims to the land.', 'সে সাঁতরে ডাঙায় আসে।'],
  ], [
    ['What can the frog do?', 'ব্যাঙটা কী করতে পারে?', ['jump', 'sing', 'write'], 'jump'],
    ['Where does the frog jump?', 'ব্যাঙটা কোথায় লাফ দেয়?', ['into the pond', 'into a bus', 'onto a bed'], 'into the pond'],
  ]),
  S('rain-day', 47, 'A Rainy Day', 'এক বৃষ্টির দিন', [
    ['It is a rainy day.', 'আজ বৃষ্টির দিন।'],
    ['Mia plays in the rain.', 'মিয়া বৃষ্টিতে খেলছে।'],
    ['A snail sits on a leaf.', 'একটা শামুক পাতার উপরে বসে আছে।'],
    ['Mia sees a boat on the road.', 'মিয়া রাস্তায় একটা নৌকা দেখে।'],
    ['It is a toy boat!', 'ওটা একটা খেলনা নৌকা!'],
  ], [
    ['What is the day like?', 'আজকের দিনটা কেমন?', ['rainy', 'hot', 'cold'], 'rainy'],
    ['What does Mia see on the road?', 'মিয়া রাস্তায় কী দেখে?', ['a toy boat', 'a cow', 'a kite'], 'a toy boat'],
  ]),
  S('my-bag', 65, 'My Bag', 'আমার ব্যাগ', [
    ['I have a bag.', 'আমার একটা ব্যাগ আছে।'],
    ['My bag is blue.', 'আমার ব্যাগটা নীল।'],
    ['I have a book and a pen in my bag.', 'আমার ব্যাগে একটা বই আর একটা কলম আছে।'],
    ['I like my bag.', 'আমি আমার ব্যাগটা পছন্দ করি।'],
  ], [
    ['What colour is the bag?', 'ব্যাগটার রং কী?', ['blue', 'red', 'black'], 'blue'],
    ['What is in the bag?', 'ব্যাগে কী আছে?', ['a book and a pen', 'a cat', 'a cake'], 'a book and a pen'],
  ]),
  S('market', 72, 'Mum Goes to the Market', 'মা বাজারে যায়', [
    ['Mum goes to the market.', 'মা বাজারে যায়।'],
    ['She buys rice, eggs and fish.', 'সে চাল, ডিম আর মাছ কেনে।'],
    ['Rima helps Mum.', 'রিমা মাকে সাহায্য করে।'],
    ['Rima carries the eggs. "Be careful!" says Mum.', 'রিমা ডিমগুলো বয়ে আনে। "সাবধান!" বলে মা।'],
    ['They walk home.', 'তারা হেঁটে বাড়ি যায়।'],
  ], [
    ['Where does Mum go?', 'মা কোথায় যায়?', ['to the market', 'to the zoo', 'to the park'], 'to the market'],
    ['Who carries the eggs?', 'ডিমগুলো কে বয়ে আনে?', ['Rima', 'Mum', 'a cat'], 'Rima'],
    ['What does Mum buy?', 'মা কী কেনে?', ['rice, eggs and fish', 'a kite', 'shoes'], 'rice, eggs and fish'],
  ]),
  S('hen-fox', 77, 'The Hen and the Fox', 'মুরগি আর শেয়াল', [
    ['A hen has ten chicks.', 'একটা মুরগির দশটা ছানা আছে।'],
    ['A fox looks at the chicks.', 'একটা শেয়াল ছানাগুলোর দিকে তাকায়।'],
    ['"Run!" says the hen.', '"দৌড়াও!" বলে মুরগি।'],
    ['The chicks run into the hut.', 'ছানাগুলো ঘরের ভেতরে দৌড়ে যায়।'],
    ['The fox can not get in.', 'শেয়ালটা ভেতরে ঢুকতে পারে না।'],
    ['The hen is happy.', 'মুরগিটা খুশি।'],
  ], [
    ['How many chicks has the hen?', 'মুরগির কয়টা ছানা?', ['ten', 'two', 'six'], 'ten'],
    ['Where do the chicks run?', 'ছানাগুলো কোথায় দৌড়ে যায়?', ['into the hut', 'into the river', 'to the shop'], 'into the hut'],
  ]),
  S('rina-kite', 81, 'Rina and the Kite', 'রিনা আর ঘুড়ি', [
    ['Rina has a new kite.', 'রিনার একটা নতুন ঘুড়ি আছে।'],
    ['It is red and yellow.', 'ওটা লাল আর হলুদ।'],
    ['Rina runs to the field with her brother.', 'রিনা তার ভাইয়ের সাথে মাঠে দৌড়ে যায়।'],
    ['The wind is strong. The kite goes up, up, up!', 'বাতাস জোরে বইছে। ঘুড়িটা উপরে, আরও উপরে উঠে যায়!'],
    ['"Look at my kite!" says Rina.', '"আমার ঘুড়ি দেখো!" বলে রিনা।'],
    ['Her brother claps and smiles.', 'তার ভাই হাততালি দেয় আর হাসে।'],
  ], [
    ['What colours is the kite?', 'ঘুড়িটার রং কী?', ['red and yellow', 'blue and green', 'black and white'], 'red and yellow'],
    ['Who goes to the field with Rina?', 'মাঠে রিনার সাথে কে যায়?', ['her brother', 'her teacher', 'her dog'], 'her brother'],
    ['Why does the kite go up?', 'ঘুড়িটা কেন উপরে ওঠে?', ['The wind is strong.', 'It is raining.', 'It is night.'], 'The wind is strong.'],
  ]),
  S('rainy-school', 82, 'Rain at School', 'স্কুলে বৃষ্টি', [
    ['Dark clouds come over the school.', 'স্কুলের উপরে কালো মেঘ আসে।'],
    ['Rain begins to fall.', 'বৃষ্টি পড়তে শুরু করে।'],
    ['The children sit in the classroom and sing.', 'শিশুরা শ্রেণিকক্ষে বসে গান গায়।'],
    ['Soon the rain stops. A rainbow appears!', 'একটু পরে বৃষ্টি থামে। একটা রংধনু দেখা দেয়!'],
    ['"Come and see!" says the teacher.', '"এসো, দেখো!" বলেন শিক্ষক।'],
  ], [
    ['What do the children do in the classroom?', 'শিশুরা শ্রেণিকক্ষে কী করে?', ['They sing.', 'They swim.', 'They sleep.'], 'They sing.'],
    ['What appears after the rain?', 'বৃষ্টির পরে কী দেখা দেয়?', ['a rainbow', 'a kite', 'a boat'], 'a rainbow'],
  ]),
  S('pond-day', 83, 'A Day at the Pond', 'পুকুরপাড়ে একদিন', [
    ['Tuhin and Sumi visit the pond.', 'তুহিন আর সুমি পুকুরপাড়ে যায়।'],
    ['Ducks swim on the water.', 'হাঁসেরা পানিতে সাঁতার কাটছে।'],
    ['A small fish jumps out.', 'একটা ছোট মাছ লাফ দিয়ে ওঠে।'],
    ['Sumi gives bread to the ducks.', 'সুমি হাঁসদের রুটি খেতে দেয়।'],
    ['The ducks say, "Quack, quack!"', 'হাঁসেরা বলে, "প্যাক, প্যাক!"'],
    ['They have a lovely day.', 'তাদের দিনটা খুব সুন্দর কাটে।'],
  ], [
    ['Who visits the pond?', 'পুকুরপাড়ে কে যায়?', ['Tuhin and Sumi', 'Mum and Dad', 'the teacher'], 'Tuhin and Sumi'],
    ['What does Sumi give the ducks?', 'সুমি হাঁসদের কী দেয়?', ['bread', 'rice', 'a ball'], 'bread'],
  ]),
  S('school-day', 85, 'My School Day', 'আমার স্কুলের দিন', [
    ['I wake up at seven.', 'আমি সাতটায় ঘুম থেকে উঠি।'],
    ['I wash my face and eat rice.', 'আমি মুখ ধুই আর ভাত খাই।'],
    ['I walk to school with my friend.', 'আমি বন্ধুর সাথে হেঁটে স্কুলে যাই।'],
    ['We read, write and sing in class.', 'আমরা ক্লাসে পড়ি, লিখি আর গান গাই।'],
    ['At four, I go home and play.', 'চারটায় আমি বাড়ি ফিরে খেলি।'],
  ], [
    ['When does the child wake up?', 'শিশুটি কখন ঘুম থেকে ওঠে?', ['at seven', 'at ten', 'at four'], 'at seven'],
    ['Who walks to school with the child?', 'শিশুটির সাথে কে স্কুলে যায়?', ['a friend', 'a goat', 'a teacher'], 'a friend'],
    ['What do they do in class?', 'তারা ক্লাসে কী করে?', ['read, write and sing', 'cook and swim', 'sleep'], 'read, write and sing'],
  ]),
  S('mango-tree', 93, 'The Mango Tree', 'আমগাছ', [
    ['Our house has a big mango tree.', 'আমাদের বাড়িতে একটা বড় আমগাছ আছে।'],
    ['In summer, the tree is full of mangoes.', 'গ্রীষ্মকালে গাছটা আমে ভরে যায়।'],
    ['Dadu takes a long stick and shakes a branch.', 'দাদু একটা লম্বা লাঠি নিয়ে একটা ডাল নাড়ান।'],
    ['Three mangoes fall down. We catch them in a basket.', 'তিনটা আম পড়ে। আমরা ঝুড়িতে ধরে ফেলি।'],
    ['They are sweet and yellow. Yum!', 'আমগুলো মিষ্টি আর হলুদ। বাহ্!'],
  ], [
    ['What is full of mangoes in summer?', 'গ্রীষ্মকালে কী আমে ভরে যায়?', ['the tree', 'the pond', 'the bus'], 'the tree'],
    ['How many mangoes fall?', 'কয়টা আম পড়ে?', ['three', 'five', 'ten'], 'three'],
    ['What do they catch the mangoes in?', 'আমগুলো তারা কিসে ধরে?', ['a basket', 'a bag', 'a cup'], 'a basket'],
  ]),
  S('boat-race', 97, 'The Boat Race', 'নৌকাবাইচ', [
    ['Today is the boat race on the river.', 'আজ নদীতে নৌকাবাইচ।'],
    ['Many boats stand in a line.', 'অনেক নৌকা সারি বেঁধে দাঁড়িয়ে আছে।'],
    ['"Ready, steady, go!" shouts the man.', '"রেডি, স্টেডি, গো!" চিৎকার করে লোকটি।'],
    ['The boys paddle fast and sing together.', 'ছেলেরা জোরে দাঁড় বায় আর একসাথে গান গায়।'],
    ['The green boat wins the race.', 'সবুজ নৌকাটা বাইচে জেতে।'],
    ['Everyone claps and cheers.', 'সবাই হাততালি দেয় আর উল্লাস করে।'],
  ], [
    ['Where is the race?', 'বাইচ কোথায় হচ্ছে?', ['on the river', 'on the road', 'in the school'], 'on the river'],
    ['Which boat wins?', 'কোন নৌকা জেতে?', ['the green boat', 'the red boat', 'the blue boat'], 'the green boat'],
    ['What do the boys do while they paddle?', 'দাঁড় বাওয়ার সময় ছেলেরা কী করে?', ['They sing together.', 'They sleep.', 'They eat.'], 'They sing together.'],
  ]),
  S('our-garden', 97, 'Our Garden', 'আমাদের বাগান', [
    ['We have a small garden behind our house.', 'আমাদের বাড়ির পেছনে একটা ছোট বাগান আছে।'],
    ['Mum plants beans and tomatoes.', 'মা শিম আর টমেটোর গাছ লাগান।'],
    ['Every morning, I give the plants water.', 'প্রতিদিন সকালে আমি গাছে পানি দিই।'],
    ['One day, a bee sits on a flower.', 'একদিন একটা মৌমাছি একটা ফুলে বসে।'],
    ['Soon we have red tomatoes to eat.', 'কিছুদিন পরেই আমাদের খাওয়ার জন্য লাল টমেটো হয়।'],
  ], [
    ['Where is the garden?', 'বাগানটা কোথায়?', ['behind the house', 'in the school', 'on a boat'], 'behind the house'],
    ['What does the child give the plants?', 'শিশুটি গাছে কী দেয়?', ['water', 'milk', 'rice'], 'water'],
    ['What do they get to eat?', 'তারা কী খেতে পায়?', ['red tomatoes', 'mangoes', 'fish'], 'red tomatoes'],
  ]),
];

export const STORY_MAP = new Map(STORIES.map((s) => [s.id, s]));
