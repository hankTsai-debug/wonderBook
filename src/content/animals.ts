import type { Topic } from './types.ts'

const MONARCH = 'https://kids.nationalgeographic.com/animals/invertebrates/facts/monarch-butterfly'
const HONEYBEE = 'https://kids.nationalgeographic.com/animals/invertebrates/facts/honeybee'
const ELEPHANT = 'https://nationalzoo.si.edu/animals/asian-elephant'
const FROG = 'https://www.nps.gov/upde/learn/nature/frogs-and-toads.htm'
const FLY_EYES_ABER = 'https://www.aber.ac.uk/en/news/archive/2025/09/title-284247-en.html'
const FLY_EYES_AIP = 'https://publishing.aip.org/publications/latest-content/pesky-insect-inspires-practical-technology/'
const FLY_EYES_CONVERSATION = 'https://theconversation.com/flies-evade-your-swatting-thanks-to-sophisticated-vision-and-neural-shortcuts-187051'
const BEAR = 'https://zoo.kcg.gov.tw/zh-tw/animal/17/'
// 石虎: the agriculture ministry's magazine page (with photos from the endemic species centre), and Taipei Zoo's learning sheet.
const LEOPARD_CAT = 'https://www.moa.gov.tw/ws.php?id=2508352'
const LEOPARD_CAT_ZOO = 'https://www-ws.gov.taipei/001/Upload/432/relfile/57289/8446574/208fb4a9-91a5-4692-ac3b-4fe1edeb1936.pdf'
const GIRAFFE = 'https://animals.sandiegozoo.org/animals/giraffe'
// Taipei Zoo's answer sheet for 臺灣黑熊: largest land carnivore, and its numbers show forest health.
const BEAR_ZOO_SHEET = 'https://www-ws.gov.taipei/001/Upload/432/relfile/57289/8446574/c8733302-1d55-4910-820a-6f5bb71df965.pdf'
// 魚缸 (Hank approved the text on 2026-12-28): pond aeration from Clemson Extension, photosynthesis from
// UF IFAS, and the helpful bacteria and water changes from RSPCA Australia's knowledge base.
const TANK_AIR = 'https://www.clemson.edu/extension/water/stormwater-ponds/problem-solving/aeration-circulation.html'
const TANK_PLANTS = 'https://plants.ifas.ufl.edu/overview-of-florida-waters/water-quality/photosynthesis/'
const TANK_WATER = 'https://kb.rspca.org.au/knowledge-base/why-is-water-quality-important-when-setting-up-a-fish-aquarium/'
// 大貓熊, 紅袋鼠 and 無尾熊 (Hank, 2026-12-29). Every claim was checked on its page on 2026-12-29.
// Smithsonian's National Zoo, giant panda.
const PANDA = 'https://nationalzoo.si.edu/animals/giant-panda'
// 臺北市立動物園 press release 〈大貓熊寶寶-乳名圓仔〉, 2013-07-10 (102-07-10). Taiwan link.
const PANDA_TAIPEI = 'https://www.zoo.gov.taipei/News_Content.aspx?n=BD065B2FA7782989&sms=72544237BBE4C5F6&s=C4394C76364D2A5C'
// UNSW newsroom, 2014-07: on the Biology Letters study (Colorado Boulder, Simon Fraser, UNSW's Terry Dawson).
const KANGAROO_TAIL = 'https://www.unsw.edu.au/newsroom/news/2014/07/kangaroos-use-tail-as-fifth-leg'
// Australian Museum, red kangaroo.
const KANGAROO_AM = 'https://australian.museum/learn/animals/mammals/red-kangaroo/'
// San Diego Zoo Wildlife Alliance, kangaroo and wallaby.
const KANGAROO_SDZ = 'https://animals.sandiegozoo.org/animals/kangaroo-and-wallaby'
// San Diego Zoo Wildlife Alliance, koala.
const KOALA = 'https://animals.sandiegozoo.org/animals/koala'
// 臺北市立動物園 press release 〈無尾熊VS大貓熊-圓仔成長迅速〉, 2013-07-23 (102-07-23). Taiwan link.
const KOALA_TAIPEI = 'https://www.zoo.gov.taipei/News_Content.aspx?n=BD065B2FA7782989&sms=72544237BBE4C5F6&s=4CF9F3DE68CC61DA'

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
    deeper: {
      focus: 'caterpillar',
      source: MONARCH,
      text: {
        zh: '帝王斑蝶鮮豔的顏色，是在警告敵人牠有毒。牠的毒，來自當毛毛蟲時吃下的乳草。吃過帝王斑蝶的動物會覺得不舒服，以後就不敢再吃了。',
        en: 'A monarch\'s bright colours warn predators that it is poisonous. The poison comes from the milkweed it ate as a caterpillar. An animal that eats one feels sick and avoids monarchs after that.',
      },
    },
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
    deeper: {
      focus: 'workers',
      source: HONEYBEE,
      text: {
        zh: '整個冬天，蜜蜂都靠存起來的蜂蜜和花粉過活。牠們會擠成一顆球來保暖。雄蜂在冬天會被趕出蜂窩，因為冬天的蜂窩要省著過日子。',
        en: 'All winter, honeybees live on the honey and pollen they stored. They huddle into a ball to keep warm. Male bees, called drones, are pushed out for the winter, when the hive must survive on very little.',
      },
    },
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
    deeper: {
      focus: 'food',
      source: ELEPHANT,
      text: {
        zh: '亞洲象一生有 6 套牙齒，出生時就都藏在頭骨裡。舊牙磨壞了，會像輸送帶一樣往前移然後掉出來，更大的新牙就補上來。科學家看大象的臼齒，就能估計牠幾歲。',
        en: 'An Asian elephant has six sets of teeth, all hidden in its skull at birth. Worn teeth move forward and fall out, like on a conveyor belt, and bigger ones take their place. By looking at its molars, scientists can estimate an elephant\'s age.',
      },
    },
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
    deeper: {
      focus: 'frog',
      source: FROG,
      text: {
        zh: '青蛙的長舌頭能一下子彈出去抓住蟲子，不到一秒就拉回嘴裡。吞東西時，牠的眼睛會往裡面縮，幫忙把食物推進喉嚨。',
        en: 'A frog\'s long tongue darts out to grab an insect and pulls it into its mouth in less than a second. When it swallows, its eyes pull inward to help push the food down its throat.',
      },
    },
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
    deeper: {
      focus: 'many',
      source: FLY_EYES_ABER,
      text: {
        zh: '蒼蠅看東西很快，卻看得很模糊。人在 6 公尺外看得清的視力表，家蠅要湊到 6 公分才看得清。蒼蠅想看得跟人一樣清楚，眼睛得大到直徑 1 公尺！',
        en: 'A fly sees fast but blurry. A housefly would need to be 6 centimetres from an eye chart to see what we see from 6 metres. To see as sharply as us, its eyes would need to be about one metre wide!',
      },
    },
    quiz: {
      question: { zh: '蒼蠅的大眼睛是由什麼組成的？', en: 'What is a fly’s big eye made of?' },
      answers: [
        { zh: '很多小眼睛', en: 'Many tiny eyes' },
        { zh: '一個大鏡片', en: 'One big lens' },
      ],
      correct: 0,
    },
  },
  {
    id: 'black-bear',
    category: 'animals',
    title: { zh: '臺灣黑熊', en: 'The Formosan black bear' },
    scene: 'black-bear',
    facts: [
      {
        focus: 'mark',
        source: BEAR,
        text: {
          little: { zh: '臺灣黑熊胸前有白色的V字。', en: 'This bear has a white V on its chest.' },
          middle: { zh: '臺灣黑熊胸前有V字形的白色斑紋。這個斑紋像彎彎的月亮，所以牠也叫「月熊」。', en: 'A Formosan black bear has a white V-shaped mark on its chest. It looks like a crescent moon, so it is also called a moon bear.' },
          big: { zh: '臺灣黑熊是臺灣唯一的原生熊，只住在臺灣。牠胸前有V字形的白色斑紋，像彎彎的月亮。所以牠也叫做「月熊」。', en: "The Formosan black bear is Taiwan's only native bear, and it lives nowhere else. Its chest has a white V-shaped mark like a crescent moon. That is why it is also called the moon bear." },
        },
      },
      {
        focus: 'climb',
        source: BEAR,
        text: {
          little: { zh: '黑熊很會爬樹，也會游泳。', en: 'Black bears are good at climbing trees and swimming.' },
          middle: { zh: '黑熊用長長的爪子爬樹。牠也很會游泳。', en: 'Black bears use their long claws to climb trees. They are good swimmers, too.' },
          big: { zh: '黑熊用長長的爪子爬樹，也很會游泳。牠沒有固定的家，會做臨時的窩。臺灣黑熊不冬眠。', en: 'Black bears climb trees with their long claws, and they swim well. They have no fixed home and make short-term nests instead. Formosan black bears do not hibernate.' },
        },
      },
      {
        focus: 'food',
        source: BEAR,
        text: {
          little: { zh: '黑熊大多吃植物。', en: 'Black bears eat mostly plants.' },
          middle: { zh: '黑熊的食物大約八成是植物。牠用靈敏的鼻子找食物。', en: "About 80 percent of a black bear's food is plants. It finds food with its keen nose." },
          big: { zh: '黑熊的食物大約八成是植物，因為植物在野外比較好找。牠用靈敏的鼻子找食物。牠常在清晨和黃昏出來覓食。', en: "About 80 percent of a black bear's food is plants, because plants are easier to find in the wild. It sniffs out food with its keen nose. It looks for food at dawn and dusk." },
        },
      },
    ],
    deeper: {
      focus: 'food',
      source: BEAR_ZOO_SHEET,
      text: {
        zh: '臺灣黑熊是臺灣陸地上最大的食肉動物，站在食物鏈的最頂端。所以黑熊的數量穩不穩定，可以看出臺灣的森林健不健康。',
        en: 'The Formosan black bear is the biggest land carnivore in Taiwan, at the top of the food chain. So whether bear numbers stay steady shows whether Taiwan\'s forests are healthy.',
      },
    },
    quiz: {
      question: { zh: '臺灣黑熊胸前的白色斑紋是什麼形狀？', en: "What shape is the white mark on the bear's chest?" },
      answers: [
        { zh: 'V字形', en: 'A V' },
        { zh: '圓點', en: 'Round dots' },
      ],
      correct: 0,
    },
  },
  {
    id: 'leopard-cat',
    category: 'animals',
    title: { zh: '石虎', en: 'The leopard cat' },
    scene: 'leopard-cat',
    facts: [
      {
        focus: 'look',
        source: LEOPARD_CAT,
        text: {
          little: { zh: '石虎是臺灣僅存的原生野貓。', en: "The leopard cat is Taiwan's last native wild cat." },
          middle: { zh: '石虎長得很像家貓。不同的是，牠的耳朵後面是黑底白斑。', en: 'A leopard cat looks a lot like a pet cat. But the backs of its ears are black with a white spot.' },
          big: { zh: '石虎是臺灣僅存的原生貓科動物，長得很像家貓。牠的耳朵後面是黑底白斑，兩眼之間有白色條紋。牠的毛上還有像錢幣大小的黑斑點。', en: "The leopard cat is Taiwan's last native wild cat, and it looks like a pet cat. The backs of its ears are black with white spots, and it has white stripes between its eyes. Its fur has dark spots the size of coins." },
        },
      },
      {
        focus: 'night',
        source: LEOPARD_CAT,
        text: {
          little: { zh: '石虎常在清晨和黃昏出來。', en: 'Leopard cats come out at dawn and dusk.' },
          middle: { zh: '石虎大多在清晨和黃昏活動。牠會抓老鼠、松鼠和野兔來吃。', en: 'Leopard cats are most active at dawn and dusk. They hunt mice, squirrels and wild rabbits.' },
          big: { zh: '石虎大多在清晨和黃昏活動，而且喜歡獨來獨往。牠住在淺山的森林、草地和農田旁邊。牠吃老鼠、松鼠和野兔，也吃鳥、青蛙和蜥蜴。', en: 'Leopard cats are most active at dawn and dusk, and they live alone. They live in low hill forests next to grassland and farms. They eat mice, squirrels and rabbits, plus birds, frogs and lizards.' },
        },
      },
      {
        focus: 'help',
        source: LEOPARD_CAT_ZOO,
        text: {
          little: { zh: '在郊區開車要慢，保護石虎。', en: 'Drive slowly in the countryside to protect leopard cats.' },
          middle: { zh: '石虎是瀕臨絕種的動物。在郊區開車要放慢速度，才不會撞到牠。', en: 'Leopard cats are endangered. Drivers should slow down in the countryside so they do not hit them.' },
          big: { zh: '石虎是瀕臨絕種的動物，需要大家保護。在郊區開車要放慢速度。到處亂跑的狗和貓，也會傷害石虎。', en: 'Leopard cats are endangered, so they need our help. Drivers should slow down in the countryside. Stray dogs and cats can also hurt leopard cats.' },
        },
      },
    ],
    deeper: {
      focus: 'help',
      source: LEOPARD_CAT,
      text: {
        zh: '石虎以前在臺灣很常見。現在因為人類的影響，牠們可能只剩苗栗到嘉義之間的淺山。野外的石虎，估計不到 500 隻。',
        en: 'Leopard cats were once common in Taiwan. Because of human activity, they may now live only in the low hills between Miaoli and Chiayi. Fewer than 500 are thought to be left in the wild.',
      },
    },
    quiz: {
      question: { zh: '怎樣做可以幫助石虎？', en: 'How can we help leopard cats?' },
      answers: [
        { zh: '在郊區開車慢慢開', en: 'Drive slowly in the countryside' },
        { zh: '拿飼料餵石虎', en: 'Feed them pet food' },
      ],
      correct: 0,
    },
  },
  {
    id: 'giraffe',
    category: 'animals',
    title: { zh: '長頸鹿', en: 'The giraffe' },
    scene: 'giraffe',
    facts: [
      {
        focus: 'neck',
        source: GIRAFFE,
        text: {
          little: { zh: '長頸鹿是最高的陸地動物。', en: 'Giraffes are the tallest animals on land.' },
          middle: { zh: '長頸鹿是最高的陸地動物。牠的脖子和我們一樣，只有 7 塊骨頭。', en: 'Giraffes are the tallest land animals. Their necks have just seven bones, like ours.' },
          big: { zh: '長頸鹿是最高的陸地動物，脖子大約 1.8 公尺長。牠的脖子和我們一樣，只有 7 塊骨頭。可是每一塊都可以超過 25 公分長！', en: 'Giraffes are the tallest land animals, with necks about 1.8 metres long. Their necks have just seven bones, the same as ours. But each bone can be over 25 centimetres long!' },
        },
      },
      {
        focus: 'tongue',
        source: GIRAFFE,
        text: {
          little: { zh: '長頸鹿的舌頭很長，顏色很深。', en: "A giraffe's tongue is long and dark." },
          middle: { zh: '長頸鹿最愛吃金合歡樹的葉子。牠用長舌頭繞過尖刺，把葉子拉下來。', en: 'Giraffes love acacia leaves. They reach around the sharp thorns with their long tongues.' },
          big: { zh: '長頸鹿最愛吃金合歡樹的葉子，可是樹上有長長的尖刺。牠用 46 公分長的舌頭和嘴唇，繞過尖刺吃葉子。深色的舌頭可能可以防止曬傷。', en: 'Giraffes love acacia leaves, even though acacia trees have long thorns. They reach around the thorns with their lips and 46-centimetre tongues. The dark tongue may protect it from sunburn.' },
        },
      },
      {
        focus: 'calf',
        source: GIRAFFE,
        text: {
          little: { zh: '長頸鹿寶寶一出生就掉到地上。', en: 'A baby giraffe drops to the ground at birth.' },
          middle: { zh: '長頸鹿寶寶出生時，會掉到地上。大約一小時後，牠就能站起來走路。', en: 'A baby giraffe falls to the ground when it is born. It can stand and walk after about an hour.' },
          big: { zh: '長頸鹿寶寶出生時，前腳先出來，然後掉到地上。這一摔不會受傷，反而讓牠大口吸氣。大約一小時後，寶寶就能站起來走路。', en: 'A baby giraffe is born front feet first, then drops to the ground. The fall does not hurt, and it makes the calf take a big breath. After about an hour, it can stand and walk.' },
        },
      },
    ],
    deeper: {
      focus: 'tongue',
      source: GIRAFFE,
      text: {
        zh: '金合歡的葉子含有很多水，所以長頸鹿可以很久不喝水。牠喝水時得把頭低到很下面，比較容易被鱷魚這類敵人抓到。所以長頸鹿會一起去水邊，輪流把風。',
        en: 'Acacia leaves hold lots of water, so giraffes can go a long time without drinking. To drink, a giraffe must bend far down, which makes it easier for predators like crocodiles to catch it. So giraffes visit the water together and take turns keeping watch.',
      },
    },
    quiz: {
      question: { zh: '長頸鹿的脖子有幾塊骨頭？', en: "How many bones are in a giraffe's neck?" },
      answers: [
        { zh: '7 塊', en: 'Seven' },
        { zh: '70 塊', en: 'Seventy' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fish-tank',
    category: 'animals',
    title: { zh: '魚缸怎麼讓魚活下來？', en: 'How does a fish tank keep fish alive?' },
    scene: 'fish-tank',
    facts: [
      {
        focus: 'bubbler',
        source: TANK_AIR,
        text: {
          little: { zh: '魚需要水裡的氧氣才能活。', en: 'Fish need oxygen in the water to live.' },
          middle: { zh: '水裡的氧氣，大多是從水面上的空氣來的。冒泡器的泡泡，會把水推到水面。', en: 'Most oxygen in the water comes from the air above it. A bubbler’s bubbles push water up to the top.' },
          big: { zh: '池塘和魚缸裡的氧氣，主要來自水面上的空氣。冒泡器的泡泡往上冒，會推著底下的水流到水面。水到了水面，就能吸進更多氧氣。', en: 'In ponds and tanks, most oxygen comes from the air above the water. Rising bubbles push water from the bottom up to the top. There, the water picks up more oxygen.' },
        },
      },
      {
        focus: 'plant',
        source: TANK_PLANTS,
        text: {
          little: { zh: '水草在有光的時候，會做出氧氣。', en: 'In the light, water plants make oxygen.' },
          middle: { zh: '水草用光、水和二氧化碳來長大。這時候，它會把氧氣放進水裡。', en: 'Water plants use light, water and carbon dioxide to grow. As they do, they give off oxygen into the water.' },
          big: { zh: '水草在有光的時候行光合作用，用二氧化碳和水長大，同時放出氧氣。到了晚上沒有光，水草也會用掉水裡的氧氣。', en: 'In light, water plants use carbon dioxide and water to grow, and give off oxygen. This is photosynthesis. At night, with no light, plants use up some oxygen too.' },
        },
      },
      {
        focus: 'rocks',
        source: TANK_WATER,
        text: {
          little: { zh: '石頭上住著看不見的好細菌。', en: 'Tiny helpful bacteria live on the rocks.' },
          middle: { zh: '魚的便便會變成有毒的東西。石頭上的好細菌，會把它變得比較沒有毒。', en: 'Fish poo turns into something poisonous. Helpful bacteria on the rocks make it much less harmful.' },
          big: { zh: '魚的便便會變成很毒的「氨」。好細菌住在石頭、沙子和過濾器上，分兩步把氨變成毒性小很多的「硝酸鹽」。', en: 'Fish waste turns into ammonia, which is very toxic. Helpful bacteria on the rocks, gravel and filter change it in two steps into nitrate, which is much less toxic.' },
        },
      },
    ],
    // The scene shows this one as clean water coming in through the filter (SceneProps.deeper).
    deeper: {
      focus: 'rocks',
      source: TANK_WATER,
      text: {
        zh: '好細菌也清不完所有的髒東西。所以每星期要換掉大約 10% 到 25% 的水，也不要一次放進很多魚。',
        en: 'Bacteria cannot clean up everything. So each week, change about 10 to 25% of the tank water, and never add lots of fish at once.',
      },
    },
    quiz: {
      question: { zh: '魚的便便，是誰讓它變得比較沒有毒？', en: 'Who makes fish poo less harmful?' },
      answers: [
        { zh: '石頭上的好細菌', en: 'Helpful bacteria on the rocks' },
        { zh: '冒泡器的泡泡', en: 'The bubbler’s bubbles' },
        { zh: '魚缸的玻璃', en: 'The tank’s glass' },
      ],
      correct: 0,
    },
  },
  {
    id: 'giant-panda',
    category: 'animals',
    title: { zh: '大貓熊', en: 'The giant panda' },
    scene: 'giant-panda',
    facts: [
      {
        // PANDA: "To make up for the inefficient digestion, a panda needs to consume a comparatively large
        // amount of food — from 70 to 100 pounds of bamboo each day — to get all its nutrients."
        // "To obtain this much food means that a panda must spend 10 to 16 hours a day foraging and eating."
        // "The rest of its time is spent mostly sleeping and resting."
        // 70–100 lb = 31.8–45.4 kg, written "about 32 to 45 kilograms".
        focus: 'bamboo',
        source: PANDA,
        text: {
          little: { zh: '貓熊每天花很久的時間吃竹子。', en: 'Pandas spend a long time eating bamboo every day.' },
          middle: {
            zh: '貓熊一天要花 10 到 16 小時，找竹子、吃竹子。其他時間，牠大多在睡覺和休息。',
            en: 'A panda spends 10 to 16 hours a day finding and eating bamboo. Most of the rest of the time, it sleeps and rests.',
          },
          big: {
            zh: '貓熊一天要吃大約 32 到 45 公斤的竹子，才能得到足夠的養分。所以牠一天要花 10 到 16 小時，找竹子、吃竹子。其他時間，牠大多在睡覺和休息。',
            en: 'A panda must eat about 32 to 45 kilograms of bamboo a day to get enough nutrients. So it spends 10 to 16 hours a day finding and eating it. Most of the rest of the time, it sleeps and rests.',
          },
        },
      },
      {
        // PANDA: "A panda usually eats while sitting upright, in a pose that resembles how humans sit on the floor."
        // "This posture leaves the front paws free to grasp bamboo stems with the help of a "pseudo thumb,"
        // formed by an elongated and enlarged wrist bone covered with a fleshy pad of skin."
        // "pseudo thumb" is written 假拇指 / "false thumb" at every level (one term).
        focus: 'paw',
        source: PANDA,
        text: {
          little: { zh: '貓熊用「假拇指」抓住竹子。', en: 'A panda holds bamboo with a false thumb.' },
          middle: {
            zh: '貓熊吃東西時，常像人一樣坐在地上。牠的前掌用「假拇指」抓住竹子。',
            en: 'A panda usually sits up to eat, like a person on the floor. Its front paws hold bamboo with a false thumb.',
          },
          big: {
            zh: '貓熊通常坐得直直的吃東西，就像人坐在地板上。這樣前掌就空出來，可以抓竹子。牠的「假拇指」是一塊又長又大的手腕骨頭，外面包著軟軟的肉墊。',
            en: 'A panda usually sits upright to eat, like a person sitting on the floor. That leaves its front paws free to grip bamboo. Its false thumb is a long, big wrist bone covered with a soft pad of skin.',
          },
        },
      },
      {
        // PANDA_TAIPEI: 「剛出生的大貓熊寶寶身上有稀疏的白色體毛，眼睛未開，平均體重只有120-150公克」
        // 「「圓仔」出生體重183.4公克」 (183.4 > 150, so "a little more than most" is arithmetic on the page's numbers.)
        // Little's "very small" rests on 「只有120-150公克」.
        focus: 'cub',
        source: PANDA_TAIPEI,
        text: {
          little: { zh: '貓熊寶寶剛出生時好小好小。', en: 'A newborn panda cub is very, very small.' },
          middle: {
            zh: '剛出生的貓熊寶寶，眼睛還沒張開。牠身上只有稀疏的白毛。',
            en: 'A newborn panda cub has its eyes closed. It has only a little thin white fur.',
          },
          big: {
            zh: '剛出生的貓熊寶寶，平均只有 120 到 150 公克重，眼睛還沒張開。牠身上只有稀疏的白色細毛。臺北市立動物園的圓仔，出生時重 183.4 公克，比一般寶寶重一些。',
            en: 'A newborn panda cub weighs only 120 to 150 grams on average, and its eyes are closed. It has only a little thin white fur. Yuan Zai, born at Taipei Zoo, weighed 183.4 grams, a little more than most.',
          },
        },
      },
    ],
    deeper: {
      // PANDA: "A giant panda's digestive system is more similar to that of a carnivore than an herbivore,
      // and so much of what is eaten is passed as waste." "To make up for the inefficient digestion, a panda
      // needs to consume a comparatively large amount of food".
      focus: 'bamboo',
      source: PANDA,
      text: {
        zh: '貓熊的消化系統，比較像吃肉的動物，不像吃植物的動物。所以牠吃下去的竹子，很多都沒有被吸收，就變成便便排出來。為了補回來，牠只好吃很多很多竹子。',
        en: "A panda's gut works more like a meat eater's than a plant eater's. So much of the bamboo it eats comes out again as poo. To make up for it, a panda has to eat a lot.",
      },
    },
    quiz: {
      question: { zh: '貓熊用什麼抓住竹子？', en: 'What does a panda use to hold bamboo?' },
      answers: [
        { zh: '「假拇指」', en: 'A false thumb' },
        { zh: '尾巴', en: 'Its tail' },
      ],
      correct: 0,
    },
  },
  {
    id: 'red-kangaroo',
    category: 'animals',
    title: { zh: '紅袋鼠', en: 'The red kangaroo' },
    scene: 'red-kangaroo',
    facts: [
      {
        // KANGAROO_TAIL: "their tail becomes a powerful fifth leg" "when they are grazing on all fours – which is
        // most of the time" "they move both hind feet forward as a pair" "using their tails and front limbs together
        // to support their bodies" "the tails of red kangaroos provide as much propulsive force as their front and
        // hind legs combined" "if they're going to walk more than 5 metres, they get up and hop instead".
        focus: 'tail',
        source: KANGAROO_TAIL,
        text: {
          little: { zh: '袋鼠的尾巴像第五隻腳。', en: "A kangaroo's tail is like a fifth leg." },
          middle: {
            zh: '袋鼠吃草時，用尾巴和前腳撐住身體。兩隻後腳再一起往前移。',
            en: 'When a kangaroo grazes, its tail and front legs hold its body up. Then both back feet move forward together.',
          },
          big: {
            zh: '紅袋鼠四腳著地吃草時，尾巴就變成有力的第五隻腳。尾巴推動身體的力量，和前腳、後腳加起來一樣大。要走超過 5 公尺，牠就站起來改用跳的。',
            en: 'When a red kangaroo grazes on all fours, its tail becomes a strong fifth leg. The tail pushes as hard as its front and back legs together. To go more than 5 metres, it gets up and hops instead.',
          },
        },
      },
      {
        // KANGAROO_AM: "Females have one baby at a time, which at birth is the size of a jellybean."
        // "The infant immediately climbs into its mother's pouch" "The young Joey will permanently leave the pouch
        // at around 235 days old".
        focus: 'pouch',
        source: KANGAROO_AM,
        text: {
          little: { zh: '袋鼠寶寶住在媽媽的育兒袋裡。', en: "A baby kangaroo lives in its mum's pouch." },
          middle: {
            zh: '紅袋鼠寶寶出生時，只有一顆雷根糖那麼大。牠一出生，就馬上爬進媽媽的育兒袋。',
            en: "A newborn red kangaroo is the size of a jelly bean. It climbs straight into its mum's pouch.",
          },
          big: {
            zh: '紅袋鼠媽媽一次只生一隻寶寶，剛出生時只有一顆雷根糖那麼大。寶寶一出生，就馬上爬進媽媽的育兒袋。大約 235 天大時，牠才會永遠離開育兒袋。',
            en: 'A red kangaroo mother has one baby at a time, and at birth it is the size of a jelly bean. The baby climbs straight into her pouch. At about 235 days old, it leaves the pouch for good.',
          },
        },
      },
      {
        // KANGAROO_SDZ: "The largest is the red kangaroo" "The larger kangaroos can cover over 23 feet (7 meters) per
        // hop when cruising at top speed" "The red kangaroo is the fastest jumper in mammal land, bouncing up to
        // almost 35 miles (56 kilometers) per hour."
        focus: 'legs',
        source: KANGAROO_SDZ,
        text: {
          little: { zh: '紅袋鼠跳得又快又遠！', en: 'Red kangaroos hop fast and far!' },
          middle: {
            zh: '紅袋鼠是最大的袋鼠。牠跳最快的時候，一跳可以超過 7 公尺。',
            en: 'The red kangaroo is the largest kangaroo. At top speed, one hop can cover over 7 metres.',
          },
          big: {
            zh: '紅袋鼠是最大的袋鼠，也是哺乳動物裡跳得最快的。牠最快每小時可以跳將近 56 公里。全速前進時，一跳可以超過 7 公尺。',
            en: 'The red kangaroo is the largest kangaroo and the fastest hopper of all mammals. It can bounce along at almost 56 kilometres an hour. At top speed, one hop can cover over 7 metres.',
          },
        },
      },
    ],
    deeper: {
      // KANGAROO_AM: "The Red Kangaroo is an iconic Australian animal of the arid zone and is the largest living
      // marsupial in the world." "Male Red Kangaroos are double the body weight of females and can weigh up to 92kg
      // while the females can weigh up to 39kg." "a body length of up to 1.4m and tail up to 1m".
      focus: 'tail',
      source: KANGAROO_AM,
      text: {
        zh: '紅袋鼠是世界上現存最大的有袋動物。公袋鼠最重可達 92 公斤，母袋鼠最重大約 39 公斤。牠的尾巴最長可以到 1 公尺。',
        en: 'The red kangaroo is the largest living marsupial in the world. Males can weigh up to 92 kilograms, and females up to 39 kilograms. Its tail can be up to 1 metre long.',
      },
    },
    quiz: {
      question: { zh: '袋鼠的什麼像第五隻腳？', en: 'Which part of a kangaroo is like a fifth leg?' },
      answers: [
        { zh: '尾巴', en: 'Its tail' },
        { zh: '耳朵', en: 'Its ears' },
      ],
      correct: 0,
    },
  },
  {
    id: 'koala',
    category: 'animals',
    title: { zh: '無尾熊', en: 'The koala' },
    scene: 'koala',
    facts: [
      {
        // KOALA: "Koalas eat only eucalypt leaves." "there are more than 600 different kinds of eucalypt trees"
        // "Koalas prefer the leaves of about three dozen varieties." "To conserve energy, koalas sleep 18 to 22 hours
        // a day." "They don't get many calories from their diet, but they conserve energy by moving occasionally and
        // by sleeping as much as 20 hours each day." "They need to sleep a lot to give them time to digest their food."
        focus: 'leaves',
        source: KOALA,
        text: {
          little: { zh: '無尾熊只吃尤加利樹的葉子。', en: 'Koalas eat only eucalyptus leaves.' },
          middle: {
            zh: '無尾熊只吃尤加利樹的葉子。牠一天要睡 18 到 22 個小時。',
            en: 'Koalas eat only eucalyptus leaves. They sleep 18 to 22 hours a day.',
          },
          big: {
            zh: '尤加利樹有 600 多種，無尾熊最愛其中三十多種的葉子。這種葉子給的能量很少，所以無尾熊很少動。牠一天睡 18 到 22 小時，節省力氣，也有時間消化。',
            en: 'There are more than 600 kinds of eucalyptus, and koalas prefer about three dozen of them. The leaves give few calories, so koalas move only now and then. They sleep 18 to 22 hours a day to save energy and digest.',
          },
        },
      },
      {
        // KOALA: "When it is born, it is only about the size of a large jelly bean and is not yet fully developed."
        // "The joey attaches to one of two nipples in this warm, safe place where it drinks milk and grows during the
        // next six months." "After it grows too large for the pouch, the joey climbs onto its mother's back and holds
        // on with strong hands and feet."
        focus: 'joey',
        source: KOALA,
        text: {
          little: { zh: '無尾熊寶寶會趴在媽媽背上。', en: "A baby koala rides on its mum's back." },
          middle: {
            zh: '無尾熊寶寶先在媽媽的育兒袋裡喝奶長大。等育兒袋裝不下了，牠就爬到媽媽背上。',
            en: "A baby koala first drinks milk and grows in its mum's pouch. When it gets too big, it climbs onto her back.",
          },
          big: {
            zh: '無尾熊寶寶出生時，只有一顆大雷根糖那麼大。牠在育兒袋裡喝奶，長了大約六個月。等育兒袋裝不下了，牠就爬到媽媽背上，用手腳緊緊抓住。',
            en: "A newborn koala is only about the size of a large jelly bean. It drinks milk and grows in the pouch for about six months. When it is too big for the pouch, it climbs onto its mother's back and holds on tight.",
          },
        },
      },
      {
        // KOALA: "But koalas are not bears. They are members of a group of pouched mammals called marsupials."
        // "Marsupials include kangaroos, wallabies, wallaroos, wombats, possums, and opossums."
        focus: 'pouch',
        source: KOALA,
        text: {
          little: { zh: '無尾熊不是熊喔！', en: 'A koala is not a bear!' },
          middle: {
            zh: '無尾熊不是熊。牠是有育兒袋的哺乳動物，叫做有袋動物。',
            en: 'Koalas are not bears. They are pouched mammals called marsupials.',
          },
          big: {
            zh: '無尾熊不是熊，牠是有育兒袋的哺乳動物。這一類動物，叫做有袋動物。袋鼠和袋熊也是有袋動物喔！',
            en: 'A koala is not a bear but a mammal with a pouch. Animals like this are called marsupials. Kangaroos and wombats are marsupials too!',
          },
        },
      },
    ],
    deeper: {
      // KOALA_TAIPEI: 「新生幼仔大約長19公厘，體重約0.5公克」
      // 「無尾熊幼仔在育兒袋中的生活，最初13週都保持這種外表，這段時期仍然緊含著乳頭。」
      // (Same page also says 「是無尾熊媽媽體重的千分之十七」; left out: it does not fit 0.5 g.)
      focus: 'joey',
      source: KOALA_TAIPEI,
      text: {
        zh: '無尾熊寶寶剛出生時，身長大約只有 19 公厘，體重大約 0.5 公克。在育兒袋裡的頭 13 週，牠一直緊緊含著媽媽的乳頭。',
        en: "A newborn koala is only about 19 millimetres long and weighs about 0.5 grams. For its first 13 weeks in the pouch, it stays attached to its mother's nipple.",
      },
    },
    quiz: {
      question: { zh: '無尾熊是熊嗎？', en: 'Is a koala a bear?' },
      answers: [
        { zh: '不是，牠是有袋動物', en: 'No, it is a marsupial' },
        { zh: '是，牠是熊', en: 'Yes, it is a bear' },
      ],
      correct: 0,
    },
  },
]
