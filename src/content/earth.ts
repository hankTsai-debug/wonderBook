import type { Topic } from './types.ts'

const VOLCANO_ANATOMY = 'https://www.nps.gov/subjects/volcanoes/anatomy-of-a-volcano.htm'
const IGNEOUS = 'https://www.nps.gov/subjects/geology/igneous.htm'
const TATUN_PTS = 'https://news.pts.org.tw/article/433079'
const EARTH_FACTS = 'https://science.nasa.gov/earth/facts/'
const CWA_ELASTIC_REBOUND = 'https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/10'
const CWA_QUAKE_SAFETY = 'https://scweb.cwa.gov.tw/zh-tw/page/intro/11'
const SEDIMENTARY = 'https://www.nps.gov/subjects/geology/sedimentary.htm'
const ROCK_CYCLE = 'https://education.nationalgeographic.org/resource/rock-cycle/'
const YUSHAN_TERRAIN = 'https://www.ysnp.gov.tw/StaticPage/Terrain'
const YUSHAN_TERRAIN_KIDS = 'https://www.ysnp.gov.tw/Child/StaticPage/TerrainKid'
const YUSHAN_CLIMATE = 'https://www.ysnp.gov.tw/StaticPage/Climate'
const HOW_MANY_OCEANS = 'https://oceanservice.noaa.gov/facts/howmanyoceans.html'
const CONTINENT = 'https://education.nationalgeographic.org/resource/Continent/'
const CWA_EARTH_LAYERS = 'https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/2'
const WATERSHED = 'https://oceanservice.noaa.gov/facts/watershed.html'
const GRAND_CANYON = 'https://www.nps.gov/grca/learn/nature/grca-geology.htm'
const ESTUARY = 'https://oceanservice.noaa.gov/facts/estuary.html'

export const TOPICS: Topic[] = [
  {
    id: 'volcano',
    category: 'earth',
    title: { zh: '火山', en: 'Volcanoes' },
    scene: 'volcano',
    facts: [
      {
        focus: 'magma',
        source: VOLCANO_ANATOMY,
        text: {
          little: { zh: '地底下有熔化的岩石，叫岩漿。', en: 'Under the ground there is melted rock called magma.' },
          middle: { zh: '地底下熔化的岩石叫岩漿。岩漿會沿著通道往上，到達噴發口。', en: 'Melted rock under the ground is called magma. Magma can move up a passage to an opening called a vent.' },
          big: {
            zh: '岩漿是地表下熔化的岩石。火山裡有一條像管子的通道。它把岩漿從地下的岩漿庫，送到地面的噴發口。',
            en: 'Magma is melted rock below the surface of the Earth. A volcano has a passage shaped like a pipe, called a conduit. It carries magma from a chamber underground up to the vent.',
          },
        },
      },
      {
        focus: 'lava',
        source: IGNEOUS,
        text: {
          little: { zh: '岩漿跑到地面上，就叫熔岩。', en: 'When magma comes out, we call it lava.' },
          middle: { zh: '岩漿噴出地面以後，名字就改叫熔岩。熔岩冷卻後會變硬，變成岩石。', en: 'When magma comes out onto the surface, it is called lava. Lava cools and hardens into rock.' },
          big: {
            zh: '熔化的岩石在地底下叫岩漿，噴出地面後就叫熔岩。熔岩在地面上冷卻得很快。所以它變成的岩石，晶體通常很小。',
            en: 'Melted rock is called magma underground and lava once it reaches the surface. Lava cools fast at the surface. So the rock it makes usually has tiny crystals.',
          },
        },
      },
      {
        focus: 'taiwan',
        source: TATUN_PTS,
        text: {
          little: { zh: '臺灣也有火山，像陽明山的大屯火山。', en: 'Taiwan has volcanoes too, like Tatun Volcano at Yangmingshan.' },
          middle: { zh: '陽明山的大油坑會冒出火山氣體。科學家發現，大屯火山底下有岩漿庫。', en: 'At Dayoukeng in Yangmingshan, volcanic gas puffs out of the ground. Scientists found a magma chamber under Tatun Volcano.' },
          big: {
            zh: '科學家發現，大屯火山底下有岩漿庫。他們一直用儀器仔細觀測這座火山。火山噴發前會有跡象，可以提早幾個星期到幾個月知道。',
            en: 'Scientists found a magma chamber under Tatun Volcano. They watch the volcano closely with instruments. Before an eruption there are signs, so people would know weeks or months ahead.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '岩漿跑到地面上以後，叫做什麼？', en: 'What do we call magma once it comes out onto the ground?' },
      answers: [
        { zh: '熔岩', en: 'Lava' },
        { zh: '沙子', en: 'Sand' },
      ],
      correct: 0,
    },
  },
  {
    id: 'earthquake',
    category: 'earth',
    title: { zh: '地震', en: 'Earthquakes' },
    scene: 'earthquake',
    facts: [
      {
        focus: 'plates',
        source: EARTH_FACTS,
        text: {
          little: { zh: '地球表面分成很多大板塊。', en: 'The outside of the Earth is split into huge plates.' },
          middle: { zh: '地球的外殼分成很多巨大的板塊。板塊一直在慢慢移動。', en: 'The outer shell of the Earth is split into huge plates. The plates are always moving, very slowly.' },
          big: {
            zh: '地殼和地函最上層，分成很多巨大的板塊。板塊一直在移動。有的板塊移動的速度，差不多和指甲長長的速度一樣。',
            en: 'The crust and the top of the mantle are split into huge plates. The plates are always moving. Some move about as fast as your fingernails grow.',
          },
        },
      },
      {
        focus: 'slip',
        source: CWA_ELASTIC_REBOUND,
        text: {
          little: { zh: '地底的岩層突然錯開，地面就搖起來。', en: 'When rock underground suddenly slips, the ground shakes.' },
          middle: { zh: '地殼被擠壓時，岩層會慢慢變形。壓到受不了時，岩層突然錯開，地面就會搖晃。', en: 'When the crust is squeezed, the rock slowly bends. When it cannot bend any more, it suddenly slips, and the ground shakes.' },
          big: {
            zh: '地殼被擠壓或拉扯時，岩層會慢慢變形，把能量存起來。力量超過岩層能承受的極限，岩層就突然破裂、錯開。存起來的能量一下子放出來，就是我們感覺到的地震。',
            en: 'When the crust is squeezed or pulled, rock slowly bends and stores energy. When the push gets too strong, the rock suddenly breaks and slips. The stored energy rushes out, and we feel it as an earthquake.',
          },
        },
      },
      {
        focus: 'safety',
        source: CWA_QUAKE_SAFETY,
        text: {
          little: { zh: '地震時：趴下、掩護、穩住。', en: 'In an earthquake: Drop, Cover, Hold on.' },
          middle: { zh: '地震時要保持冷靜：趴下、掩護、穩住。躲到堅固的桌子下，保護好頭。', en: 'Stay calm in an earthquake: Drop, Cover, Hold on. Get under a strong table and protect your head.' },
          big: {
            zh: '地震時保持冷靜，記住「趴下、掩護、穩住」。拿個墊子護住頭，躲到堅固的桌子下。不要靠近窗戶，也不要急著往外跑。',
            en: 'Stay calm and remember: Drop, Cover, Hold on. Grab a cushion to protect your head and get under a strong table. Stay away from windows, and do not rush outside.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '在屋子裡遇到地震，應該怎麼做？', en: 'What should you do in an earthquake when you are indoors?' },
      answers: [
        { zh: '趴下、掩護、穩住', en: 'Drop, Cover, Hold on' },
        { zh: '馬上跑到外面', en: 'Run outside right away' },
      ],
      correct: 0,
    },
  },
  {
    id: 'rocks',
    category: 'earth',
    title: { zh: '岩石', en: 'Rocks' },
    scene: 'rocks',
    facts: [
      {
        focus: 'igneous',
        source: IGNEOUS,
        text: {
          little: { zh: '熔化的岩石冷卻變硬，就變成岩石。', en: 'When melted rock cools and hardens, it becomes rock.' },
          middle: { zh: '有一種岩石叫火成岩。它是熔化的岩石冷卻、變硬形成的。', en: 'One kind of rock is called igneous rock. It forms when melted rock cools and hardens.' },
          big: {
            zh: '火成岩是熔化的岩石冷卻變硬形成的。在地底下慢慢冷卻的，晶體比較大，像花崗岩。噴出地面很快冷卻的，晶體比較小，像玄武岩。',
            en: 'Igneous rock forms when melted rock cools and turns solid. If it cools slowly underground, it gets big crystals, like granite. If it cools fast at the surface, its crystals are small, like basalt.',
          },
        },
      },
      {
        focus: 'sedimentary',
        source: SEDIMENTARY,
        text: {
          little: { zh: '沙子和泥巴一層層壓緊，會變成岩石。', en: 'Layers of sand and mud can be pressed into rock.' },
          middle: { zh: '沙子、泥巴和小石頭一層層堆起來。埋得很深以後被壓緊黏住，就變成沉積岩。', en: 'Sand, mud and pebbles pile up in layers. Buried deep, they get pressed and stuck together into sedimentary rock.' },
          big: {
            zh: '沉積岩是由碎石、沙子、泥巴，甚至貝殼堆積而成的。這些東西埋得很深時，會被壓緊，再被礦物黏在一起。所以沉積岩常常看得到一層一層的紋路。',
            en: 'Sedimentary rock is made from bits of rock, sand, mud and even shells. When these are buried deep, they get pressed together and glued by minerals. That is why sedimentary rock often shows layers.',
          },
        },
      },
      {
        focus: 'cycle',
        source: ROCK_CYCLE,
        text: {
          little: { zh: '岩石可以變成另一種岩石。', en: 'A rock can change into a different kind of rock.' },
          middle: { zh: '岩石主要有三種：火成岩、沉積岩和變質岩。任何一種岩石，都可能變成另一種。', en: 'There are three main kinds of rock: igneous, sedimentary and metamorphic. Any kind can turn into another kind.' },
          big: {
            zh: '很大的熱和壓力，可以把岩石變成變質岩。岩石被磨碎，可以變成沉積岩；熔化後再冷卻，又變成火成岩。這一連串的變化叫做岩石循環。',
            en: 'Great heat and pressure can turn a rock into metamorphic rock. Rock broken into bits can become sedimentary rock, and melted rock cools into igneous rock. This chain of changes is called the rock cycle.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '沙子和泥巴被壓緊，會變成哪一種岩石？', en: 'Sand and mud pressed together make which kind of rock?' },
      answers: [
        { zh: '火成岩', en: 'Igneous rock' },
        { zh: '沉積岩', en: 'Sedimentary rock' },
      ],
      correct: 1,
    },
  },
  {
    id: 'mountains',
    category: 'earth',
    title: { zh: '高山', en: 'Mountains' },
    scene: 'mountains',
    facts: [
      {
        focus: 'push',
        source: YUSHAN_TERRAIN,
        text: {
          little: { zh: '板塊互相擠壓，把高山推了起來。', en: 'Plates push together and lift up mountains.' },
          middle: { zh: '兩個板塊互相擠撞時，地面會被推高。臺灣的玉山就是這樣隆起的。', en: 'When two plates push into each other, the land is pushed up. That is how Yushan in Taiwan rose.' },
          big: {
            zh: '歐亞板塊和菲律賓海板塊一直互相擠撞。這股推擠的力量，讓玉山一帶的山塊高高隆起。玉山的主要山脊像一個十字，交點就是玉山主峰。',
            en: 'The Eurasian Plate and the Philippine Sea Plate keep pushing into each other. This push lifted up the Yushan mountains. The main ridges of Yushan form a cross, with the Main Peak in the middle.',
          },
        },
      },
      {
        focus: 'yushan',
        source: YUSHAN_TERRAIN_KIDS,
        text: {
          little: { zh: '玉山是臺灣最高的山。', en: 'Yushan is the highest mountain in Taiwan.' },
          middle: { zh: '玉山主峰是臺灣第一高峰。它有 3,952 公尺高。', en: 'Yushan Main Peak is the highest peak in Taiwan. It is 3,952 meters tall.' },
          big: {
            zh: '玉山主峰海拔 3,952 公尺，是臺灣第一高峰。玉山國家公園在臺灣中央，是臺灣陸地面積最大的國家公園。',
            en: 'Yushan Main Peak is 3,952 meters above sea level, the highest in Taiwan. Yushan National Park sits in the middle of Taiwan. It is the biggest national park on land in Taiwan.',
          },
        },
      },
      {
        focus: 'cold',
        source: YUSHAN_CLIMATE,
        text: {
          little: { zh: '山越高，天氣就越冷。', en: 'The higher you climb, the colder it gets.' },
          middle: { zh: '山上越高的地方，氣溫越低。玉山高處的冬天還會下雪。', en: 'The higher up a mountain you go, the colder it gets. High on Yushan, it can snow in winter.' },
          big: {
            zh: '在玉山，海拔 2,500 公尺以上，一年平均氣溫約攝氏 11 度。到了 3,500 公尺以上，只剩約攝氏 6 度。那裡從 12 月到隔年 4 月，有時會下雪。',
            en: 'On Yushan, above 2,500 meters, the yearly average temperature is about 11 °C. Above 3,500 meters, it is only about 6 °C. Up there it sometimes snows from December to April.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '臺灣最高的山是哪一座？', en: 'Which is the highest mountain in Taiwan?' },
      answers: [
        { zh: '雪山', en: 'Xueshan' },
        { zh: '玉山', en: 'Yushan' },
      ],
      correct: 1,
    },
  },
  {
    id: 'oceans-continents',
    category: 'earth',
    title: { zh: '七大洲和五大洋', en: 'Continents and oceans' },
    scene: 'oceans-continents',
    facts: [
      {
        focus: 'ocean',
        source: HOW_MANY_OCEANS,
        text: {
          little: { zh: '地球大部分都被海洋蓋住。', en: 'Most of the Earth is covered by ocean.' },
          middle: { zh: '海洋蓋住了地球表面大約七成。陸地比海洋少很多。', en: 'The ocean covers about 71 percent of the surface of the Earth. There is much less land than sea.' },
          big: {
            zh: '海洋蓋住了地球表面大約 71%。如果把地球表面分成 10 份，海洋就占了大約 7 份。陸地只占剩下的大約 3 份。',
            en: 'The ocean covers about 71 percent of the surface of the Earth. If you split the surface into 10 parts, the ocean fills about 7. Land fills only about 3.',
          },
        },
      },
      {
        focus: 'five-oceans',
        source: HOW_MANY_OCEANS,
        text: {
          little: { zh: '全世界的海洋，其實都連在一起。', en: 'All the oceans of the world are joined together.' },
          middle: { zh: '地球上只有一個連在一起的大海洋。人們把它分成五個區域，各有名字。', en: 'Earth has one big ocean that is all connected. People split it into five parts with names.' },
          big: {
            zh: '全球的海洋是連在一起的，但人們把它分成五大洋。它們是太平洋、大西洋、印度洋、北極海和南冰洋。南冰洋在南極洲周圍，是最新被命名的大洋。',
            en: 'The global ocean is connected, but people divide it into five oceans. They are the Pacific, Atlantic, Indian, Arctic and Southern Oceans. The Southern Ocean, around Antarctica, is the newest one to get a name.',
          },
        },
      },
      {
        focus: 'continents',
        source: CONTINENT,
        text: {
          little: { zh: '地球的陸地分成七大洲。', en: 'The land on Earth is divided into seven continents.' },
          middle: { zh: '地球的陸地分成七大洲。最大的是亞洲，最小的是大洋洲（澳洲）。', en: 'The land on Earth is divided into seven continents. The largest is Asia, and the smallest is Australia.' },
          big: {
            zh: '大洲是地球上最主要的幾大塊陸地。七大洲從大到小是：亞洲、非洲、北美洲、南美洲、南極洲、歐洲和大洋洲（澳洲）。',
            en: 'A continent is one of the main areas of land on Earth. From largest to smallest, the seven continents are Asia, Africa, North America, South America, Antarctica, Europe and Australia.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '地球表面大部分是什麼？', en: 'What covers most of the surface of the Earth?' },
      answers: [
        { zh: '海洋', en: 'Ocean' },
        { zh: '陸地', en: 'Land' },
      ],
      correct: 0,
    },
  },
  {
    id: 'inside-earth',
    category: 'earth',
    title: { zh: '地球的內部', en: 'Inside the Earth' },
    scene: 'inside-earth',
    facts: [
      {
        focus: 'crust',
        source: CWA_EARTH_LAYERS,
        text: {
          little: { zh: '我們住在地球最外面的地殼上。', en: 'We live on the crust, the thin outside of Earth.' },
          middle: { zh: '地球裡面主要分三層：地殼、地函和地核。最外層的地殼最薄。', en: 'Inside, the Earth has three main layers: crust, mantle and core. The crust on the outside is the thinnest.' },
          big: {
            zh: '地殼平均大約 17 公里厚。可是從地面到地球中心，大約有 6,371 公里。和整個地球比起來，地殼就像一層薄薄的皮。',
            en: 'The crust is about 17 kilometers thick on average. But it is about 6,371 kilometers from the surface to the center of the Earth. Compared with the whole Earth, the crust is like a thin skin.',
          },
        },
      },
      {
        focus: 'mantle',
        source: EARTH_FACTS,
        text: {
          little: { zh: '地殼下面是很厚很熱的地函。', en: 'Under the crust is the thick, hot mantle.' },
          middle: { zh: '地函是地球最厚的一層，大約 2,900 公里厚。它又熱又黏，像焦糖一樣。', en: 'The mantle is the thickest layer of the Earth, about 2,900 kilometers thick. It is hot and gooey, a bit like caramel.' },
          big: {
            zh: '地函在地殼和地核中間，是最厚的一層，大約 2,900 公里厚。它是又熱又黏稠的岩石，稠度有點像焦糖。地殼和地函最上層合起來，分成一塊塊會移動的板塊。',
            en: 'The mantle lies between the crust and the core and is the thickest layer, about 2,900 kilometers. It is hot, thick rock that feels a bit like caramel. The crust and the top of the mantle make up the moving plates.',
          },
        },
      },
      {
        focus: 'core',
        source: EARTH_FACTS,
        text: {
          little: { zh: '地球的中心是很燙的地核。', en: 'The very hot core is at the center of Earth.' },
          middle: { zh: '地核是由鐵和鎳組成的。內核大約有攝氏 5,400 度那麼熱。', en: 'The core is made of iron and nickel. The inner core can be as hot as 5,400 °C.' },
          big: {
            zh: '地核分成兩層，都是鐵和鎳。外核是液體，內核是一顆固體的球。內核的溫度，可以高到大約攝氏 5,400 度。',
            en: 'The core has two parts, both made of iron and nickel. The outer core is liquid, and the inner core is a solid ball. The inner core can reach about 5,400 °C.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '我們住在地球的哪一層上？', en: 'Which layer of the Earth do we live on?' },
      answers: [
        { zh: '地殼', en: 'The crust' },
        { zh: '地函', en: 'The mantle' },
      ],
      correct: 0,
    },
  },
  {
    id: 'rivers',
    category: 'earth',
    title: { zh: '河流', en: 'Rivers' },
    scene: 'rivers',
    facts: [
      {
        focus: 'downhill',
        source: WATERSHED,
        text: {
          little: { zh: '河水從高的地方，往低的地方流。', en: 'River water flows from high ground down to low ground.' },
          middle: { zh: '很多小溪從高的地方往下流。它們匯合在一起，變成河流。', en: 'Many small streams flow down from higher ground. They join together to make rivers.' },
          big: {
            zh: '雨水和融化的雪，會從高處流進小溪，再匯進河流。把水送進同一條河的整片土地，叫做集水區。有的集水區很小，有的大到好幾千平方公里。',
            en: 'Rain and melted snow run from higher ground into creeks and streams, then into rivers. The land that sends its water into a river is called a watershed. Some watersheds are small, and some cover thousands of square kilometers.',
          },
        },
      },
      {
        focus: 'valley',
        source: GRAND_CANYON,
        text: {
          little: { zh: '河水會慢慢在地上切出山谷。', en: 'Over a long time, rivers carve valleys.' },
          middle: { zh: '流水會慢慢把岩石磨掉。很久很久以後，就切出深深的山谷。', en: 'Flowing water slowly wears rock away. After a very long time, it carves a deep valley.' },
          big: {
            zh: '河水帶著沙子和石頭流動時，很會磨蝕岩石。美國的大峽谷，就是科羅拉多河切出來的。這條河從大約 500 萬到 600 萬年前，開始往下切。',
            en: 'Water carrying sand and rocks is very good at wearing rock away. The Colorado River carved the Grand Canyon in the United States. It began cutting down about 5 to 6 million years ago.',
          },
        },
      },
      {
        focus: 'sea',
        source: ESTUARY,
        text: {
          little: { zh: '很多河流最後會流進大海。', en: 'Many rivers end up flowing into the sea.' },
          middle: { zh: '河流流到海邊時，會和海水混在一起。這種地方叫河口。', en: 'Where a river meets the sea, river water mixes with sea water. This place is called an estuary.' },
          big: {
            zh: '河流和大海相遇的地方叫河口。河裡的淡水和鹹鹹的海水，在這裡混在一起。很多魚、鳥和其他動物，在河口找食物、養育寶寶。',
            en: 'The place where a river meets the sea is called an estuary. There, fresh river water mixes with salty sea water. Many fish, birds and other animals find food and raise their young there.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '河水會往哪裡流？', en: 'Which way does river water flow?' },
      answers: [
        { zh: '從高處流到低處', en: 'From high ground to low ground' },
        { zh: '從低處流到高處', en: 'From low ground to high ground' },
      ],
      correct: 0,
    },
  },
]
