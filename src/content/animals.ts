import type { Topic } from './types.ts'

const MONARCH = 'https://kids.nationalgeographic.com/animals/invertebrates/facts/monarch-butterfly'
const HONEYBEE = 'https://kids.nationalgeographic.com/animals/invertebrates/facts/honeybee'
const ELEPHANT = 'https://nationalzoo.si.edu/animals/asian-elephant'
const PENGUIN = 'https://kids.nationalgeographic.com/animals/birds/facts/emperor-penguin'
const FROG = 'https://www.nps.gov/upde/learn/nature/frogs-and-toads.htm'
const FLY_EYES_ABER = 'https://www.aber.ac.uk/en/news/archive/2025/09/title-284247-en.html'
const FLY_EYES_AIP = 'https://publishing.aip.org/publications/latest-content/pesky-insect-inspires-practical-technology/'
const FLY_EYES_CONVERSATION = 'https://theconversation.com/flies-evade-your-swatting-thanks-to-sophisticated-vision-and-neural-shortcuts-187051'

export const TOPICS: Topic[] = [
  {
    id: 'butterfly',
    category: 'animals',
    title: { zh: '蝴蝶的一生', en: "A butterfly's life" },
    scene: 'butterfly',
    facts: [
      {
        focus: 'egg',
        source: MONARCH,
        text: {
          little: { zh: '蝴蝶媽媽把卵產在乳草上。', en: 'A mother monarch lays eggs on milkweed.' },
          middle: { zh: '帝王斑蝶媽媽把很小的圓形卵，產在乳草上。', en: 'Monarch butterfly mothers lay tiny, round eggs on milkweed plants.' },
          big: {
            zh: '帝王斑蝶媽媽把很小的圓形卵產在乳草上。毛毛蟲出生後，只吃乳草的葉子。',
            en: 'Monarch mothers lay tiny, round eggs on milkweed plants. When the caterpillars hatch, milkweed is the only food they eat.',
          },
        },
      },
      {
        focus: 'caterpillar',
        source: MONARCH,
        text: {
          little: { zh: '毛毛蟲一直吃，一直長大。', en: 'The caterpillar eats and eats and grows.' },
          middle: { zh: '毛毛蟲大約兩個星期都在不停的吃。牠一邊長大，一邊脫皮。', en: 'For about two weeks, the caterpillar eats all the time. It sheds its skin as it grows.' },
          big: {
            zh: '毛毛蟲大約兩個星期都在不停的吃乳草。牠會脫掉舊皮，才能長得更大。接著，牠就準備變成蛹。',
            en: 'For about two weeks, the caterpillar eats milkweed almost all the time. It grows by shedding its old skin. Then it is ready to become a pupa.',
          },
        },
      },
      {
        focus: 'chrysalis',
        source: MONARCH,
        text: {
          little: { zh: '蛹裡面會變出一隻蝴蝶！', en: 'A butterfly comes out of the chrysalis!' },
          middle: {
            zh: '毛毛蟲用絲把自己黏在葉子或樹枝上，再變成硬硬的蛹。大約 9 到 15 天後，蝴蝶就出來了。',
            en: 'The caterpillar attaches itself to a leaf or branch with silk and makes a hard shell. After 9 to 15 days, a butterfly comes out.',
          },
          big: {
            zh: '毛毛蟲用絲把自己黏在葉子或樹枝上，脫皮後變成硬硬的蛹。大約 9 到 15 天後，蝴蝶從蛹裡出來。從卵到蝴蝶，大約要一個月。',
            en: 'The caterpillar attaches itself to a leaf or branch with silk, sheds its skin and forms a hard chrysalis. After 9 to 15 days, a butterfly comes out. The whole change from egg to butterfly takes about a month.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '帝王斑蝶的毛毛蟲吃什麼？', en: 'What do monarch caterpillars eat?' },
      answers: [
        { zh: '乳草葉子', en: 'Milkweed leaves' },
        { zh: '花蜜', en: 'Nectar' },
      ],
      correct: 0,
    },
  },
  {
    id: 'honeybee',
    category: 'animals',
    title: { zh: '蜜蜂', en: 'The honeybee' },
    scene: 'honeybee',
    facts: [
      {
        focus: 'queen',
        source: HONEYBEE,
        text: {
          little: { zh: '蜂后負責產卵。', en: 'The queen bee lays the eggs.' },
          middle: { zh: '一個蜂窩通常只有一隻蜂后。她的工作就是產卵。', en: 'A hive usually has only one queen. Her job is to lay eggs.' },
          big: {
            zh: '一個蜂窩通常只有一隻蜂后，她負責產下新一代的卵。如果蜂后死了，工蜂會餵一隻工蜂吃「蜂王乳」。這樣，牠就能變成新的蜂后。',
            en: 'A hive usually has only one queen, and she lays the eggs. If the queen dies, workers feed one worker a special food called royal jelly. That bee then becomes a new queen.',
          },
        },
      },
      {
        focus: 'workers',
        source: HONEYBEE,
        text: {
          little: { zh: '工蜂到花朵上找食物。', en: 'Worker bees collect food from flowers.' },
          middle: { zh: '工蜂會去花朵採花粉和花蜜。牠們也會蓋蜂窩、保護蜂窩。', en: 'Worker bees gather pollen and nectar from flowers. They also build and guard the hive.' },
          big: {
            zh: '工蜂會去花朵採花粉和花蜜。牠們也會蓋蜂窩、保護和打掃蜂窩。牠們還會拍動翅膀，讓蜂窩裡的空氣流動。',
            en: 'Worker bees gather pollen and nectar from flowers. They also build, guard and clean the hive. They even beat their wings to move air through the hive.',
          },
        },
      },
      {
        focus: 'flowers',
        source: HONEYBEE,
        text: {
          little: { zh: '蜜蜂會幫花朵傳粉。', en: 'Honeybees help pollinate flowers.' },
          middle: { zh: '蜜蜂是很重要的傳粉昆蟲。牠們會幫花、水果和蔬菜傳粉。', en: 'Honeybees are important pollinators. They pollinate flowers, fruits and vegetables.' },
          big: {
            zh: '蜜蜂是很重要的傳粉昆蟲，會幫花、水果和蔬菜傳粉。可是有些蜂窩裡的蜜蜂正在消失。科學家還不確定是什麼原因。',
            en: 'Honeybees are important pollinators of flowers, fruits and vegetables. But honeybees are disappearing from some hives. Scientists are not sure why.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '一個蜂窩通常有幾隻蜂后？', en: 'How many queens does a hive usually have?' },
      answers: [
        { zh: '一隻', en: 'One' },
        { zh: '很多隻', en: 'Many' },
      ],
      correct: 0,
    },
  },
  {
    id: 'elephant',
    category: 'animals',
    title: { zh: '亞洲象', en: 'The Asian elephant' },
    scene: 'elephant',
    facts: [
      {
        focus: 'trunk',
        source: ELEPHANT,
        text: {
          little: { zh: '大象的鼻子力氣很大！', en: "An elephant's trunk is very strong!" },
          middle: {
            zh: '象鼻是鼻子和上唇長在一起變成的。象鼻可以吸水，再噴進嘴巴裡。',
            en: 'The trunk is the nose and upper lip joined together. Elephants suck up water with it and squirt it into their mouths.',
          },
          big: {
            zh: '象鼻是鼻子和上唇合在一起。裡面有大約 15 萬個肌肉單位，可以往任何方向動。象鼻很靈巧，也能輕鬆舉起重物。',
            en: 'The trunk is the nose and upper lip joined together. It has about 150,000 muscle units, so it can move in any direction. It is gentle but strong enough to lift heavy things.',
          },
        },
      },
      {
        focus: 'ears',
        source: ELEPHANT,
        text: {
          little: { zh: '大象搧耳朵來涼快。', en: 'Elephants flap their ears to cool down.' },
          middle: { zh: '大象的大耳朵裡有很多血管。天氣熱時，牠會搧耳朵讓身體涼快。', en: "An elephant's big ears have many blood vessels. On hot days, it flaps its ears to cool off." },
          big: {
            zh: '大象的大耳朵裡有很多血管。天熱時搧耳朵，血管裡的血就會變涼。涼涼的血流遍全身，讓體溫降低好幾度。',
            en: "An elephant's big ears are full of blood vessels. Flapping them on hot days cools the blood inside. The cooler blood flows through the body and lowers its temperature by several degrees.",
          },
        },
      },
      {
        focus: 'food',
        source: ELEPHANT,
        text: {
          little: { zh: '大象主要吃草。', en: 'Elephants eat mostly grass.' },
          middle: { zh: '亞洲象主要吃草。牠們也吃樹葉、樹根、樹皮和水果。', en: 'Asian elephants mostly eat grass. They also eat leaves, roots, bark and fruit.' },
          big: {
            zh: '亞洲象主要吃草，也吃很多樹葉、樹根、樹皮和水果。在野外，牠們一天要吃大約 74 到 150 公斤的食物。',
            en: 'Asian elephants mostly eat grass, plus lots of leaves, roots, bark and fruit. In the wild, they eat about 74 to 150 kilograms of food a day.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '大象為什麼要搧耳朵？', en: 'Why do elephants flap their ears?' },
      answers: [
        { zh: '讓身體涼快', en: 'To cool down' },
        { zh: '趕走小鳥', en: 'To scare away birds' },
      ],
      correct: 0,
    },
  },
  {
    id: 'penguin',
    category: 'animals',
    title: { zh: '皇帝企鵝', en: 'The emperor penguin' },
    scene: 'penguin',
    facts: [
      {
        focus: 'home',
        source: PENGUIN,
        text: {
          little: { zh: '皇帝企鵝是不會飛的鳥。', en: 'Emperor penguins are birds that cannot fly.' },
          middle: { zh: '皇帝企鵝是不會飛的鳥。牠們一輩子都住在南極的冰上和海裡。', en: 'Emperor penguins are birds that cannot fly. They spend their whole lives on Antarctic ice and in its waters.' },
          big: {
            zh: '皇帝企鵝是不會飛的鳥，一輩子都住在南極的冰上和海裡。牠們最重大約 40 公斤。',
            en: 'Emperor penguins are flightless birds that spend their whole lives on Antarctic ice and in its waters. They can weigh up to about 40 kilograms (88 pounds).',
          },
        },
      },
      {
        focus: 'egg',
        source: PENGUIN,
        text: {
          little: { zh: '企鵝爸爸把蛋放在腳上。', en: 'The penguin dad keeps the egg on his feet.' },
          middle: { zh: '企鵝媽媽只生一顆蛋，就離開去海裡。爸爸把蛋放在腳上，保持溫暖。', en: 'The mother lays just one egg, then leaves for the sea. The father keeps it warm on his feet.' },
          big: {
            zh: '企鵝媽媽只生一顆蛋，然後就離開。爸爸把蛋放在腳上，用溫暖的育兒袋蓋住。牠在寒風和暴風雪中站了大約 65 天。',
            en: 'The mother lays one egg, then leaves. The father balances it on his feet under a warm, feathered pouch. He stands for about 65 days through icy winds and storms.',
          },
        },
      },
      {
        focus: 'chicks',
        source: PENGUIN,
        text: {
          little: { zh: '小企鵝會聚在一起。', en: 'Penguin chicks stay together in groups.' },
          middle: { zh: '爸媽去海裡抓魚時，小企鵝會聚成一群。這群小企鵝叫做「托兒所」。', en: 'When parents go fishing, the chicks wait together in a group. The group is called a crèche.' },
          big: {
            zh: '爸媽去抓魚時，小企鵝會聚成一群，叫做「托兒所」。到了 12 月，南極的冰開始裂開，海水離得更近。這時小企鵝已經長大，可以自己下海抓魚。',
            en: 'While parents fish, chicks gather in groups called crèches. By December, the Antarctic ice starts to break up and open water comes closer. Then the chicks are old enough to swim and fish for themselves.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '誰把企鵝蛋放在腳上保暖？', en: 'Which parent keeps the egg warm on its feet?' },
      answers: [
        { zh: '企鵝媽媽', en: 'The mother' },
        { zh: '企鵝爸爸', en: 'The father' },
      ],
      correct: 1,
    },
  },
  {
    id: 'frog',
    category: 'animals',
    title: { zh: '青蛙的一生', en: "A frog's life" },
    scene: 'frog',
    facts: [
      {
        focus: 'eggs',
        source: FROG,
        text: {
          little: { zh: '青蛙媽媽通常在水裡產卵。', en: 'A mother frog usually lays eggs in water.' },
          middle: { zh: '青蛙媽媽通常把卵產在水裡或潮濕的地方。青蛙卵會一團一團的聚在一起。', en: 'A mother frog lays eggs in water or a damp place. Frog eggs come in clusters.' },
          big: {
            zh: '青蛙媽媽通常把卵產在水裡或潮濕的地方。青蛙卵會聚成一團，蟾蜍卵則排成細長的一條。',
            en: 'After mating, a mother frog lays eggs, usually in water or a damp place. Frog eggs come in clusters, but toad eggs form long, thin strings.',
          },
        },
      },
      {
        focus: 'tadpole',
        source: FROG,
        text: {
          little: { zh: '蝌蚪有尾巴，住在水裡。', en: 'A tadpole has a tail and lives in water.' },
          middle: { zh: '卵孵出來的是蝌蚪。蝌蚪有鰓和尾巴，只住在水裡。', en: 'The eggs hatch into tadpoles. Tadpoles have gills and a tail, and live only in water.' },
          big: {
            zh: '卵孵出來的是蝌蚪，牠們有鰓和尾巴，只住在水裡。大部分蝌蚪吃藻類和植物。也有些蝌蚪吃肉，甚至會吃別的蝌蚪！',
            en: 'The eggs hatch into tadpoles, which have gills and a tail and live only in water. Most tadpoles eat algae and plants. Some eat meat and may even eat other tadpoles!',
          },
        },
      },
      {
        focus: 'frog',
        source: FROG,
        text: {
          little: { zh: '蝌蚪會長出腳，變成青蛙！', en: 'A tadpole grows legs and becomes a frog!' },
          middle: { zh: '蝌蚪慢慢長出腿和肺，尾巴和鰓不見了。這時牠就能爬到陸地上。', en: 'Slowly, the tadpole grows legs and lungs and loses its tail and gills. Then it can move onto land.' },
          big: {
            zh: '蝌蚪長大時會變身：尾巴和鰓不見了，長出腿和肺。這個改變叫做「變態」。變好以後，青蛙就可以爬上陸地了。',
            en: 'As a tadpole grows, it loses its tail and gills and grows legs and lungs. This change is called metamorphosis. Afterward, the young frog can move onto land.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '蝌蚪長大會變成什麼？', en: 'What does a tadpole grow into?' },
      answers: [
        { zh: '魚', en: 'A fish' },
        { zh: '青蛙', en: 'A frog' },
      ],
      correct: 1,
    },
  },
  {
    id: 'fly-eyes',
    category: 'animals',
    title: { zh: '蒼蠅的眼睛看到什麼？', en: 'How does a fly see?' },
    scene: 'fly-eyes',
    facts: [
      {
        focus: 'many',
        source: FLY_EYES_ABER,
        text: {
          little: { zh: '蒼蠅的大眼睛由很多小眼睛組成。', en: 'A fly’s big eye is made of many tiny eyes.' },
          middle: {
            zh: '蒼蠅的每隻大眼睛，有幾百到幾千個小鏡片。每個小鏡片都屬於一個小眼。',
            en: 'Each big fly eye has hundreds or thousands of tiny lenses. Each lens belongs to one tiny eye.',
          },
          big: {
            zh: '人的眼睛只有一個鏡片，蒼蠅的大眼睛卻有很多個。果蠅大約有 700 個，麗蠅大約有 5000 個。每個鏡片下面的小眼，有 8 個感光細胞。',
            en: 'A human eye has one lens, but a fly’s big eye has many. A fruit fly has about 700, and a blowfly about 5,000. Each lens sits on a tiny eye with eight light-sensing cells.',
          },
        },
      },
      {
        focus: 'around',
        source: FLY_EYES_AIP,
        text: {
          little: { zh: '蒼蠅幾乎能看到四面八方。', en: 'A fly can see almost all around itself.' },
          middle: {
            zh: '蒼蠅的大眼睛圓圓鼓鼓的。牠幾乎能看到自己四周的每個方向。',
            en: 'A fly’s big eyes bulge out. It can see almost all the way around itself.',
          },
          big: {
            zh: '蒼蠅的眼睛鼓鼓的，上面的小眼排成六角形。這些小眼合起來，讓蒼蠅能看到將近 360 度。也就是說，牠幾乎能看到自己四周一整圈。',
            en: 'A fly’s eyes bulge out, with tiny eyes packed in a pattern of hexagons. Together they give the fly a view of nearly 360 degrees. That means it can see almost a full circle around itself.',
          },
        },
      },
      {
        focus: 'fast',
        source: FLY_EYES_CONVERSATION,
        text: {
          little: { zh: '蒼蠅很會看快速的動作。', en: 'Flies are very good at seeing fast movement.' },
          middle: {
            zh: '蒼蠅看快速的動作，比我們厲害很多。所以蒼蠅很難抓到。',
            en: 'Flies see fast movement much better than we do. That is why flies are so hard to catch.',
          },
          big: {
            zh: '我們每秒最多只能分辨大約 60 次閃光，有些蒼蠅能分辨 250 次。電影在我們眼中是連續的，在蒼蠅眼中卻像一張張圖片。所以蒼蠅很快就能發現靠近的手，很難抓到。',
            en: 'We can see at most about 60 flashes of light each second, but some flies can see 250. A movie looks smooth to us, but to a fly it looks like a slide show. This fast vision helps a fly notice a hand coming, so flies are hard to catch.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '蒼蠅的大眼睛是由什麼組成的？', en: 'What is a fly’s big eye made of?' },
      answers: [
        { zh: '很多小眼睛', en: 'Many tiny eyes' },
        { zh: '一個大鏡片', en: 'One big lens' },
      ],
      correct: 0,
    },
  },
]
