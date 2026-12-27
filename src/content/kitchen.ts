import type { Topic } from './types.ts'

// 廚房 Kitchen (Hank, 2026-12-27): how kitchen tools work, the science inside them, not recipes.
// 冰箱 and 微波爐 moved here from 生活科技, unchanged. Hot, sharp and gas tools are explained but never
// shown being used by a child; each has an "ask a grown-up" safety question (tip).
const FRIDGE_PSU = 'https://courses.ems.psu.edu/egee102/node/2402'
const FRIDGE_FDA = 'https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely'
const MICROWAVE_FDA = 'https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-oven-radiation'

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
]
