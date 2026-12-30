import type { Topic } from './types.ts'

// 廚房 Kitchen (Hank, 2026-12-27): how kitchen tools work, the science inside them, not recipes.
// 冰箱 and 微波爐 moved here from 生活科技, unchanged. Hot, sharp and gas tools are explained but never
// shown being used by a child; each has an "ask a grown-up" safety question (tip).
// 糖跑到哪裡去了？ (2026-12-29) is kitchen science rather than a tool: what happens to sugar in a cup of water.
// Its try-it uses only a clear cup, a spoon and cold or warm tap water, never the stove or a kettle.
const FRIDGE_PSU = 'https://courses.ems.psu.edu/egee102/node/2402'
const FRIDGE_FDA = 'https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely'
const MICROWAVE_FDA = 'https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-oven-radiation'

// 2026-12-27: the six tools Hank approved.
// Rice cooker: 食力 foodNEXT on 大同-style 電鍋: 隔水加熱, steam convection cooks the food, a temperature
// control at the bottom of the outer pot stops heating or switches to keep-warm (~65 °C) once the inner pot
// goes past 100 °C; 機械控制式. It does not say which kind of switch (magnet or bimetal), so neither do we.
const RICE_FOODNEXT = 'https://www.foodnext.net/science/machining/paper/5616105961'
// HyperPhysics (Georgia State): boiling water stays at 100 °C until the phase change is complete; higher
// pressure (pressure cooker) raises the boiling point, lower pressure (altitude) lowers it.
const BOILING_HYPERPHYSICS = 'https://hyperphysics.gsu.edu/hbase/Kinetic/vappre.html'
// Supports the rice-cooker safety tip: "the steam that escapes ... can actually burn them" (Children's Health,
// Dallas), and the air-fryer tip: kids stay three feet away from the stove, oven and other hot surfaces.
// KITCHEN_BURNS_CHILDRENS (cited by the safety quizzes below): https://www.childrens.com/health-wellness/kitchen-safety-tips-for-kids

// Induction: PBS NOVA: the coil conducts, makes a magnetic field, makes small currents in ferromagnetic pans,
// which resist them and heat; only magnetic pans; not aluminium pans; Energy Star 85% vs gas 32%.
const INDUCTION_NOVA = 'https://www.pbs.org/wgbh/nova/article/how-induction-stoves-work/'
// 中山大學 physics demo: a copper coil under the insulating plate, alternating field at 20–27 kHz, eddy
// currents in the pot; the pot, not the coil, gets hot.
const INDUCTION_NSYSU = 'https://www2.nsysu.edu.tw/physdemo-new/Physic_Website_Job/physic_web/9-Magnetism/heading_pdf/engineering.pdf'
// 標準檢驗局 智能變頻電磁爐: 磁鐵可吸附在鍋具底部; and, for the tip: 煮食後爐面仍有餘溫，為防燙傷…讓小孩遠離該設備.
const INDUCTION_BSMI = 'https://www.bsmi.gov.tw/wSite/public/Attachment/f1442827850450.pdf'

// Thermos: Univ. of Illinois Physics Van on Dewars: two walls with a vacuum between, no conduction or
// convection, joined only at the lip, shiny walls reflect and barely radiate infrared, hot or cold, liquid nitrogen.
const THERMOS_VAN = 'https://van.physics.illinois.edu/ask/listing/1680'

// Pressure cooker: Penn State Extension: the cover locks, the vent closed lets pressure build, the inside
// goes above 212 °F, 250 °F (121 °C) at 15 pounds of pressure, dishes in a fraction of the time.
const PRESSURE_PSU = 'https://extension.psu.edu/preparing-meals-with-pressure-cookers'
// 標準檢驗局 壓力鍋 safety sheet: 排（洩）氣閥, 壓力指示器 must drop before the lid is opened; and, for the tip:
// 應放置於…可避免小孩觸及之場所使用，以避免燙傷意外發生.
const PRESSURE_BSMI = 'https://safety.bsmi.gov.tw/wSite/public/Data/f1622510056250.pdf'

// Air fryer: PBS NOVA: a fan above the food tray near the heating element blows hot air around; the water
// in the food boils off (dehydration) for crispiness; heat flux 30,000 W/m² for oil vs ~5,000 for air;
// capped at 450–500 °F for safety; "Crispiness is directly correlated to heat flux"; a plain oven 50–100 W/m².
const AIRFRYER_NOVA = 'https://www.pbs.org/wgbh/nova/article/how-air-fryers-work-physics-convection/'

// Knife: NDSU Extension: two inclined planes back to back make a wedge; an axe is a wedge.
const KNIFE_NDSU = 'https://www.ndsu.edu/agriculture/sites/default/files/2021-06/Simple_Machine-_Wedge.pdf'
// BBC Science Focus: palm vs edge of the hand on butter; a blade is a very thin hand; a sharp knife cuts a
// single line of tomato cells, a blunt one crushes a wide band; obsidian edges three atoms across.
const KNIFE_BBC = 'https://www.sciencefocus.com/science/how-does-a-knife-cut/'
// Supports the knife tip: "Talk about which kitchen tasks are for grown-ups" and "Set kitchen rules, such as
// washing hands and not touching stove knobs or knives." (KidsHealth, Nemours)
// KNIFE_KIDSHEALTH (cited by the safety quizzes below): https://www.nemours.org/kidshealth/parents/articles/kids-cook.html

// 糖跑到哪裡去了？ Where did the sugar go? (2026-12-29)
// Science World (Vancouver science centre), "Does It Dissolve?": sugar breaks down into tiny pieces and dissolves;
// spread completely throughout the water it is a solution; "The dissolved solid is still there; we just can't see
// it"; taste the sugar water to detect the sugar; let the water evaporate away (it might take a while) and look.
const DISSOLVE_SCIENCEWORLD = 'https://www.scienceworld.ca/resource/does-it-dissolve/'
// CHEM101 General Chemistry (Univ. of Maryland Eastern Shore, from CK-12), "Rate of Dissolving": sugar dissolves
// more quickly if stirred, stirring keeps fresh solvent in contact with it; heating gives the solvent molecules
// more energy, they hit the solute more often and with more force, so it dissolves faster.
const DISSOLVE_RATE_UMES = 'https://courses.lumenlearning.com/umes-cheminter/chapter/rate-of-dissolving/'
// Univ. of Illinois Physics Van, "Sugar Crystals: Using Hot and Cold Water": more sugar dissolves in hot water; a
// sugar molecule has to pick up energy to leave the crystal, easier the hotter the water; try warm and cold water
// from the faucet and see how long it takes.
const DISSOLVE_HOT_VAN = 'https://van.physics.illinois.edu/ask/listing/1458'

export const TOPICS: Topic[] = [
  {
    id: 'fridge',
    category: 'kitchen',
    title: { zh: '冰箱為什麼會冷？', en: 'Why is a fridge cold?' },
    scene: 'fridge',
    facts: [
      {
        focus: 'refrigerant',
        source: FRIDGE_PSU,
        text: {
          little: { zh: '冰箱裡的管子把食物的熱帶走。', en: 'Pipes inside the fridge carry heat away from the food.' },
          middle: { zh: '冰箱裡的管子流著冷媒。冷媒變成氣體時，會吸走食物的熱。', en: 'Pipes inside the fridge carry a special liquid called refrigerant. When it turns into a gas, it soaks up heat from the food.' },
          big: {
            zh: '冰箱裡的管子流著很冷的液體，叫做冷媒。冷媒變成氣體時需要熱，就從空氣和食物把熱吸走。食物的熱被帶走，就變冷了。',
            en: 'Pipes inside the fridge carry a very cold liquid called refrigerant. To turn into a gas, it needs heat, so it takes heat from the air and food. As the heat leaves, the food cools down.',
          },
        },
      },
      {
        focus: 'outside',
        source: FRIDGE_PSU,
        text: {
          little: { zh: '冰箱把熱送到外面的廚房。', en: 'A fridge sends the heat out into the kitchen.' },
          middle: { zh: '壓縮機把冷媒氣體擠緊，送到冰箱外面的管子。熱就從那裡跑進廚房。', en: 'A compressor squeezes the gas and sends it to coils outside. There the heat goes out into the kitchen.' },
          big: {
            zh: '冰箱的壓縮機會把冷媒氣體擠緊，讓它變得比廚房還熱。熱冷媒流過冰箱背後或底下的管子，熱就跑進廚房。所以冰箱附近有時會感覺暖暖的。',
            en: 'A pump called a compressor squeezes the refrigerant gas until it is hotter than the kitchen. The hot gas flows through coils on the back or bottom of the fridge. Heat leaves the coils, so the air near a fridge can feel warm.',
          },
        },
      },
      {
        focus: 'food',
        source: FRIDGE_FDA,
        text: {
          little: { zh: '冷冷的冰箱讓細菌長得很慢。', en: 'The cold makes tiny germs grow slowly.' },
          middle: { zh: '食物上可能有很小的細菌。冰箱裡很冷，細菌就長得很慢，食物比較安全。', en: 'Tiny germs called bacteria can grow on food. In the cold fridge, they grow slowly, so food stays safe.' },
          big: {
            zh: '細菌很小，眼睛看不到，在溫暖的地方長得很快。冰箱要保持在 4°C 以下，細菌就長得很慢。牛奶、雞蛋和剩菜放進冰箱，比較安全。',
            en: 'Bacteria are germs too small to see, and they grow fast where it is warm. A fridge should stay at 4 °C or colder, so they grow slowly. Milk, eggs and leftovers stay safer in the fridge.',
          },
        },
      },
    ],
    deeper: {
      focus: 'food',
      source: FRIDGE_FDA,
      text: {
        zh: '冷凍庫比冷藏室更冷，要保持在零下18°C。這麼冷的時候，細菌會停止生長。不過，冷凍不會把大多數細菌殺死。',
        en: 'The freezer is even colder, and it should stay at -18 °C. That cold stops bacteria from growing. But freezing does not kill most of them.',
      },
    },
    // The answer comes from FRIDGE_DOOR_MN.
    quiz: {
      tip: true,
      question: { zh: '冰箱門可以一直開著嗎？', en: 'Should you leave the fridge door open?' },
      answers: [
        { zh: '不行，熱空氣會跑進去', en: 'No, warm air gets in' },
        { zh: '可以，讓冰箱透透氣', en: 'Yes, let the fridge breathe' },
      ],
      correct: 0,
    },
  },
  {
    id: 'microwave',
    category: 'kitchen',
    title: { zh: '微波爐怎麼把飯變熱？', en: 'How does a microwave heat food?' },
    scene: 'microwave',
    facts: [
      {
        focus: 'waves',
        source: MICROWAVE_FDA,
        text: {
          little: { zh: '微波爐會做出看不見的微波。', en: 'A microwave oven makes invisible waves called microwaves.' },
          middle: { zh: '微波爐裡的磁控管，會做出看不見的微波。微波碰到金屬牆，就彈來彈去。', en: 'A part called a magnetron makes invisible waves called microwaves. They bounce off the metal walls inside the oven.' },
          big: {
            zh: '微波爐裡有一個叫磁控管的零件，會做出微波。微波是看不見的波，和收音機的電波很像。微波碰到金屬牆會彈開，在爐子裡彈來彈去。',
            en: 'Inside the oven, a part called a magnetron makes microwaves. Microwaves are invisible waves, a lot like radio waves. They bounce off the metal walls and all around the inside of the oven.',
          },
        },
      },
      {
        focus: 'water',
        source: MICROWAVE_FDA,
        text: {
          little: { zh: '微波讓食物裡的水抖動，就變熱了。', en: 'Microwaves make the water in food shake and warm up.' },
          middle: { zh: '微波讓食物裡的水分子很快地抖動。抖動會產生熱，飯就變熱了。', en: 'Microwaves make the tiny bits of water in food shake very fast. The shaking makes heat, so the rice warms up.' },
          big: {
            zh: '微波讓食物裡的水分子快速抖動，互相摩擦就產生熱。所以水分多的新鮮蔬菜，熱得比較快。厚的食物先熱外層，熱再慢慢傳到中間。',
            en: 'Microwaves make the water molecules in food shake fast, and rubbing together makes heat. That is why watery fresh vegetables heat quickly. In thick food, the outside heats first, then the heat moves to the middle.',
          },
        },
      },
      {
        focus: 'safe',
        source: MICROWAVE_FDA,
        text: {
          little: { zh: '門一打開，微波爐就停下來。', en: 'When the door opens, the microwave stops.' },
          middle: { zh: '金屬箱子把微波關在裡面。門一打開，微波爐就馬上停止。', en: 'The metal box keeps the waves inside. When the door opens, the oven stops making waves at once.' },
          big: {
            zh: '金屬箱子把微波關在裡面，門一打開就馬上停止。金屬碗盤會讓微波彈開，所以不放進去。用微波爐，一定要請大人幫忙。',
            en: 'The metal box keeps the waves inside, and the oven stops the moment the door opens. Metal pans and foil bounce the waves, so they stay out of the oven. Always ask a grown-up to use the microwave.',
          },
        },
      },
    ],
    deeper: {
      focus: 'waves',
      source: MICROWAVE_FDA,
      text: {
        zh: '玻璃、紙和陶瓷做的碗，微波可以直接穿過去。所以微波加熱的是食物，不是碗。碗會變燙，是被裡面的熱食物燙到的。',
        en: 'Microwaves pass straight through bowls made of glass, paper or ceramic. So the waves heat the food, not the bowl. A bowl gets hot only from the hot food inside it.',
      },
    },
    // The answer comes from MICROWAVE_FDA: metal pans or aluminum foil should not be used, as the
    // microwaves are reflected off them.
    quiz: {
      question: { zh: '可以把金屬湯匙放進微波爐嗎？', en: 'Can you put a metal spoon in the microwave?' },
      answers: [
        { zh: '不可以，金屬會讓微波彈開', en: 'No, metal bounces the waves' },
        { zh: '可以，沒關係', en: 'Yes, it is fine' },
      ],
      correct: 0,
    },
  },
  {
    id: 'rice-cooker',
    category: 'kitchen',
    title: { zh: '電鍋為什麼會自己跳起來？', en: 'How does a rice cooker know when to stop?' },
    scene: 'rice-cooker',
    facts: [
      {
        focus: 'steam',
        source: RICE_FOODNEXT,
        text: {
          little: { zh: '大人按下開關，水滾了，蒸氣把飯蒸熟。', en: 'A grown-up turns it on, and steam cooks the rice.' },
          middle: { zh: '電鍋有外鍋和內鍋。外鍋的水煮滾變成蒸氣，熱蒸氣把內鍋的食物蒸熟。', en: 'A rice cooker has an outer pot and an inner pot. Water in the outer pot boils, and hot steam cooks the food inside.' },
          big: {
            zh: '電鍋是隔著水加熱的：電熱器先把外鍋的水煮滾。水變成蒸氣，在鍋子裡繞來繞去，把熱帶給內鍋。開關跳起來以後，剩下的熱還會把飯燜熟。',
            en: 'A rice cooker heats through water: a heater boils the water in the outer pot. The steam swirls around and carries heat to the inner pot. After the switch pops up, the heat left inside finishes the rice.',
          },
        },
      },
      {
        focus: 'water',
        source: BOILING_HYPERPHYSICS,
        text: {
          little: { zh: '有水的時候，溫度停在100°C。', en: 'While there is water, it stays at 100 °C.' },
          middle: { zh: '水滾的時候，溫度一直停在100°C。外鍋的水燒乾了，鍋底才會變得更燙。', en: 'Boiling water stays at 100 °C. When the outer pot runs dry, the bottom gets hotter.' },
          big: {
            zh: '水在滾的時候，再怎麼加熱，溫度都停在100°C左右。多的熱都拿去把水變成蒸氣了。等外鍋的水燒乾，鍋底的溫度就會往上衝，超過100°C。',
            en: 'While water boils, it stays near 100 °C, however hard the heater works. The extra heat just turns water into steam. Once the outer pot is dry, the bottom gets hotter than 100 °C.',
          },
        },
      },
      {
        focus: 'switch',
        source: RICE_FOODNEXT,
        text: {
          little: { zh: '水燒乾了，開關就「喀」一聲跳起來。', en: 'When the water is gone, the switch clicks up.' },
          middle: { zh: '鍋底有一個感溫的開關。鍋底一超過100°C，開關就跳起來，改成保溫。', en: 'A switch under the pot feels the heat. Above 100 °C, it pops up and the cooker just keeps warm.' },
          big: {
            zh: '電鍋看不到飯熟了沒有。它只靠鍋底的感溫開關，等溫度超過100°C就跳起來。這是機械開關，不用電腦晶片。',
            en: 'A rice cooker cannot see whether the rice is done. It only waits for the bottom to pass 100 °C, and then the switch pops up. The switch is mechanical, with no computer chip.',
          },
        },
      },
    ],
    deeper: {
      focus: 'switch',
      source: RICE_FOODNEXT,
      text: {
        zh: '開關跳起來以後，電鍋會改成保溫，讓飯維持在大約65°C。所以晚一點再吃，飯還是熱熱的。',
        en: 'After the switch pops up, the cooker keeps the food at about 65 °C. So the rice is still warm if you eat a little later.',
      },
    },
    // The answer comes from KITCHEN_BURNS_CHILDRENS: escaping steam can burn.
    quiz: {
      tip: true,
      question: { zh: '電鍋正在冒蒸氣，可以把手放在上面嗎？', en: 'The rice cooker is puffing steam. Can you put your hand over it?' },
      answers: [
        { zh: '不行，蒸氣會燙傷，要離遠一點', en: 'No, steam can burn, so stay back' },
        { zh: '可以，蒸氣暖暖的', en: 'Yes, the steam feels warm' },
      ],
      correct: 0,
    },
  },
  {
    id: 'induction-stove',
    category: 'kitchen',
    title: { zh: '電磁爐沒有火，怎麼讓鍋子變熱？', en: 'How does an induction stove heat a pot with no fire?' },
    scene: 'induction-stove',
    facts: [
      {
        focus: 'coil',
        source: INDUCTION_NSYSU,
        text: {
          little: { zh: '大人用的電磁爐裡，有線圈變出磁場。', en: "A grown-up's induction stove has a coil that makes magnetism." },
          middle: { zh: '玻璃面板下面有一圈銅線。電流流過，就做出一直變來變去的磁場。', en: 'Under the glass top sits a coil of copper wire. Electricity in it makes a magnetic field that keeps flipping.' },
          big: {
            zh: '面板下的銅線圈，通上很快來回變化的電流。它的磁場每秒來回兩萬次以上。線圈本身幾乎不會發熱。',
            en: 'A fast back-and-forth current flows in the copper coil under the top. Its magnetic field goes back and forth more than 20,000 times a second. The coil itself hardly gets hot.',
          },
        },
      },
      {
        focus: 'pot',
        source: INDUCTION_NOVA,
        text: {
          little: { zh: '磁場讓鍋子自己變熱。', en: 'The magnetism makes the pot heat itself up.' },
          middle: { zh: '磁場穿過鍋底，在鍋底做出很小的電流。電流在鍋子裡跑，鍋子就熱起來。', en: 'The field reaches into the base of the pot and makes tiny electric currents. As they flow, the pot gets hot.' },
          big: {
            zh: '磁場在鐵鍋底做出一圈一圈的小電流，叫做渦電流。鍋子的金屬擋住電流，電的能量就變成熱。所以是鍋子自己發熱，不是爐子把熱傳上去。',
            en: 'The field makes little swirling currents in the iron pot, called eddy currents. The metal resists them, so their energy turns into heat. The pot heats itself; the stove does not pass heat up.',
          },
        },
      },
      {
        focus: 'magnet',
        source: INDUCTION_BSMI,
        text: {
          little: { zh: '磁鐵吸得住的鍋子才會熱。', en: 'Only a pot a magnet sticks to gets hot.' },
          middle: { zh: '電磁爐只能用磁鐵吸得住的鍋子，像鐵鍋。鋁鍋放上去，不會直接變熱。', en: 'It works only with pots a magnet sticks to, like iron ones. An aluminium pan on it does not heat up directly.' },
          big: {
            zh: '只有鐵這種會被磁鐵吸住的金屬，才能被磁場加熱。鋁鍋放上去，不會直接變熱。所以大人會用磁鐵試一試，看鍋子能不能用。',
            en: 'Only metals a magnet sticks to, like iron, get heated by the field. An aluminium pan does not heat up directly. So grown-ups test a pot with a magnet first.',
          },
        },
      },
    ],
    deeper: {
      focus: 'pot',
      source: INDUCTION_NOVA,
      text: {
        zh: '電磁爐用的電，大約85%真的拿去加熱食物。瓦斯爐的火，大約只有32%的熱用在食物上。',
        en: 'About 85% of the electricity an induction stove uses goes into heating the food. A gas stove puts only about 32% of its heat into the food.',
      },
    },
    // The answer comes from INDUCTION_BSMI: 煮食後爐面仍有餘溫，為防燙傷…讓小孩遠離該設備.
    quiz: {
      tip: true,
      question: { zh: '大人剛煮完，電磁爐的面板可以摸嗎？', en: 'A grown-up has just finished cooking. Can you touch the stove top?' },
      answers: [
        { zh: '不行，面板還很燙', en: 'No, it is still hot' },
        { zh: '可以，它沒有火', en: 'Yes, it has no fire' },
      ],
      correct: 0,
    },
  },
  {
    id: 'thermos',
    category: 'kitchen',
    title: { zh: '保溫瓶為什麼能讓水一直熱熱的？', en: 'How does a thermos keep a drink hot?' },
    scene: 'thermos',
    facts: [
      {
        focus: 'vacuum',
        source: THERMOS_VAN,
        text: {
          little: { zh: '保溫瓶有兩層牆，中間是空的。', en: 'A thermos has two walls with nothing between them.' },
          middle: { zh: '保溫瓶有內外兩層牆，中間的空氣被抽走，叫做真空。沒有空氣，熱就很難跑出去。', en: 'A thermos has two walls with the air taken out between them, called a vacuum. With no air, heat can hardly get out.' },
          big: {
            zh: '熱可以靠空氣流動帶走，也可以靠東西互相碰觸傳過去。真空裡沒有空氣，也沒有東西可以傳熱。所以熱水的熱，很難穿過這一層。',
            en: 'Heat can travel by moving air, or by passing from one thing touching another. A vacuum has no air and nothing to pass heat along. So heat from the drink can hardly cross it.',
          },
        },
      },
      {
        focus: 'walls',
        source: THERMOS_VAN,
        text: {
          little: { zh: '兩層牆只在瓶口連在一起。', en: 'The two walls only touch at the top.' },
          middle: { zh: '兩層牆只在瓶口連在一起，其他地方都沒碰到。所以熱很難從牆傳出去。', en: 'The two walls are joined only at the neck and touch nowhere else. So very little heat can pass through them.' },
          big: {
            zh: '兩層牆如果碰在一起，熱就會從內牆傳到外牆。保溫瓶的兩層牆只在瓶口相連，其他地方隔著真空。所以熱很難從內牆走到外牆。',
            en: 'If the two walls touched, heat would pass from the inner wall to the outer one. In a thermos they are joined only at the neck, with a vacuum everywhere else. So heat struggles to get from the inside to the outside.',
          },
        },
      },
      {
        focus: 'shiny',
        source: THERMOS_VAN,
        text: {
          little: { zh: '亮亮的牆把熱擋回去。', en: 'Shiny walls bounce the heat back in.' },
          middle: { zh: '牆面亮晶晶的，像鏡子一樣。它把看不見的熱光反射回瓶子裡。', en: 'The walls are shiny, like a mirror. They reflect invisible heat rays back into the bottle.' },
          big: {
            zh: '熱的東西會放出看不見的紅外線，把熱帶走。保溫瓶的牆鍍上亮亮的材料，會把紅外線反射回去。亮亮的牆自己也很少放出紅外線。',
            en: 'Hot things give off invisible infrared light, which carries heat away. A thermos has shiny, coated walls that reflect it back. Shiny walls also give off very little infrared themselves.',
          },
        },
      },
    ],
    deeper: {
      focus: 'vacuum',
      source: THERMOS_VAN,
      text: {
        zh: '保溫瓶也能讓冰水一直冰冰的，因為它兩個方向的熱都擋。科學家也用這種雙層瓶，裝很冷的液態氮。',
        en: 'A thermos also keeps cold drinks cold, because it blocks heat going either way. Scientists use the same kind of flask to keep liquid nitrogen very cold.',
      },
    },
    quiz: {
      question: { zh: '保溫瓶的兩層牆中間有什麼？', en: 'What is between the two walls of a thermos?' },
      answers: [
        { zh: '幾乎什麼都沒有，是真空', en: 'Almost nothing: a vacuum' },
        { zh: '滿滿的熱水', en: 'Lots of hot water' },
      ],
      correct: 0,
    },
  },
  {
    id: 'pressure-cooker',
    category: 'kitchen',
    title: { zh: '壓力鍋為什麼煮得特別快？', en: 'Why does a pressure cooker cook so fast?' },
    scene: 'pressure-cooker',
    facts: [
      {
        focus: 'lid',
        source: PRESSURE_PSU,
        text: {
          little: { zh: '大人用的壓力鍋，蓋子鎖得緊緊的。', en: "A grown-up's pressure cooker has a lid that locks tight." },
          middle: { zh: '壓力鍋的蓋子會鎖緊。蒸氣跑不出去，鍋子裡的壓力就越來越大。', en: 'A pressure cooker has a lid that locks shut. The steam cannot get out, so the pressure inside builds up.' },
          big: {
            zh: '壓力鍋的蓋子會鎖住，上面的氣閥關起來後，蒸氣就出不去。水一直變成蒸氣，鍋裡擠滿了蒸氣。蒸氣越擠，壓力就越大。',
            en: 'The lid locks into place, and once its vent is closed, steam cannot escape. More and more water turns to steam, crowding the pot. The more crowded the steam, the higher the pressure.',
          },
        },
      },
      {
        focus: 'boil',
        source: PRESSURE_PSU,
        text: {
          little: { zh: '壓力大，水會比100°C更燙。', en: 'With more pressure, water gets hotter than 100 °C.' },
          middle: { zh: '壓力變大，水要超過100°C才會滾。水更燙，食物就熟得更快。', en: 'Under pressure, water must get hotter than 100 °C to boil. Hotter water cooks food faster.' },
          big: {
            zh: '在一般的鍋子裡，水到100°C就會滾，再加熱也不會更燙。壓力鍋裡壓力大，水可以熱到大約121°C。溫度更高，食物就熟得快很多。',
            en: 'In an open pot, water boils at 100 °C and gets no hotter. In a pressure cooker, it can reach about 121 °C. At that heat, food cooks in a fraction of the time.',
          },
        },
      },
      {
        focus: 'valve',
        source: PRESSURE_BSMI,
        text: {
          little: { zh: '鍋蓋上有一個小閥，會放出蒸氣。', en: 'A little valve on the lid lets steam out.' },
          middle: { zh: '鍋蓋上有洩氣閥和壓力指示器。指示器降下來，表示鍋裡沒有壓力了。', en: 'The lid has a valve to let steam out and a pressure pin. When the pin drops, the pressure is gone.' },
          big: {
            zh: '鍋蓋上有洩氣閥，可以讓多的蒸氣排出去。還有一個壓力指示器，有壓力時會升起來。等它降下來，大人才會打開鍋蓋。',
            en: 'A valve on the lid lets extra steam out. A pressure pin rises while there is pressure inside. Only after it drops does a grown-up open the lid.',
          },
        },
      },
    ],
    deeper: {
      focus: 'boil',
      source: BOILING_HYPERPHYSICS,
      text: {
        zh: '高山上氣壓比較低，水不到100°C就滾了，所以登山的人煮東西比較慢。壓力鍋正好相反：壓力變大，水更燙才滾。',
        en: 'High on a mountain, the air pressure is lower, so water boils below 100 °C and food takes longer to cook. A pressure cooker does the opposite: higher pressure, hotter boiling water.',
      },
    },
    // The answer comes from PRESSURE_BSMI: 應放置於…可避免小孩觸及之場所使用，以避免燙傷意外發生.
    quiz: {
      tip: true,
      question: { zh: '壓力鍋正在煮東西，小孩要怎麼做？', en: 'A pressure cooker is cooking. What should a child do?' },
      answers: [
        { zh: '離遠一點，有事請大人', en: 'Stay back and ask a grown-up' },
        { zh: '靠近看看蒸氣', en: 'Go close to watch the steam' },
      ],
      correct: 0,
    },
  },
  {
    id: 'air-fryer',
    category: 'kitchen',
    title: { zh: '氣炸鍋幾乎不用油，怎麼把東西變脆？', en: 'How does an air fryer make food crispy?' },
    scene: 'air-fryer',
    facts: [
      {
        focus: 'fan',
        source: AIRFRYER_NOVA,
        text: {
          little: { zh: '大人用的氣炸鍋裡，風扇吹著熱風。', en: "In a grown-up's air fryer, a fan blows hot air." },
          middle: { zh: '籃子上方有加熱器和風扇。風扇把熱空氣吹到食物的四周。', en: 'A heater and a fan sit above the basket. The fan blows hot air all around the food.' },
          big: {
            zh: '氣炸鍋裡沒有一鍋油，只有熱空氣。加熱器旁邊有一個風扇，把熱空氣在小小的空間裡吹得一直轉。熱空氣跑得越快，送到食物上的熱就越多。',
            en: 'There is no pot of oil inside, only hot air. A fan next to the heater whirls the hot air around the small space. The faster the air moves, the more heat reaches the food.',
          },
        },
      },
      {
        focus: 'water',
        source: AIRFRYER_NOVA,
        text: {
          little: { zh: '熱風把食物外面烘乾，就變脆了。', en: 'Hot air dries the outside, so the food gets crispy.' },
          middle: { zh: '食物外層有很多水。熱風讓這些水變成蒸氣跑走，外面就變得脆脆的。', en: 'The outside of food holds lots of water. Hot air turns it into steam, and the outside turns crispy.' },
          big: {
            zh: '食物變熱，裡面的水就會滾，變成蒸氣跑出去。外層的水變少，就變得乾乾脆脆的。科學家說，送進來的熱越多，食物就越脆。',
            en: 'As food heats up, the water in it boils and escapes as steam. With less water, the outside turns dry and crispy. A food scientist says more heat flow means crispier food.',
          },
        },
      },
      {
        focus: 'oil',
        source: AIRFRYER_NOVA,
        text: {
          little: { zh: '熱油傳熱比熱空氣快很多。', en: 'Hot oil passes on heat much faster than hot air.' },
          middle: { zh: '熱油傳熱比熱空氣快很多。所以油炸的東西，通常比氣炸的更脆。', en: 'Hot oil passes on heat much faster than hot air. So deep-fried food is usually crispier than air-fried food.' },
          big: {
            zh: '油炸時，熱油送到食物上的熱，大約是熱空氣的6倍。氣炸鍋為了安全，最高大約只到260°C。所以它很難炸得和油鍋一樣脆。',
            en: 'In deep-frying, hot oil gives food about six times as much heat as hot air can. For safety, an air fryer cannot get hotter than about 260 °C. So it cannot make food quite as crispy as oil.',
          },
        },
      },
    ],
    deeper: {
      focus: 'fan',
      source: AIRFRYER_NOVA,
      text: {
        zh: '一般烤箱裡的熱空氣，自己慢慢流動，送熱很少。加上風扇吹，送到食物上的熱可以多好幾十倍。',
        en: 'In an ordinary oven, hot air drifts slowly and carries little heat. A fan can make the heat reaching the food dozens of times greater.',
      },
    },
    // The answer comes from KITCHEN_BURNS_CHILDRENS: kids stay three feet away from hot surfaces.
    quiz: {
      tip: true,
      question: { zh: '氣炸鍋剛煮好，誰去拿出籃子？', en: 'The air fryer has just finished. Who takes out the basket?' },
      answers: [
        { zh: '大人，小孩站遠一點', en: 'A grown-up, while you stand back' },
        { zh: '我自己拿', en: 'I take it out myself' },
      ],
      correct: 0,
    },
  },
  {
    id: 'kitchen-knife',
    category: 'kitchen',
    title: { zh: '刀子為什麼切得動東西？', en: 'How does a knife cut?' },
    scene: 'kitchen-knife',
    facts: [
      {
        focus: 'wedge',
        source: KNIFE_NDSU,
        text: {
          little: { zh: '大人用的刀，刀刃像兩個斜坡靠在一起。', en: "A grown-up's knife blade is two ramps, back to back." },
          middle: { zh: '刀刃是一種簡單機械，叫做楔子。兩個斜坡背靠背，把東西往兩邊推開。', en: 'A knife blade is a simple machine called a wedge. Two ramps back to back push things apart.' },
          big: {
            zh: '把兩個斜坡背靠背放在一起，就是一個楔子。楔子往下壓，兩邊的斜面會把東西往旁邊推開。斧頭和刀子都是楔子。',
            en: 'Put two ramps back to back and you get a wedge. As a wedge pushes down, its sloping sides push the food apart. An axe and a knife are both wedges.',
          },
        },
      },
      {
        focus: 'edge',
        source: KNIFE_BBC,
        text: {
          little: { zh: '刀口很薄，壓下去的力很集中。', en: 'The thin edge makes the push very strong.' },
          middle: { zh: '刀口非常薄，碰到東西的地方很小。同樣的力集中在一條線上，壓力就變得很大。', en: 'The edge is very thin, so it touches only a tiny area. The same push on a tiny area makes a huge pressure.' },
          big: {
            zh: '用手掌壓奶油，奶油會被壓扁。改用手的側邊壓，碰到的面積小，壓力大，就比較容易壓進去。刀口就像一隻非常薄的手。',
            en: 'Press butter with your palm, and it squashes flat. Use the edge of your hand, and the smaller area means more pressure, so it slides in. A knife blade is like a very thin hand.',
          },
        },
      },
      {
        focus: 'tomato',
        source: KNIFE_BBC,
        text: {
          little: { zh: '利的刀切得整齊，鈍的刀會壓扁。', en: 'A sharp knife cuts cleanly, but a blunt one squashes.' },
          middle: { zh: '番茄是很多小小的細胞做的。利的刀只切開一排細胞，鈍的刀會壓扁一大片。', en: 'A tomato is made of tiny cells. A sharp knife splits one line of cells, but a blunt knife squashes a wide band.' },
          big: {
            zh: '番茄由許多細胞組成，每個細胞都有細胞壁。利的刀只切過一排細胞，把細胞壁裡的長長分子分開。鈍的刀卻會把下面一大片細胞壓爛。',
            en: 'A tomato is made of cells, each with a cell wall. A sharp knife cuts through a single line of cells, splitting the long molecules in their walls. A blunt knife crushes a wide band of cells beneath it.',
          },
        },
      },
    ],
    deeper: {
      focus: 'edge',
      source: KNIFE_BBC,
      text: {
        zh: '刀口越薄，刀子越利。黑曜石是一種天然的玻璃，磨出來的刀口可以只有三個原子寬。',
        en: 'The thinner the edge, the sharper the knife. Obsidian, a natural glass, can be sharpened to an edge just three atoms across.',
      },
    },
    // The answer comes from KNIFE_KIDSHEALTH: some kitchen tasks are for grown-ups; kids don't touch knives.
    quiz: {
      tip: true,
      question: { zh: '廚房裡的大菜刀，誰可以拿？', en: 'Who may pick up the big kitchen knife?' },
      answers: [
        { zh: '大人；想幫忙要先問大人', en: 'A grown-up; ask first if you want to help' },
        { zh: '誰都可以，拿來玩', en: 'Anyone, it is fun to play with' },
      ],
      correct: 0,
    },
  },
  {
    id: 'dissolving',
    category: 'kitchen',
    title: { zh: '糖跑到哪裡去了？', en: 'Where did the sugar go?' },
    scene: 'dissolving',
    facts: [
      {
        focus: 'pieces',
        source: DISSOLVE_SCIENCEWORLD,
        text: {
          little: { zh: '糖散成很小很小的碎片。', en: 'Sugar breaks into tiny, tiny pieces.' },
          middle: {
            zh: '糖在水裡散成很小的碎片，小到看不見。碎片散到整杯水裡。',
            en: 'In water, sugar breaks into pieces too tiny to see. The pieces spread all through the water.',
          },
          big: {
            zh: '糖放進水裡，會散成非常小的碎片。碎片散開到整杯水裡，這杯水就叫做溶液。這時候糖好像不見了，其實只是我們看不到。',
            en: 'In water, sugar breaks down into very tiny pieces. When they spread all through the water, we call it a solution. The sugar seems to disappear, but we just cannot see it.',
          },
        },
      },
      {
        focus: 'sweet',
        source: DISSOLVE_SCIENCEWORLD,
        text: {
          little: { zh: '糖還在水裡，所以水是甜的。', en: 'The sugar is still there, so the water tastes sweet.' },
          middle: {
            zh: '糖沒有不見，它還在水裡。所以喝一口，水是甜的。',
            en: 'The sugar has not gone away. It is still in the water, so a sip tastes sweet.',
          },
          big: {
            zh: '溶掉的糖一直都在水裡，所以糖水喝起來甜甜的。倒一點糖水在淺盤子裡，水會慢慢蒸發，可能要好幾天。水乾了以後，看看盤子上留下了什麼！',
            en: 'The dissolved sugar stays in the water, so sugar water tastes sweet. Pour a little into a shallow dish and the water slowly evaporates, which may take days. When it is dry, look at what is left on the dish!',
          },
        },
      },
      {
        focus: 'warm',
        source: DISSOLVE_RATE_UMES,
        text: {
          little: { zh: '攪一攪，糖溶得比較快。', en: 'Stirring helps sugar dissolve faster.' },
          middle: {
            zh: '糖在溫水裡，比在冷水裡溶得快。用湯匙攪一攪，糖也溶得比較快。',
            en: 'Sugar dissolves faster in warm water than in cold. Stirring with a spoon makes it faster too.',
          },
          big: {
            zh: '水變溫暖，水分子就動得比較快，更常、更用力地撞到糖。攪拌會一直把新的水帶到糖旁邊。試試看在冷水和溫的自來水裡各放一匙糖，看哪杯先溶完！',
            en: 'In warmer water, water molecules move faster and bump into the sugar more often and harder. Stirring keeps bringing fresh water to the sugar. Try a spoon of sugar in cold and in warm tap water, and see which dissolves first!',
          },
        },
      },
    ],
    deeper: {
      focus: 'warm',
      source: DISSOLVE_HOT_VAN,
      text: {
        zh: '水越熱，能溶進去的糖就越多。糖粒裡的糖分子黏得很緊，要拿到能量才跑得出來。水越熱，糖分子越容易拿到能量。',
        en: 'Hotter water can hold more dissolved sugar. Sugar molecules in a crystal stick together, and each needs some energy to break away. The hotter the water, the easier it is to get that energy.',
      },
    },
    quiz: {
      question: { zh: '糖溶在水裡以後，到哪裡去了？', en: 'Where does sugar go when it dissolves?' },
      answers: [
        { zh: '還在水裡，只是看不見', en: 'It is still in the water, too small to see' },
        { zh: '飛到天上去了', en: 'It flies up into the sky' },
        { zh: '變成了冰塊', en: 'It turns into ice' },
      ],
      correct: 0,
    },
  },
]
