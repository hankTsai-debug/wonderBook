import type { Topic } from './types.ts'

// 植物 Plants (Hank, 2026-12-29): a new shelf from the top-10 list, with a 3D garden (Garden3D.tsx).

// 植物 Plants, part A (2026-12-29): a seed sprouting, leaves making food, how plants drink, and flowers and
// bees from the flower's side. Every claim was checked on its page on 2026-12-29. USGS and the USDA Forest
// Service pollinator pages refused automated reads that day, so Oregon State and the University of Utah stand in.

// Penn State Extension, "Growing Gardeners: Mighty Seed Activity": the seed absorbs water and expands, the
// seed coat cracks open, the root emerges first, anchors the seed and takes in more water, then the shoot
// emerges; the try-it: a damp paper towel in a bag taped to a sunny window, sprouts within a week.
const SEED_PSU = 'https://extension.psu.edu/growing-gardeners-mighty-seed-activity'
// University of Illinois Extension, The Great Plant Escape: the radicle grows downward to find moisture, the
// plumule grows upwards in search of light and air, then the seed leaves (cotyledons) emerge.
const SEED_ILLINOIS = 'https://web.extension.illinois.edu/gpe/case3/c3m2c.html'
// University of Minnesota, Horticulture open textbook 9.2 Seed physiology: seeds store lipids and protein in
// the cotyledons; the reserves are used for the embryo's cells to divide and enlarge.
const SEED_UMN = 'https://open.lib.umn.edu/horticulture/chapter/9-2-seed-physiology/'

// NASA Glenn glossary: green plants in sunlight take water and carbon dioxide and make simple sugars, also
// releasing oxygen.
const PHOTO_NASA = 'https://www.grc.nasa.gov/www/k-12/Aero2000/studweb/glossary/photosyn.html'
// Oregon State University Extension, "Plant growth and development" (Botany basics). Photosynthesis:
// chlorophyll makes leaves green, sits in the chloroplasts and traps light energy; 400,000 chloroplasts in one
// square millimetre, "about the size of a period"; sugars are used as energy for growth and new tissues,
// stored, built into oils and proteins, or sent to roots and developing fruits; CO2 enters through the
// stomata, which typically open in the morning, close at midday, reopen in late afternoon and shut in the
// evening. Water: taken up by the roots and moved upward through the xylem; transpiration moves minerals
// from the soil through the plant and cools it; when stomata open, water is lost (transpiration) and more is
// pulled up from the roots; stomata let water vapour leave; transpiration uses about 90% of the water that
// enters the roots; a large tree may move 100 gallons (about 380 litres) a day.
const PLANT_OSU = 'https://extension.oregonstate.edu/gardening/flowers-shrubs-trees/plant-growth-development'
// West Virginia University Extension, "How Plants Take Up Water": xylem has tiny channels that move water and
// nutrients up from the roots; white carnations or celery in water with food colouring, checked daily for how
// far the dye has travelled. (We leave out its cutting, heat and salt steps.)
const WATER_WVU = 'https://extension.wvu.edu/lawn-gardening-pests/lawn-gardening-pests-learning-activities/how-plants-take-up-water'

// University of Utah, Learn.Genetics, "Flower Traits": pollinators visit flowers for nectar and pollen as food
// and move pollen from flower to flower; bees like bright colours, especially blue and yellow, and can't see
// red; nectar guides point to the food; some patterns show only in ultraviolet, which bees see and we don't;
// flowers that rely on bees make plenty of pollen; large, sticky grains stick to fuzzy bumblebees and are left
// at a later flower.
const FLOWER_UTAH_TRAITS = 'https://learn.genetics.utah.edu/content/flowers/flowertraits'
// University of Utah, Learn.Genetics, "Why Flowering Plants Need Pollinators": the stigma is a sticky area that
// catches pollen; flowers produce the seeds that grow into new plants; pollination leads to fertilization and
// seed production; pollinators help about 80 percent of flowering plants reproduce.
const FLOWER_UTAH_SEEDS = 'https://learn.genetics.utah.edu/content/flowers/pollinators'
// West Virginia University Extension, "Be a Pollinator": squash blossoms are open only a couple of days and need
// several visits by pollinating insects; partly pollinated blossoms give deformed fruit.
const FLOWER_WVU_SQUASH = 'https://extension.wvu.edu/lawn-gardening-pests/lawn-gardening-pests-learning-activities/be-a-pollinator'

// 植物 Plants, part B (Hank's top-10 list, 2026-12-29): seeds travelling, the sensitive plant, autumn leaves
// and tree rings. Every claim was checked on its source page; the quotes are in the helper's notes.

// New York Botanical Garden (Mertz Library) on seed dispersal: light seeds with feathery bristles such as
// dandelion are carried long distances; winged seeds (kauri, maple) flutter to the ground; plants make many
// seeds so some land somewhere suitable; plants near streams float seeds downstream; size does not decide
// whether a seed floats: large coconuts and some small seeds float.
const SEEDS_NYBG = 'https://libanswers.nybg.org/faq/223425'
// Science Learning Hub (University of Waikato): hooks or barbs catch onto fur, feathers or skin; birds eat
// fleshy fruit, fly far from the parent plant and drop the seeds in their droppings; seeds that fall under
// the parent "might not get enough sun, water or nutrients"; pea pods dry out, split open, seeds scatter.
const SEEDS_SLH = 'https://www.sciencelearn.org.nz/resources/103-seed-dispersal'

// AAAS on the Sensitive Plant (Mimosa pudica): touched, its leaves fold up and its branches droop, looking
// dead or sick in seconds; it recovers in 10–20 minutes without further contact; scientists are not sure
// why, but theories lean towards protection against herbivores.
const MIMOSA_AAAS = 'https://www.aaas.org/news/weird-wonderful-creatures-sensitive-plant'
// Hong Kong Wetland Park (AFCD) on 含羞草: compound leaves fold inward and droop when stimulated; the plant
// forces water out of the cell vacuoles, the cells lose pressure and collapse, and the leaves close.
const MIMOSA_HKWP = 'https://www.wetlandpark.gov.hk/en/biodiversity/beauty-of-wetlands/wildlife/mimosa-pudica'

// SUNY ESF "Why leaves change color": chlorophyll gives the green and uses sunlight to turn carbon dioxide
// and water into food; yellow-to-orange carotenes and xanthophylls are masked by the green most of the year;
// changes in daylight and temperature stop food-making, chlorophyll breaks down and yellow shows; red
// anthocyanins form in autumn, low temperatures above freezing give bright reds in maples; reddish and
// purplish trees; a special layer of cells grows where the leaf stem joins the tree, the tree seals the
// cut, the leaf falls and leaves a leaf scar. (It says nothing about Taiwan's 楓香 or 青楓, so neither do we.)
const LEAVES_ESF = 'https://www.esf.edu/ecenter/eis/leaves.php'

// UCAR Center for Science Education "Tree Rings": each year a tree adds to its girth, a tree ring;
// counting rings gives the age and the health of the tree; a light layer in spring and early summer
// (thicker, growing), a dark layer in late summer and fall (thinner, growth slows); where water limits
// growth, wider rings in wet and cool years; drought or a severe winter makes narrower rings; scientists
// take cores with a borer and seal the hole to prevent disease; matching living and dead trees takes the
// record back more than 10,000 years.
const RINGS_UCAR = 'https://scied.ucar.edu/tree-rings'

export const TOPICS: Topic[] = [
  {
    id: 'seed-sprout',
    category: 'plants',
    title: { zh: '種子怎麼長成植物？', en: 'How does a seed grow into a plant?' },
    scene: 'seed-sprout',
    facts: [
      {
        focus: 'water',
        source: SEED_PSU,
        text: {
          little: { zh: '種子喝了水，會變胖。', en: 'A seed drinks water and swells up.' },
          middle: { zh: '種子泡水後，會吸水變大。外面的種皮就裂開了。', en: 'A seed soaks up water and swells. Then its outer coat cracks open.' },
          big: {
            zh: '種子吸了水會慢慢變大，外面的種皮就裂開。試試看：把豆子包在濕紙巾裡，放進袋子，貼在有陽光的窗邊。大約一星期內，就會看到它發芽！',
            en: 'A seed soaks up water and slowly swells, until its coat cracks open. Try it: wrap beans in a wet paper towel, put them in a bag and tape it to a sunny window. They should sprout within a week!',
          },
        },
      },
      {
        focus: 'root',
        source: SEED_PSU,
        text: {
          little: { zh: '最先跑出來的是根。', en: 'The root comes out first.' },
          middle: { zh: '種子發芽時，根最先長出來。根會抓住土，也會吸更多水。', en: 'When a seed sprouts, the root comes out first. It holds the seed in the ground and drinks more water.' },
          big: {
            zh: '種子發芽時，最先長出來的是根。根把種子固定在土裡，也開始吸更多的水。根吸了越來越多水，芽就跟著長出來。',
            en: 'When a seed sprouts, the root is the first part to come out. It anchors the seed in the soil and takes in more water. As the root drinks more and more, the shoot comes out too.',
          },
        },
      },
      {
        focus: 'shoot',
        source: SEED_ILLINOIS,
        text: {
          little: { zh: '根往下長，芽往上長。', en: 'The root grows down and the shoot grows up.' },
          middle: { zh: '根往下長，去找水。芽往上長，去找陽光和空氣。', en: 'The root grows down to find water. The shoot grows up to find light and air.' },
          big: {
            zh: '根往下長，鑽進土裡找水。芽往上長，去找陽光和空氣。接著，最早的葉子「子葉」就長出來了。',
            en: 'The root grows down into the soil to find water. The shoot grows up, looking for light and air. Then the first leaves, called seed leaves, come out.',
          },
        },
      },
    ],
    deeper: {
      focus: 'shoot',
      source: SEED_UMN,
      text: {
        zh: '很多種子的子葉裡，存著澱粉、油脂和蛋白質，像種子自己帶的便當。種子裡的小小植物，就靠這些養分長大。',
        en: 'Many seeds store starch, oil and protein in their seed leaves, like a packed lunch the seed carries. The tiny plant inside uses this food to grow.',
      },
    },
    quiz: {
      question: { zh: '種子發芽時，最先長出來的是什麼？', en: 'When a seed sprouts, what comes out first?' },
      answers: [
        { zh: '根', en: 'The root' },
        { zh: '葉子', en: 'The leaves' },
        { zh: '花', en: 'A flower' },
      ],
      correct: 0,
    },
  },
  {
    id: 'photosynthesis',
    category: 'plants',
    title: { zh: '葉子怎麼做食物？', en: 'How do leaves make food?' },
    scene: 'photosynthesis',
    facts: [
      {
        focus: 'sun',
        source: PLANT_OSU,
        text: {
          little: { zh: '綠色的葉子會接住陽光。', en: 'Green leaves catch sunlight.' },
          middle: { zh: '葉子裡有綠色的葉綠素。葉綠素會抓住陽光的能量。', en: 'Leaves have a green colouring called chlorophyll. It traps energy from sunlight.' },
          big: {
            zh: '葉綠素讓葉子變成綠色，它住在很小的葉綠體裡。葉綠素會抓住陽光的能量。一小塊句點大小的葉子，就有大約40萬個葉綠體！',
            en: 'Chlorophyll makes leaves green, and it sits inside tiny parts called chloroplasts. It traps energy from sunlight. A bit of leaf the size of a full stop holds about 400,000 chloroplasts!',
          },
        },
      },
      {
        focus: 'air',
        source: PHOTO_NASA,
        text: {
          little: { zh: '葉子用陽光、水和空氣做糖。', en: 'Leaves make sugar from sunlight, water and air.' },
          middle: { zh: '葉子吸進空氣裡的二氧化碳，再加上水。有陽光時，就能做出糖。', en: 'Leaves take in carbon dioxide from the air and get water from the roots. With sunlight, they make sugar.' },
          big: {
            zh: '這叫做光合作用。綠色植物在陽光下，用水和二氧化碳做出簡單的糖。同時，它們也會放出氧氣。',
            en: 'This is called photosynthesis. In sunlight, green plants use water and carbon dioxide to make simple sugars. They also give off oxygen.',
          },
        },
      },
      {
        focus: 'sugar',
        source: PLANT_OSU,
        text: {
          little: { zh: '糖是植物的食物。', en: 'Sugar is the plant\'s food.' },
          middle: { zh: '植物用做好的糖長大。有些糖會存起來，有些送到根和果實。', en: 'The plant uses its sugar to grow. It stores some, and sends some to its roots and fruits.' },
          big: {
            zh: '植物把糖變成能量，用來長出新的部分。用不完的糖會存起來，或變成油和蛋白質。糖也會被送到根和正在長大的果實。',
            en: 'The plant turns sugar into energy to build new parts. It stores some, or makes it into oils and proteins. It also sends sugar to its roots and growing fruits.',
          },
        },
      },
    ],
    deeper: {
      focus: 'air',
      source: PLANT_OSU,
      text: {
        zh: '二氧化碳從葉子上的小孔「氣孔」進去。大多數植物的氣孔早上打開，中午關起來，下午晚一點再打開，傍晚就關好。',
        en: 'Carbon dioxide gets in through tiny holes in the leaf called stomata. In most plants they open in the morning, close at midday, open again in late afternoon and shut in the evening.',
      },
    },
    quiz: {
      question: { zh: '葉子做食物，需要什麼？', en: 'What do leaves need to make food?' },
      answers: [
        { zh: '陽光、水和二氧化碳', en: 'Sunlight, water and carbon dioxide' },
        { zh: '只要泥土', en: 'Only soil' },
        { zh: '只要月光', en: 'Only moonlight' },
      ],
      correct: 0,
    },
  },
  {
    id: 'roots-water',
    category: 'plants',
    title: { zh: '植物怎麼喝水？', en: 'How do plants drink?' },
    scene: 'roots-water',
    facts: [
      {
        focus: 'roots',
        source: PLANT_OSU,
        text: {
          little: { zh: '根從土裡吸水。', en: 'Roots drink water from the soil.' },
          middle: { zh: '植物的根會從土裡吸水。水再往上送到莖和葉子。', en: 'A plant\'s roots take up water from the soil. Then the water moves up to the stem and leaves.' },
          big: {
            zh: '根從土裡吸水，水裡還帶著土裡的礦物質。水往上流，把礦物質送到植物的每個地方。水也能幫植物保持涼快。',
            en: 'Roots take up water from the soil, and the water carries minerals with it. As it moves up, it takes the minerals all through the plant. It also helps keep the plant cool.',
          },
        },
      },
      {
        focus: 'tubes',
        source: WATER_WVU,
        text: {
          little: { zh: '莖裡有細細的管子送水。', en: 'Tiny tubes in the stem carry water up.' },
          middle: { zh: '莖裡有很細的管子，叫做木質部。它把水從根送上來。', en: 'The stem has tiny tubes called xylem. They carry water up from the roots.' },
          big: {
            zh: '木質部裡有很細的通道，把水和養分從根往上送。試試看：把芹菜或白色的花，插進加了食用色素的水裡。每天看看，顏色爬到多高了？',
            en: 'Xylem has tiny channels that carry water and nutrients up from the roots. Try it: stand celery or a white flower in water with food colouring. Check each day: how high has the colour climbed?',
          },
        },
      },
      {
        focus: 'leaves',
        source: PLANT_OSU,
        text: {
          little: { zh: '水從葉子的小洞跑出去。', en: 'Water goes out through tiny holes in leaves.' },
          middle: { zh: '葉子上有很小的洞，叫做氣孔。水會變成水蒸氣，從氣孔跑出去。', en: 'Leaves have tiny holes called stomata. Water goes out through them as water vapour.' },
          big: {
            zh: '葉子的氣孔打開時，水蒸氣就會跑出去，這叫做蒸散作用。水跑掉了，就會把更多水從根拉上來。',
            en: 'When the stomata open, water vapour escapes from the leaf. This is called transpiration. As water leaves, more water is pulled up through the plant from the roots.',
          },
        },
      },
    ],
    deeper: {
      focus: 'leaves',
      source: PLANT_OSU,
      text: {
        zh: '根吸進來的水，大約九成會從葉子跑掉。一棵大樹一天可以送走大約380公升的水！',
        en: 'About 90% of the water a plant\'s roots take in goes out through its leaves. A big tree can move about 380 litres of water in one day!',
      },
    },
    quiz: {
      question: { zh: '水從植物的哪裡跑出去？', en: 'Where does water leave a plant?' },
      answers: [
        { zh: '葉子上的小洞', en: 'Tiny holes in the leaves' },
        { zh: '花瓣', en: 'The petals' },
        { zh: '根的尖端', en: 'The tips of the roots' },
      ],
      correct: 0,
    },
  },
  {
    id: 'flowers-bees',
    category: 'plants',
    title: { zh: '花和蜜蜂', en: 'Flowers and bees' },
    scene: 'flowers-bees',
    facts: [
      {
        focus: 'petals',
        source: FLOWER_UTAH_TRAITS,
        text: {
          little: { zh: '花用亮亮的顏色請蜜蜂來。', en: 'Bright colours invite bees to a flower.' },
          middle: { zh: '蜜蜂喜歡顏色亮的花，特別是藍色和黃色。可是蜜蜂看不見紅色。', en: 'Bees like bright flowers, especially blue and yellow ones. But bees cannot see red.' },
          big: {
            zh: '蜜蜂最喜歡藍色和黃色的花，卻看不見紅色。有些花瓣上有花紋，叫做蜜源指引，會指向花蜜。有些花紋要在紫外線下才看得到，蜜蜂看得見，我們看不見。',
            en: 'Bees are drawn to bright flowers, especially blue and yellow, but they cannot see red. Patterns called nectar guides point the way to the food. Some show only in ultraviolet light, which bees can see and we cannot.',
          },
        },
      },
      {
        focus: 'pollen',
        source: FLOWER_UTAH_TRAITS,
        text: {
          little: { zh: '花粉會黏在熊蜂的毛上。', en: 'Pollen sticks to a fuzzy bumblebee.' },
          middle: { zh: '蜂來花裡找花蜜和花粉當食物。黏黏的花粉，沾在熊蜂毛茸茸的身上。', en: 'Bees visit flowers to collect nectar and pollen for food. Sticky pollen clings to a fuzzy bumblebee.' },
          big: {
            zh: '靠蜂傳粉的花，會做出很多花粉給蜂吃。又大又黏的花粉粒，會沾在毛茸茸的熊蜂身上。熊蜂飛到下一朵花時，就把花粉留在那裡。',
            en: 'Flowers that rely on bees make plenty of pollen, a favourite bee food. Big, sticky grains cling to a fuzzy bumblebee. When it flies on to another flower, it leaves some pollen there.',
          },
        },
      },
      {
        focus: 'seeds',
        source: FLOWER_UTAH_SEEDS,
        text: {
          little: { zh: '花粉讓花能做出種子。', en: 'Pollen helps a flower make seeds.' },
          middle: { zh: '花中間有黏黏的柱頭，會接住花粉。接到花粉後，花就能做出種子。', en: 'The middle of a flower has a sticky tip that catches pollen. Then the flower can make seeds.' },
          big: {
            zh: '花中間黏黏的柱頭，會接住別朵花帶來的花粉。這樣花就能做出種子，種子會長成新的植物。大約八成的開花植物，有傳粉動物幫忙做出種子。',
            en: 'The sticky tip in the middle of a flower, the stigma, catches pollen from another flower. Then the flower can make seeds that grow into new plants. Pollinators help about 8 in 10 flowering plants make seeds.',
          },
        },
      },
    ],
    deeper: {
      focus: 'seeds',
      source: FLOWER_WVU_SQUASH,
      text: {
        zh: '櫛瓜的花只開兩三天，需要昆蟲來好幾次，才能完成傳粉。花粉不夠的花，會長出歪歪扭扭的瓜。',
        en: 'A squash flower stays open for only a couple of days, and it needs several insect visits. A flower that gets too little pollen grows a lumpy, misshapen squash.',
      },
    },
    quiz: {
      question: { zh: '蜜蜂看不見哪一種顏色？', en: 'Which colour can bees not see?' },
      answers: [
        { zh: '紅色', en: 'Red' },
        { zh: '藍色', en: 'Blue' },
        { zh: '黃色', en: 'Yellow' },
      ],
      correct: 0,
    },
  },
  {
    id: 'seeds-travel',
    category: 'plants',
    title: { zh: '種子怎麼去旅行？', en: 'How do seeds travel?' },
    scene: 'seeds-travel',
    facts: [
      {
        focus: 'wind',
        source: SEEDS_NYBG,
        text: {
          little: { zh: '風把種子吹到遠遠的地方。', en: 'The wind carries seeds far away.' },
          middle: { zh: '蒲公英的種子有細毛，會隨風飄走。楓樹的種子有翅膀，會飄著落下。', en: 'Dandelion seeds have fluffy hairs and float away on the wind. Maple seeds have wings and flutter down.' },
          big: {
            zh: '蒲公英的種子很輕，有像羽毛的細毛，風能把它們吹得很遠。楓樹的種子有翅膀，會輕輕地飄下來。只有一些種子剛好落在適合長大的地方，所以植物會做出很多種子。',
            en: 'Dandelion seeds are light, with feathery hairs, so the wind can carry them a long way. Maple seeds have wings and flutter down. Only some seeds land in a good place to grow, so plants make lots of them.',
          },
        },
      },
      {
        focus: 'water',
        source: SEEDS_NYBG,
        text: {
          little: { zh: '椰子可以浮在水上去旅行。', en: 'A coconut can float away on the water.' },
          middle: { zh: '有些種子會浮在水上，跟著溪水漂走。大大的椰子也會浮！', en: 'Some seeds float and drift away down a stream. Even a big coconut can float!' },
          big: {
            zh: '長在溪邊或水裡的植物，種子會順著水漂到下游，在新的地方長大。種子會不會浮，不是看大小。大大的椰子會浮，有些小種子也會浮。',
            en: 'Plants in or near streams have seeds that float downstream and grow somewhere new. Size does not decide whether a seed floats. A big coconut floats, and so do some tiny seeds.',
          },
        },
      },
      {
        focus: 'animals',
        source: SEEDS_SLH,
        text: {
          little: { zh: '有些種子黏在動物的毛上。', en: 'Some seeds ride along on animal fur.' },
          middle: { zh: '有些種子有小鉤子，會鉤住動物的毛。鳥吃了果子，把種子帶到遠方。', en: 'Some seeds have tiny hooks that catch on animal fur. Birds eat fruit and carry the seeds far away.' },
          big: {
            zh: '有些種子有小鉤子，會鉤住動物的毛或羽毛，被帶著走。鳥吃了果子以後，常常飛得很遠。種子跟著鳥的便便，落在新的地方。',
            en: 'Some seeds have tiny hooks that catch on an animal\'s fur or feathers. Birds that eat fruit often fly far from the plant. The seeds come out in their droppings in a new place.',
          },
        },
      },
    ],
    deeper: {
      focus: 'wind',
      source: SEEDS_SLH,
      text: {
        zh: '種子如果只掉在媽媽植物底下，可能曬不到太陽，也拿不到足夠的水和養分。有些植物像豌豆，豆莢乾了就會裂開。種子就散到四周去。',
        en: 'Seeds that just drop under the parent plant might not get enough sun, water or food from the soil. Some plants, like peas, have pods that dry out and split open. Then the seeds scatter.',
      },
    },
    quiz: {
      question: { zh: '椰子怎麼去旅行？', en: 'How does a coconut travel?' },
      answers: [
        { zh: '浮在水上漂走', en: 'It floats on the water' },
        { zh: '鉤在動物的毛上', en: 'It hooks onto fur' },
        { zh: '用翅膀飄下來', en: 'It flutters down on wings' },
      ],
      correct: 0,
    },
  },
  {
    id: 'touch-me-not',
    category: 'plants',
    title: { zh: '含羞草為什麼會合起來？', en: 'Why does the sensitive plant fold up?' },
    scene: 'touch-me-not',
    facts: [
      {
        focus: 'touch',
        source: MIMOSA_AAAS,
        text: {
          little: { zh: '一碰，含羞草的葉子就合起來。', en: 'Touch it, and its leaves fold up.' },
          middle: { zh: '輕輕碰一下含羞草，它的葉子就合起來。幾秒鐘內，枝條也垂下來。', en: 'Touch a sensitive plant, and its leaves fold up. In a few seconds, its branches droop too.' },
          big: {
            zh: '含羞草被碰到時，葉子會合起來，枝條也會垂下來。只要幾秒鐘，它看起來就像生病了一樣。所以它的英文名字叫做「很敏感的植物」。',
            en: 'When a sensitive plant is touched, its leaves fold up and its branches droop. In just seconds, it looks sick. That is why it is called the Sensitive Plant.',
          },
        },
      },
      {
        focus: 'water',
        source: MIMOSA_HKWP,
        text: {
          little: { zh: '水跑出來，葉子就軟軟垂下。', en: 'Water moves out, so the leaves go limp.' },
          middle: { zh: '碰到含羞草時，它會把細胞裡的水擠出去。細胞變軟，葉子就合起來。', en: 'When it is touched, the plant pushes water out of its cells. The cells go soft, and the leaves close.' },
          big: {
            zh: '含羞草被碰到時，會把細胞裡小水袋的水擠出去。細胞的壓力變小，就像洩了氣的氣球一樣塌下來。很多細胞一起塌，葉子就合起來、垂下來。',
            en: 'When touched, the plant squeezes water out of tiny water sacs in its cells. The cells lose pressure and sag, like a balloon letting out air. Many cells sag together, so the leaves close and droop.',
          },
        },
      },
      {
        focus: 'reopen',
        source: MIMOSA_AAAS,
        text: {
          little: { zh: '等一下，葉子又會打開。', en: 'Wait a while, and the leaves open again.' },
          middle: { zh: '不要再碰它，等10到20分鐘。葉子就會慢慢打開，和原來一樣。', en: 'Leave it alone for 10 to 20 minutes. Its leaves open up again, good as new.' },
          big: {
            zh: '含羞草合起來以後，如果沒有人再碰它，大約10到20分鐘就會恢復。葉子重新打開，枝條也抬起來，就像沒事一樣。所以輕輕碰一次就好，讓它好好休息。',
            en: 'If nobody touches it again, the plant recovers in about 10 to 20 minutes. Its leaves open and its branches perk up, good as new. So one gentle touch is enough, then let it rest.',
          },
        },
      },
    ],
    deeper: {
      focus: 'touch',
      source: MIMOSA_AAAS,
      text: {
        zh: '科學家還不完全確定，含羞草為什麼會這樣。最多人相信，這是在保護自己，讓想吃它的動物不來吃。',
        en: 'Scientists are not completely sure why the plant does this. The best guess is that it protects the plant from animals that want to eat it.',
      },
    },
    quiz: {
      question: { zh: '含羞草合起來以後，會怎樣？', en: 'What happens after the sensitive plant folds up?' },
      answers: [
        { zh: '過一陣子又打開', en: 'It opens again after a while' },
        { zh: '永遠不再打開', en: 'It never opens again' },
        { zh: '馬上開出一朵花', en: 'It grows a flower at once' },
      ],
      correct: 0,
    },
  },
  {
    id: 'leaf-color',
    category: 'plants',
    title: { zh: '葉子為什麼會變色？', en: 'Why do leaves change colour?' },
    scene: 'leaf-color',
    facts: [
      {
        focus: 'green',
        source: LEAVES_ESF,
        text: {
          little: { zh: '葉綠素讓葉子綠綠的。', en: 'Green chlorophyll makes leaves green.' },
          middle: { zh: '葉子裡有綠色的葉綠素，會用陽光幫樹做食物。黃色和橘色也藏在葉子裡。', en: 'Leaves hold green chlorophyll, which uses sunlight to make food for the tree. Yellow and orange hide in the leaves too.' },
          big: {
            zh: '葉綠素用陽光的能量，把水和二氧化碳變成樹需要的食物。葉子裡也有黃色和橘色的色素。不過一年中大部分時間，綠色太多，把它們蓋住了。',
            en: 'Chlorophyll uses the energy in sunlight to turn water and carbon dioxide into food for the tree. Leaves also hold yellow and orange colours. For most of the year, so much green hides them.',
          },
        },
      },
      {
        focus: 'fade',
        source: LEAVES_ESF,
        text: {
          little: { zh: '秋天，綠色不見了，黃色跑出來。', en: 'In autumn, the green fades and yellow shows.' },
          middle: { zh: '秋天白天變短，天氣變涼，葉子就不再做食物。綠色慢慢不見，黃色就露出來了。', en: 'In autumn, days get shorter and cooler, and leaves stop making food. The green fades, and the yellow shows.' },
          big: {
            zh: '秋天白天變短、氣溫改變，葉子就停止做食物。葉綠素分解，綠色就消失了。原本藏著的黃色和橘色，這時候就看得到了。',
            en: 'In autumn, the daylight gets shorter and the temperature changes, so leaves stop making food. The chlorophyll breaks down and the green disappears. The hidden yellow and orange can now be seen.',
          },
        },
      },
      {
        focus: 'red',
        source: LEAVES_ESF,
        text: {
          little: { zh: '有些葉子秋天會變紅。', en: 'Some leaves turn red in autumn.' },
          middle: { zh: '秋天時，有些葉子會做出新的紅色。涼涼的天氣，讓楓葉特別紅。', en: 'In autumn, some leaves make a brand-new red colour. Cool weather makes maple leaves extra red.' },
          big: {
            zh: '黃色本來就在葉子裡，紅色卻是秋天才新做出來的，叫做花青素。天氣涼但還沒結冰的時候，楓葉會變得特別紅。有些樹的葉子會變成紫紅色。',
            en: 'Yellow was in the leaf all along, but red is made new in autumn, from colours called anthocyanins. Cool weather that is not freezing makes maple leaves bright red. Some trees turn purplish red.',
          },
        },
      },
    ],
    deeper: {
      focus: 'fade',
      source: LEAVES_ESF,
      text: {
        zh: '在葉柄連著樹枝的地方，會長出一層特別的細胞。它慢慢把葉子和樹分開，葉子就掉下來了。樹會把那裡封好，留下一個小小的葉痕。',
        en: 'Where the leaf\'s stem joins the tree, a special layer of cells grows. It slowly cuts the leaf loose, and the leaf falls. The tree seals the spot, leaving a little leaf scar.',
      },
    },
    quiz: {
      question: { zh: '秋天葉子的黃色是從哪裡來的？', en: 'Where does a leaf\'s autumn yellow come from?' },
      answers: [
        { zh: '本來就藏在葉子裡', en: 'It was hiding there all along' },
        { zh: '被太陽畫上去的', en: 'The sun paints it on' },
        { zh: '被雨水染上去的', en: 'The rain washes it in' },
      ],
      correct: 0,
    },
  },
  {
    id: 'tree-rings',
    category: 'plants',
    title: { zh: '樹的年輪', en: 'Tree rings' },
    scene: 'tree-rings',
    facts: [
      {
        focus: 'ring',
        source: RINGS_UCAR,
        text: {
          little: { zh: '很多樹每年都會多長一圈。', en: 'Many trees grow one new ring every year.' },
          middle: { zh: '樹每年會長粗一點，多出一圈年輪。數一數年輪，就知道樹幾歲。', en: 'Each year a tree grows a bit wider and adds one ring. Count the rings to find its age.' },
          big: {
            zh: '樹每年都會長粗一點，新長的這一層就叫做年輪。數一數樹樁上的年輪，就能知道這棵樹大約幾歲。年輪還能告訴我們，樹每一年長得好不好。',
            en: 'Each year a tree grows a little wider, and that new layer is called a tree ring. Count the rings on a stump to find out how old the tree is. The rings also show how well it grew each year.',
          },
        },
      },
      {
        focus: 'lightdark',
        source: RINGS_UCAR,
        text: {
          little: { zh: '一圈淺色加一圈深色，就是一年。', en: 'One light ring and one dark ring make a year.' },
          middle: { zh: '春天和初夏長的木頭顏色淺。夏末和秋天長的木頭顏色深。', en: 'Wood that grows in spring and early summer is light. Wood from late summer and autumn is dark.' },
          big: {
            zh: '春天和初夏，樹長得快，木頭又寬又淺；夏末和秋天長得慢，木頭又窄又深。一圈淺加一圈深，就是樹的一年。熱帶的樹一年到頭都在長，就看不出這樣的年輪。',
            en: 'In spring and early summer a tree grows fast, making wide, light wood; in late summer and autumn it slows, making thin, dark wood. One light band plus one dark band is one year. Trees in the tropics grow all year round, so they do not show these rings.',
          },
        },
      },
      {
        focus: 'width',
        source: RINGS_UCAR,
        text: {
          little: { zh: '雨多的那一年，年輪常常比較寬。', en: 'In rainy years, the rings are often wider.' },
          middle: { zh: '在缺水的地方，雨多的那一年，年輪比較寬。很乾的那一年，年輪就比較窄。', en: 'Where water is scarce, a wet year makes a wide ring. A very dry year makes a narrow ring.' },
          big: {
            zh: '在水比較少的地方，雨多又涼爽的那一年，樹會長出寬寬的年輪。乾旱或很冷的冬天，會讓年輪變窄。所以看年輪，就像在讀樹的天氣日記。',
            en: 'Where water is scarce, a tree grows wide rings in wet, cool years. A drought or a very cold winter makes narrow rings. Reading the rings is like reading the tree\'s weather diary.',
          },
        },
      },
    ],
    deeper: {
      focus: 'ring',
      source: RINGS_UCAR,
      text: {
        zh: '科學家不用砍樹，用一支特別的鑽子，就能從樹幹取出一條細細的木頭。取完以後，他們會把小洞封好，保護樹。比對活樹和老枯木的年輪，紀錄可以接回一萬多年前。',
        en: 'Scientists don\'t need to cut a tree down: a special drill pulls out a thin stick of wood. Then they seal the little hole to protect the tree. Matching rings of living and long-dead trees takes the record back over 10,000 years.',
      },
    },
    quiz: {
      question: { zh: '一圈淺色加一圈深色的年輪，代表多久？', en: 'How long does one light ring plus one dark ring take?' },
      answers: [
        { zh: '一年', en: 'One year' },
        { zh: '一天', en: 'One day' },
        { zh: '一個月', en: 'One month' },
      ],
      correct: 0,
    },
  },
]
