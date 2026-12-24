import type { Topic } from './types.ts'

export const TOPICS: Topic[] = [
  {
    id: 'blue-whale',
    category: 'ocean',
    title: { zh: '藍鯨', en: 'The blue whale' },
    scene: 'blue-whale',
    facts: [
      {
        focus: 'size',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨是最大的動物！', en: 'The blue whale is the biggest animal!' },
          middle: { zh: '藍鯨是地球上最大的動物，最長可以長到大約 33 公尺。', en: 'The blue whale is the largest animal on Earth. It can grow up to about 33 metres (110 feet) long.' },
          big: {
            zh: '藍鯨是地球上最大的動物，最長大約 33 公尺。最重的藍鯨，大約有 15 萬公斤。',
            en: 'The blue whale is the largest animal on Earth, up to about 33 metres long. The heaviest can weigh about 150,000 kilograms (330,000 pounds).',
          },
        },
      },
      {
        focus: 'mammal',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨不是魚喔！', en: 'A blue whale is not a fish!' },
          middle: { zh: '藍鯨住在海裡，但牠不是魚，是哺乳動物。', en: 'Blue whales live in the sea, but they are not fish. They are mammals.' },
          big: {
            zh: '藍鯨住在海裡，但科學家把牠分在「哺乳綱」，不是魚類。',
            en: 'Blue whales live in the sea, but scientists place them in the class Mammalia, not with the fish.',
          },
        },
      },
      {
        focus: 'food',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨吃很小很小的磷蝦。', en: 'Blue whales eat tiny krill.' },
          middle: { zh: '藍鯨幾乎只吃很小的磷蝦。', en: 'Blue whales eat almost nothing but tiny krill.' },
          big: {
            zh: '藍鯨幾乎只吃磷蝦。牠吞進海水，再用像篩子的鯨鬚把磷蝦留下來。最大的藍鯨一天可以吃大約 6 噸。',
            en: 'Blue whales eat almost only krill. They gulp sea water and keep the krill with baleen plates that work like a sieve. The biggest can eat up to 6 tons a day.',
          },
        },
      },
    ],
    deeper: {
      focus: 'size',
      source: 'https://www.fisheries.noaa.gov/species/blue-whale',
      text: {
        zh: '藍鯨是地球上最大聲的動物之一，會發出一連串低沉的叫聲。在合適的海水裡，大約 1,600 公里外的鯨魚，也可能聽得到牠的聲音。',
        en: 'Blue whales are among the loudest animals on the planet, with pulses, groans and moans. In the right conditions, other whales may hear them up to about 1,600 kilometres away.',
      },
    },
    quiz: {
      question: { zh: '藍鯨是魚嗎？', en: 'Is a blue whale a fish?' },
      answers: [
        { zh: '是魚', en: 'Yes, a fish' },
        { zh: '是哺乳動物', en: 'No, a mammal' },
      ],
      correct: 1,
    },
  },
  {
    id: 'octopus',
    category: 'ocean',
    title: { zh: '章魚', en: 'The octopus' },
    scene: 'octopus',
    facts: [
      {
        focus: 'arms',
        source: 'https://www.fisheries.noaa.gov/science-blog/view-inside-kodiak-lab-aquarium-post-4',
        text: {
          little: { zh: '章魚有八隻手臂。', en: 'An octopus has eight arms.' },
          middle: { zh: '章魚有八隻手臂，手臂上有很多吸盤。吸盤可以聞，也可以摸。', en: 'An octopus has eight arms with many suckers. The suckers help it smell and touch.' },
          big: {
            zh: '章魚的八隻手臂上都有吸盤。北太平洋巨型章魚，每隻手臂最多有 240 個吸盤。每隻手臂還有一個小小的腦，所以共有九個腦。',
            en: 'All eight arms of an octopus have suckers. A giant Pacific octopus can have up to 240 on each arm. Each arm has its own small brain, so it has nine brains.',
          },
        },
      },
      {
        focus: 'hearts',
        source: 'https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html',
        text: {
          little: { zh: '章魚有三顆心臟！', en: 'An octopus has three hearts!' },
          middle: { zh: '章魚有三顆心臟。兩顆把血送到鰓，一顆送到全身。', en: 'An octopus has three hearts. Two pump blood to the gills, and one pumps it to the body.' },
          big: {
            zh: '章魚有三顆心臟。兩顆把血送到鰓，讓章魚吸到氧氣。第三顆再把帶著氧氣的血，送到身體其他地方。',
            en: 'An octopus has three hearts. Two pump blood to the gills, where it picks up oxygen. The third sends that blood to the rest of the body.',
          },
        },
      },
      {
        focus: 'color',
        source: 'https://www.fisheries.noaa.gov/science-blog/view-inside-kodiak-lab-aquarium-post-4',
        text: {
          little: { zh: '章魚會變換顏色。', en: 'An octopus can change its colour.' },
          middle: { zh: '章魚可以很快變換顏色，躲起來不被發現。', en: 'An octopus can change colour fast. This helps it hide.' },
          big: {
            zh: '章魚可以很快變換顏色。牠用顏色躲藏、和別的章魚溝通，也用來警告敵人。',
            en: 'An octopus can change colour quickly. It uses colour to hide, to talk to other octopuses, and to warn predators.',
          },
        },
      },
    ],
    deeper: {
      focus: 'arms',
      source: 'https://www.fisheries.noaa.gov/science-blog/view-inside-kodiak-lab-aquarium-post-4',
      text: {
        zh: '章魚的吸盤不只會吸住東西，也是很重要的感覺器官。吸盤讓章魚的嗅覺和觸覺都很靈敏。這幫助牠在海裡找到螺、螃蟹和魚來吃。',
        en: 'An octopus’s suckers do more than grip; they are important sense organs. They give the octopus a sharp sense of smell and touch. This helps it find snails, crabs and fish to eat.',
      },
    },
    quiz: {
      question: { zh: '章魚有幾顆心臟？', en: 'How many hearts does an octopus have?' },
      answers: [
        { zh: '一顆', en: 'One' },
        { zh: '三顆', en: 'Three' },
      ],
      correct: 1,
    },
  },
  {
    id: 'coral-reef',
    category: 'ocean',
    title: { zh: '珊瑚礁', en: 'Coral reefs' },
    scene: 'coral-reef',
    facts: [
      {
        focus: 'polyps',
        source: 'https://oceanservice.noaa.gov/facts/coral.html',
        text: {
          little: { zh: '珊瑚是動物，不是植物。', en: 'Corals are animals, not plants.' },
          middle: { zh: '珊瑚是動物。一塊珊瑚由很多小小的珊瑚蟲組成。', en: 'Corals are animals. One coral is made of many tiny animals called polyps.' },
          big: {
            zh: '大多數珊瑚由數百到數千隻小小的珊瑚蟲組成。珊瑚蟲不會自己做食物，所以是動物。牠們用小觸手從水裡抓食物。',
            en: 'Most corals are made of hundreds to thousands of tiny polyps. Polyps cannot make their own food, so they are animals. They catch food with tiny tentacle-like arms.',
          },
        },
      },
      {
        focus: 'algae',
        source: 'https://oceanservice.noaa.gov/facts/coral.html',
        text: {
          little: { zh: '珊瑚身體裡住著小小的藻類。', en: 'Tiny algae live inside corals.' },
          middle: { zh: '很小的藻類住在珊瑚身體裡，會做出養分分給珊瑚。', en: 'Tiny algae live inside corals. They make food that helps the coral grow.' },
          big: {
            zh: '藻類住在珊瑚身體裡，會做出珊瑚長大需要的養分。水溫改變太多時，珊瑚會趕走藻類，變得全白。',
            en: 'Algae live inside corals and make food the coral needs to grow. When the water temperature changes too much, corals push out the algae and turn white.',
          },
        },
      },
      {
        focus: 'reef',
        source: 'https://oceanservice.noaa.gov/facts/coral.html',
        text: {
          little: { zh: '珊瑚會做出硬硬的骨骼。', en: 'Corals build hard skeletons.' },
          middle: { zh: '每隻珊瑚蟲會做出石灰石骨骼。很多骨骼堆起來，變成珊瑚礁。', en: 'Each polyp makes a hard limestone skeleton. Over time, many skeletons build up into a coral reef.' },
          big: {
            zh: '珊瑚蟲做出石灰石骨骼，一代一代慢慢堆成珊瑚礁。珊瑚礁是地球上由生物建造的最大結構。',
            en: 'Polyps make limestone skeletons that slowly build up into reefs over time. Coral reefs are the largest structures made by living things on Earth.',
          },
        },
      },
    ],
    deeper: {
      focus: 'reef',
      source: 'https://oceanservice.noaa.gov/education/tutorial_corals/coral04_reefs.html',
      text: {
        zh: '圓圓大塊的珊瑚，一年只長 0.3 到 2 公分。分枝狀的珊瑚長得快一點，一年最多大約 10 公分。所以一片珊瑚礁，最久可能要花一萬年才會長成。',
        en: 'Big rounded corals grow only 0.3 to 2 centimetres a year. Branching corals grow faster, up to about 10 centimetres a year. So a coral reef can take up to 10,000 years to form.',
      },
    },
    quiz: {
      question: { zh: '珊瑚是什麼？', en: 'What is a coral?' },
      answers: [
        { zh: '植物', en: 'A plant' },
        { zh: '動物', en: 'An animal' },
      ],
      correct: 1,
    },
  },
  {
    id: 'sea-turtle',
    category: 'ocean',
    title: { zh: '海龜', en: 'Sea turtles' },
    scene: 'sea-turtle',
    facts: [
      {
        focus: 'breath',
        source: 'https://www.fisheries.noaa.gov/species/green-turtle',
        text: {
          little: { zh: '海龜要浮上水面呼吸空氣。', en: 'Sea turtles swim up to breathe air.' },
          middle: { zh: '海龜是爬行動物，要浮上水面呼吸。', en: 'Sea turtles are reptiles. They must come up to the surface to breathe.' },
          big: {
            zh: '綠蠵龜和所有海龜一樣，都是爬行動物。牠們住在海裡，但一定要浮上水面呼吸。',
            en: 'Green turtles, like all sea turtles, are reptiles. They live in the sea, but they must come up to the surface to breathe.',
          },
        },
      },
      {
        focus: 'food',
        source: 'https://www.fisheries.noaa.gov/species/green-turtle',
        text: {
          little: { zh: '綠蠵龜吃海草和藻類。', en: 'Green turtles eat seagrass and algae.' },
          middle: { zh: '綠蠵龜是唯一草食性的海龜，主要吃海草和藻類。', en: 'The green turtle is the only plant-eating sea turtle. It eats mostly seagrass and algae.' },
          big: {
            zh: '綠蠵龜是唯一草食性的海龜，主要吃海草和藻類。牠的名字來自身上綠色的脂肪，不是殼的顏色。',
            en: 'The green turtle is the only herbivore among sea turtles, eating mostly seagrass and algae. Its name comes from its green fat, not its shell.',
          },
        },
      },
      {
        focus: 'nest',
        source: 'https://www.fisheries.noaa.gov/species/green-turtle',
        text: {
          little: { zh: '海龜媽媽在沙灘上生蛋。', en: 'Mother sea turtles lay eggs on sandy beaches.' },
          middle: { zh: '海龜媽媽會上岸到沙灘生蛋，通常回到牠出生的地方附近。', en: 'Mother sea turtles come onto sandy beaches to lay eggs. They usually return near where they hatched.' },
          big: {
            zh: '海龜媽媽很會認路，通常會回到牠出生的海灘附近生蛋。綠蠵龜在吃東西的地方和生蛋的海灘之間來回，單程可達數千公里。',
            en: 'Mother sea turtles are great navigators and usually return near the beach where they hatched. Green turtles may swim thousands of kilometres each way between feeding areas and nesting beaches.',
          },
        },
      },
    ],
    deeper: {
      focus: 'nest',
      source: 'https://www.fisheries.noaa.gov/species/green-turtle',
      text: {
        zh: '綠蠵龜一窩大約會生 110 顆蛋。蛋在溫暖的沙子裡過了大約兩個月，小海龜就孵出來了。牠們會朝著最亮的天邊爬，那通常就是大海的方向。',
        en: 'A green turtle lays about 110 eggs in each nest. After about two months in the warm sand, the babies hatch. They crawl towards the brightest horizon, which is usually over the sea.',
      },
    },
    quiz: {
      question: { zh: '海龜要去哪裡呼吸？', en: 'Where do sea turtles go to breathe?' },
      answers: [
        { zh: '浮上水面', en: 'Up to the surface' },
        { zh: '躲到海底', en: 'Down to the sea floor' },
      ],
      correct: 0,
    },
  },
  {
    id: 'shark',
    category: 'ocean',
    title: { zh: '大白鯊', en: 'The white shark' },
    scene: 'shark',
    facts: [
      {
        focus: 'belly',
        source: 'https://www.fisheries.noaa.gov/species/white-shark',
        text: {
          little: { zh: '大白鯊的肚子是白色的。', en: 'A white shark has a white belly.' },
          middle: { zh: '大白鯊的名字來自白色的肚子。牠的背是深灰色或棕色。', en: 'The white shark is named for its white belly. Its back is dark grey to brown.' },
          big: {
            zh: '大白鯊的名字來自白色的肚子，背部則是深灰到棕色。牠的身體像魚雷，尾巴像彎彎的月亮。',
            en: 'White sharks are named for their white underside, which stands out against a dark grey to brown back. Their body is shaped like a torpedo, with a crescent-shaped tail.',
          },
        },
      },
      {
        focus: 'size',
        source: 'https://www.fisheries.noaa.gov/species/white-shark',
        text: {
          little: { zh: '大白鯊可以長到大約 6 公尺。', en: 'A white shark can grow to about 6 metres long.' },
          middle: { zh: '大白鯊剛出生大約 1.2 公尺，長大後大約 6 公尺。', en: 'A newborn white shark is about 1.2 metres long. An adult can reach about 6 metres.' },
          big: {
            zh: '大白鯊長得很慢，出生時大約 1.2 公尺，長大後大約 6 公尺。牠可以重超過 1,800 公斤，可能活 70 年以上。',
            en: 'White sharks grow slowly: about 1.2 metres at birth and about 6 metres as adults. They can weigh more than 1,800 kilograms and may live over 70 years.',
          },
        },
      },
      {
        focus: 'teeth',
        source: 'https://www.fisheries.noaa.gov/species/white-shark',
        text: {
          little: { zh: '大白鯊有三角形的牙齒。', en: 'White sharks have triangle-shaped teeth.' },
          middle: { zh: '大白鯊的牙齒是三角形，邊緣像鋸子一樣。', en: 'White shark teeth are wide triangles. Their edges are jagged like a saw.' },
          big: {
            zh: '大白鯊的牙齒又寬又呈三角形，邊緣像鋸齒。下排的牙齒通常比上排的窄。',
            en: 'White sharks have broad, triangle-shaped teeth with saw-like edges. The teeth in the lower jaw are usually narrower than the top ones.',
          },
        },
      },
    ],
    deeper: {
      focus: 'size',
      source: 'https://www.fisheries.noaa.gov/species/white-shark',
      text: {
        zh: '大白鯊有一部分是溫血的，身體可以比四周的海水暖。所以在比較冷的海裡，冷血動物的動作會變慢，牠還是能快速捕食。',
        en: 'White sharks are partly warm-blooded, so their bodies stay warmer than the water around them. In cooler seas, where cold-blooded animals slow down, they can still hunt fast.',
      },
    },
    quiz: {
      question: { zh: '大白鯊的名字從哪裡來？', en: 'Where does the white shark get its name?' },
      answers: [
        { zh: '白色的肚子', en: 'Its white belly' },
        { zh: '白色的牙齒', en: 'Its white teeth' },
      ],
      correct: 0,
    },
  },
]
