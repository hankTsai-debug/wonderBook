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
const NORTH_POLE = 'https://education.nationalgeographic.org/resource/north-pole/'
const ARCTIC = 'https://education.nationalgeographic.org/resource/arctic/'
const SOUTH_POLE = 'https://education.nationalgeographic.org/resource/south-pole/'
const ANTARCTICA = 'https://education.nationalgeographic.org/resource/antarctica/'
const POLAR_MYTHS = 'https://www.nationalgeographic.com/animals/article/arctic-antarctica-wildlife-myths-explained'
const NASA_SNOW_ICE = 'https://mynasadata.larc.nasa.gov/basic-page/snow-and-ice-extent'
const NASA_GLACIER_CLUES = 'https://www.earthdata.nasa.gov/topics/cryosphere/glaciers/glacier-power/where-have-glaciers-been'
const NMNS_XUESHAN_CIRQUE = 'https://epub.nmns.edu.tw/i401-1/'
const GREEN_SAHARA_MIT = 'https://news.mit.edu/2013/sahara-was-far-less-dusty-than-today-0405'
const GREEN_SAHARA_SCITABLE = 'https://www.nature.com/scitable/knowledge/library/green-sahara-african-humid-periods-paced-by-82884405/'
const GREEN_SAHARA_NASA_DUST = 'https://www.nasa.gov/missions/calipso/nasa-satellite-reveals-how-much-saharan-dust-feeds-amazons-plants'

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
    deeper: {
      focus: 'lava',
      source: VOLCANO_ANATOMY,
      text: {
        zh: '最常見的火山有三種：火山渣錐、複式火山和盾狀火山。火山渣錐是火山灰和小塊熔岩石堆成的小火山。它通常不到 330 公尺高，幾個月就堆好了。',
        en: 'The three most common kinds of volcano are cinder cones, composite volcanoes and shield volcanoes. A cinder cone is a small volcano of ash and small lumps of lava rock. It is usually under 330 metres tall and built in just a few months.',
      },
    },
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
    deeper: {
      focus: 'plates',
      source: 'https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/55',
      text: {
        zh: '臺灣在環太平洋地震帶上，地震很多。中央氣象署每年大約測到 4 萬次地震。其中人感覺得到的，大約只有 1,000 次。',
        en: 'Taiwan sits on the Pacific Ring of Fire, a belt of frequent earthquakes. The Central Weather Administration records about 40,000 earthquakes a year. Only about 1,000 of them are strong enough for people to feel.',
      },
    },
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
    deeper: {
      focus: 'sedimentary',
      source: SEDIMENTARY,
      text: {
        zh: '有些沉積岩是生物變成的。植物一層層堆起來、被壓緊，可以變成煤。海裡生物的遺骸堆起來，可以變成石灰岩。',
        en: 'Some sedimentary rock is made from living things. Piled-up plants, pressed together, can become coal. The remains of sea creatures can become limestone.',
      },
    },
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
          middle: { zh: '玉山主峰是臺灣第一高峰。它有 3,952 公尺高。', en: 'Yushan Main Peak is the highest peak in Taiwan. It is 3,952 metres tall.' },
          big: {
            zh: '玉山主峰海拔 3,952 公尺，是臺灣第一高峰。玉山國家公園在臺灣中央，是臺灣陸地面積最大的國家公園。',
            en: 'Yushan Main Peak is 3,952 metres above sea level, the highest in Taiwan. Yushan National Park sits in the middle of Taiwan. It is the biggest national park on land in Taiwan.',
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
            en: 'On Yushan, above 2,500 metres, the yearly average temperature is about 11 °C. Above 3,500 metres, it is only about 6 °C. Up there it sometimes snows from December to April.',
          },
        },
      },
    ],
    deeper: {
      focus: 'yushan',
      source: YUSHAN_TERRAIN,
      text: {
        zh: '玉山國家公園裡，有 30 座 3,000 公尺以上的「百岳」。「百岳」是臺灣一百座有名的高山。日本統治臺灣時，玉山比日本的富士山還高，因此很出名。',
        en: 'Yushan National Park has 30 peaks over 3,000 metres on Taiwan’s list of 100 famous peaks. When Japan ruled Taiwan, Yushan became famous for being taller than Mount Fuji.',
      },
    },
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
    deeper: {
      focus: 'continents',
      source: CONTINENT,
      text: {
        zh: '大約 2 億 4,000 萬年前，地球上幾乎所有的陸地都連成一塊超級大陸。大約 2 億年前，它開始裂開，慢慢漂成今天的各大洲。北美洲和歐洲現在每年還在分開大約 2.5 公分。',
        en: 'About 240 million years ago, almost all the land on Earth was joined in one huge supercontinent. About 200 million years ago, it began to break apart into today’s continents. North America and Europe still move about 2.5 centimetres further apart every year.',
      },
    },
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
            en: 'The crust is about 17 kilometres thick on average. But it is about 6,371 kilometres from the surface to the centre of the Earth. Compared with the whole Earth, the crust is like a thin skin.',
          },
        },
      },
      {
        focus: 'mantle',
        source: EARTH_FACTS,
        text: {
          little: { zh: '地殼下面是很厚很熱的地函。', en: 'Under the crust is the thick, hot mantle.' },
          middle: { zh: '地函是地球最厚的一層，大約 2,900 公里厚。它又熱又黏，像焦糖一樣。', en: 'The mantle is the thickest layer of the Earth, about 2,900 kilometres thick. It is hot and gooey, a bit like caramel.' },
          big: {
            zh: '地函在地殼和地核中間，是最厚的一層，大約 2,900 公里厚。它是又熱又黏稠的岩石，稠度有點像焦糖。地殼和地函最上層合起來，分成一塊塊會移動的板塊。',
            en: 'The mantle lies between the crust and the core and is the thickest layer, about 2,900 kilometres. It is hot, thick rock that feels a bit like caramel. The crust and the top of the mantle make up the moving plates.',
          },
        },
      },
      {
        focus: 'core',
        source: EARTH_FACTS,
        text: {
          little: { zh: '地球的中心是很燙的地核。', en: 'The very hot core is at the centre of Earth.' },
          middle: { zh: '地核是由鐵和鎳組成的。內核大約有攝氏 5,400 度那麼熱。', en: 'The core is made of iron and nickel. The inner core can be as hot as 5,400 °C.' },
          big: {
            zh: '地核分成兩層，都是鐵和鎳。外核是液體，內核是一顆固體的球。內核的溫度，可以高到大約攝氏 5,400 度。',
            en: 'The core has two parts, both made of iron and nickel. The outer core is liquid, and the inner core is a solid ball. The inner core can reach about 5,400 °C.',
          },
        },
      },
    ],
    deeper: {
      focus: 'core',
      source: 'https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/25',
      text: {
        zh: '地震波穿過地球時，碰到地核會轉彎。所以離地震很遠的地方，有一圈收不到直接傳來的地震波，叫做「陰影帶」。科學家靠它證明，地球裡面分成不同的層。',
        en: 'When earthquake waves pass through Earth, they bend at the core. So a ring of places far from the earthquake gets no direct waves, called the shadow zone. This proved that Earth’s inside has different layers.',
      },
    },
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
            en: 'Rain and melted snow run from higher ground into creeks and streams, then into rivers. The land that sends its water into a river is called a watershed. Some watersheds are small, and some cover thousands of square kilometres.',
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
    deeper: {
      focus: 'valley',
      source: GRAND_CANYON,
      text: {
        zh: '河流大多是在淹大水的時候往下切。大水推著大石頭，在河床上一路彈跳。這些石頭像鑿子一樣，把河床一小塊一小塊敲下來。',
        en: 'A river cuts down mostly during floods. Floodwater pushes big rocks and boulders along the riverbed. They act like chisels, chipping off pieces of the riverbed as they bounce.',
      },
    },
    quiz: {
      question: { zh: '河水會往哪裡流？', en: 'Which way does river water flow?' },
      answers: [
        { zh: '從高處流到低處', en: 'From high ground to low ground' },
        { zh: '從低處流到高處', en: 'From low ground to high ground' },
      ],
      correct: 0,
    },
  },
  {
    id: 'north-pole',
    category: 'earth',
    title: { zh: '北極', en: 'The North Pole' },
    scene: 'north-pole',
    facts: [
      {
        focus: 'sea-ice',
        source: NORTH_POLE,
        text: {
          little: { zh: '地球的北極在海上，腳下是冰，不是陸地。', en: 'The North Pole is on sea ice, not land.' },
          middle: { zh: '地球的北極在北極海的正中間。那裡的海面幾乎一直結著冰，冰下面沒有陸地。', en: 'The North Pole is in the middle of the Arctic Ocean. The sea there is almost always frozen, with no land underneath.' },
          big: {
            zh: '北極點在北極海中間，海面上浮著兩、三公尺厚的冰。冰下面的海，深度超過 4,000 公尺。因為冰一直在漂，那裡沒有陸地可以蓋房子。',
            en: 'The North Pole sits in the middle of the Arctic Ocean, on ice about 2 to 3 metres thick. The ocean under the ice is more than 4,000 metres deep. The ice keeps drifting, and there is no land to build on.',
          },
        },
      },
      {
        focus: 'animals',
        source: ARCTIC,
        text: {
          little: { zh: '北極附近住著北極熊和北極狐。', en: 'Polar bears and Arctic foxes live in the Arctic.' },
          middle: { zh: '北極熊和北極狐住在北極地區。牠們冬天都是白色的，躲在雪地裡很難被發現。', en: 'Polar bears and Arctic foxes live in the Arctic. In winter both are white, so they are hard to spot in the snow.' },
          big: {
            zh: '北極熊、北極狐和雪鴞都住在北極地區，而且都是白色的。白色讓牠們在冰雪裡不容易被發現。北極狐到了夏天，會換成棕色或灰色的毛。',
            en: 'Polar bears, Arctic foxes and snowy owls live in the Arctic, and all of them are white. The white colour helps them hide in snow and ice. In summer, Arctic foxes grow brown or grey fur.',
          },
        },
      },
      {
        focus: 'sun',
        source: NORTH_POLE,
        text: {
          little: { zh: '北極的夏天，太陽整天都不下山。', en: 'In summer at the North Pole, the Sun never sets.' },
          middle: { zh: '北極的夏天，太陽一連好幾個月都不下山。到了冬天，好幾個月都看不到太陽。', en: 'At the North Pole, the Sun stays up for months in summer. In winter, it stays dark for months.' },
          big: {
            zh: '北極點一年只看得到一次日出和一次日落。日出在三月，日落在九月。所以夏天整天都有陽光，冬天整天都是黑夜。',
            en: 'The North Pole gets only one sunrise and one sunset each year. The Sun rises in March and sets in September. So summer has sunlight all day, and winter is dark all day.',
          },
        },
      },
    ],
    deeper: {
      focus: 'sea-ice',
      source: NORTH_POLE,
      text: {
        zh: '北極比南極暖和很多。因為北極在海平面高度，又在海洋中間，海水比冰凍的南極大陸暖。不過就算是夏天，北極也只有大約 0 °C。',
        en: 'The North Pole is much warmer than the South Pole. It sits at sea level, in the middle of an ocean that is warmer than icy Antarctica. Even in summer, though, it is only about 0 °C.',
      },
    },
    quiz: {
      question: { zh: '北極的「地面」是什麼？', en: 'What is the ground at the North Pole?' },
      answers: [
        { zh: '海上的冰', en: 'Ice on the sea' },
        { zh: '一大片陸地', en: 'A big piece of land' },
      ],
      correct: 0,
    },
  },
  {
    id: 'south-pole',
    category: 'earth',
    title: { zh: '南極', en: 'The South Pole' },
    scene: 'south-pole',
    facts: [
      {
        focus: 'ice-cap',
        source: SOUTH_POLE,
        text: {
          little: { zh: '地球的南極在陸地上，蓋著厚厚的冰。', en: 'The South Pole is on land, under thick ice.' },
          middle: { zh: '南極點在南極洲上，南極洲是七大洲之一。陸地上蓋著很厚很厚的冰。', en: 'The South Pole is on Antarctica, one of the seven continents. Its land lies under very thick ice.' },
          big: {
            zh: '南極點在南極洲上，那裡的陸地只比海面高大約 100 公尺。可是陸地上面的冰，大約有 2,700 公尺厚。這層冰每年會慢慢移動大約 10 公尺。',
            en: 'The South Pole is on Antarctica, where the land is only about 100 metres above the sea. But the ice on top of it is about 2,700 metres thick. This ice drifts about 10 metres every year.',
          },
        },
      },
      {
        focus: 'cold',
        source: ANTARCTICA,
        text: {
          little: { zh: '南極洲是地球上最冷的地方。', en: 'Antarctica is the coldest place on Earth.' },
          middle: { zh: '南極洲是最冷的大洲。地球上最低的氣溫，就是在南極洲量到的。', en: 'Antarctica is the coldest continent. The lowest temperature ever measured on Earth was in Antarctica.' },
          big: {
            zh: '1983 年，南極洲的一個研究站量到攝氏零下 89.2 度。這是地球上量到過最低的氣溫。沒有人把家安在南極洲，只有科學家來研究站工作。',
            en: 'In 1983, a research station in Antarctica measured minus 89.2 °C. That is the lowest temperature ever recorded on Earth. No people make their home in Antarctica, but scientists come to work at research stations.',
          },
        },
      },
      {
        focus: 'bear-penguin',
        source: POLAR_MYTHS,
        text: {
          little: { zh: '企鵝住在南邊，北極熊住在北邊。', en: 'Penguins live in the south, polar bears in the north.' },
          middle: { zh: '企鵝住在南極洲的海邊，北極熊住在北極。所以在野外，牠們不會碰面。', en: 'Penguins live on the coasts of Antarctica, and polar bears live in the Arctic. So in the wild, they never meet.' },
          big: {
            zh: '北極沒有企鵝，南極點也沒有企鵝。企鵝住在南極洲的海岸邊，在海裡吃小小的磷蝦。北極熊住在北極，在冰上抓海豹。',
            en: 'There are no penguins in the Arctic, and none at the South Pole either. Penguins live along the coasts of Antarctica and eat tiny krill from the sea. Polar bears live in the Arctic and catch seals from the ice.',
          },
        },
      },
    ],
    deeper: {
      focus: 'ice-cap',
      source: ANTARCTICA,
      text: {
        zh: '南極洲內陸每年只下大約 50 到 100 毫米的水，而且全都是雪。所以南極洲雖然到處是冰，卻是世界上最乾的沙漠之一。',
        en: 'Inland Antarctica gets only about 50 to 100 millimetres of water a year, all as snow. So although it is covered in ice, it is one of the driest deserts in the world.',
      },
    },
    quiz: {
      question: { zh: '南極點的冰下面是什麼？', en: 'What is under the ice at the South Pole?' },
      answers: [
        { zh: '陸地', en: 'Land' },
        { zh: '海水', en: 'Sea water' },
      ],
      correct: 0,
    },
  },
  {
    id: 'glaciers',
    category: 'earth',
    title: { zh: '冰河', en: 'Glaciers' },
    scene: 'glaciers',
    facts: [
      {
        focus: 'snow',
        source: NASA_SNOW_ICE,
        text: {
          little: { zh: '雪一年一年堆起來，會變成冰河。', en: 'Snow piling up year after year makes a glacier.' },
          middle: { zh: '高山上的雪一年一年堆起來。雪被壓緊、變硬，就變成冰河的冰。', en: 'Snow piles up year after year on high mountains. It gets pressed down and hardens into glacier ice.' },
          big: {
            zh: '冰河是陸地上的冰，在高山上和靠近南北極的地方都有。雪一年一年堆積，被壓緊後變硬，就成了冰河的冰。NASA 說，隨著地球變暖，現在很多冰河正在變小。',
            en: 'A glacier is ice on land, found on high mountains and near the North and South Poles. Snow piles up year after year, gets pressed down and hardens into glacier ice. NASA says many glaciers are getting smaller as Earth warms.',
          },
        },
      },
      {
        focus: 'flow',
        source: NASA_GLACIER_CLUES,
        text: {
          little: { zh: '冰河會慢慢移動，把山谷挖深。', en: 'A glacier creeps slowly and carves out valleys.' },
          middle: { zh: '冰河像一台很慢的推土機，在地上慢慢爬行。它會把山谷挖成 U 字形。', en: 'A glacier is like a slow bulldozer creeping over the land. It carves valleys into a U shape.' },
          big: {
            zh: '冰河像推土機和鑿子，一邊慢慢爬行，一邊刮掉岩石和泥土。冰河挖出的山谷是 U 字形，河流切出的山谷是 V 字形。科學家看到 U 字形的山谷，就知道那裡以前有過冰河。',
            en: 'A glacier works like a bulldozer, creeping slowly and scraping away rock and dirt. Glaciers carve valleys shaped like a U, but rivers cut valleys shaped like a V. When scientists see a U-shaped valley, they know a glacier was once there.',
          },
        },
      },
      {
        focus: 'cirque',
        source: NMNS_XUESHAN_CIRQUE,
        text: {
          little: { zh: '很久以前，臺灣的雪山上也有冰河。', en: 'Long ago, there were glaciers on Xueshan in Taiwan.' },
          middle: { zh: '很久以前，雪山上有冰河。冰河在主峰旁邊，挖出一個大山谷，叫做圈谷。', en: 'Long ago, there were glaciers on Xueshan. Near the top, a glacier carved a big valley called a cirque.' },
          big: {
            zh: '大約兩萬年前，雪山的高處有冰河。冰河在主峰東北邊挖出雪山一號圈谷，它是臺灣最大、最完整的圈谷。圈谷的剖面像字母 U，底部平平的。',
            en: 'About 20,000 years ago, there were glaciers high on Xueshan. A glacier carved Cirque Number 1 on Xueshan, the biggest and most complete cirque in Taiwan. Cut across, it is shaped like a U, with a flat floor.',
          },
        },
      },
    ],
    deeper: {
      focus: 'flow',
      source: NASA_GLACIER_CLUES,
      text: {
        zh: '冰河可以把巨大的石頭搬離原來的地方，有的重達 60 噸。冰河融化以後，這些大石頭就被留下來。它們叫做「漂礫」，英文名字來自拉丁文的「流浪」。',
        en: 'A glacier can carry huge boulders, some weighing 60 tons, away from where they started. When the ice melts, the boulders are left behind. They are called erratics, from a Latin word meaning “to wander”.',
      },
    },
    quiz: {
      question: { zh: '冰河挖出的山谷，是什麼形狀？', en: 'What shape is a valley carved by a glacier?' },
      answers: [
        { zh: 'V 字形', en: 'A V shape' },
        { zh: 'U 字形', en: 'A U shape' },
      ],
      correct: 1,
    },
  },
  {
    id: 'green-sahara',
    category: 'earth',
    title: { zh: '撒哈拉沙漠以前是綠色的', en: 'The Sahara used to be green' },
    scene: 'green-sahara',
    facts: [
      {
        focus: 'green',
        source: GREEN_SAHARA_MIT,
        text: {
          little: { zh: '撒哈拉以前有很多湖和植物。', en: 'The Sahara once had lakes and plants.' },
          middle: {
            zh: '大約 1 萬 1000 年前到 5000 年前，撒哈拉是綠色的。那裡有很多湖，還有植物。',
            en: 'From about 11,000 to 5,000 years ago, the Sahara was green. It had plants and many lakes.',
          },
          big: {
            zh: '大約 1 萬 1000 年前到 5000 年前，撒哈拉長滿了植物，還有很多湖。那裡古老的洞穴壁畫，畫著泡在水塘裡的河馬。壁畫上還有成群的大象和長頸鹿。',
            en: 'From about 11,000 to 5,000 years ago, the Sahara was covered with plants and many lakes. Old cave paintings there show hippos in watering holes. They also show herds of elephants and giraffes.',
          },
        },
      },
      {
        focus: 'tilt',
        source: GREEN_SAHARA_SCITABLE,
        text: {
          little: { zh: '雨移走了，撒哈拉就變乾了。', en: 'The rains moved away, and the Sahara dried up.' },
          middle: {
            zh: '地球的自轉軸會像陀螺一樣，非常慢的晃動。這會讓夏天的雨，下到不同的地方。',
            en: 'Earth’s axis slowly wobbles, like a spinning top. This moves where the summer rains fall.',
          },
          big: {
            zh: '地球的自轉軸像陀螺一樣慢慢晃，大約 2 萬年晃一圈。1 萬年前，北非夏天的陽光比較強，雨能下到撒哈拉。後來陽光變弱，雨下不過來，土地就慢慢變乾了。',
            en: 'Earth’s axis wobbles like a spinning top, about once every 20,000 years. About 10,000 years ago, stronger summer sunshine pulled the summer rains north into the Sahara. Later the sunshine weakened, the rains stayed farther south, and the land slowly dried.',
          },
        },
      },
      {
        focus: 'dust',
        source: GREEN_SAHARA_NASA_DUST,
        text: {
          little: { zh: '撒哈拉的沙塵會飛過大海。', en: 'Sahara dust flies across the ocean.' },
          middle: {
            zh: '風把撒哈拉的沙塵，吹過大西洋。沙塵落在亞馬遜雨林，幫植物長大。',
            en: 'Wind carries Sahara dust across the Atlantic Ocean. The dust lands on the Amazon rainforest and helps plants grow.',
          },
          big: {
            zh: '撒哈拉有個地方以前是湖底，那裡的沙塵含有磷。風把沙塵吹過大西洋，落在亞馬遜雨林。磷是植物需要的養分，沙塵能補上被雨水沖走的磷。',
            en: 'Part of the Sahara is an old lake bed, and its dust holds phosphorus. Wind carries the dust across the Atlantic Ocean to the Amazon rainforest. Plants need phosphorus, and the dust brings about as much as rain washes away.',
          },
        },
      },
    ],
    deeper: {
      focus: 'dust',
      source: GREEN_SAHARA_MIT,
      text: {
        zh: '科學家從非洲外海的海底取出泥土。泥土裡有幾千年來從陸地吹來的沙塵，一層一層堆著。他們發現 6,000 年前，吹出來的沙塵只有現在的五分之一。',
        en: 'Scientists took mud from the sea floor off the coast of Africa. It holds dust blown from the land, layer by layer, over thousands of years. They found that 6,000 years ago, there was only a fifth as much dust as today.',
      },
    },
    quiz: {
      question: { zh: '撒哈拉很久以前是什麼樣子？', en: 'What was the Sahara like long ago?' },
      answers: [
        { zh: '有湖和植物', en: 'It had lakes and plants' },
        { zh: '一直都是沙漠', en: 'It was always a desert' },
      ],
      correct: 0,
    },
  },
]
