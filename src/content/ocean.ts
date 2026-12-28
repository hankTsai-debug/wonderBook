import type { Topic } from './types.ts'

// 海浪 Waves (Hank, 2026-12-29). NOAA JetStream: wind makes waves; their size depends on wind strength,
// duration and fetch; swells travel thousands of miles unchanged in height. NOAA Ocean Exploration: waves
// are energy passing through water, which moves in circles; a shallow bottom slows the wave's lower part,
// the crest rises and comes crashing down.
const WAVES_JETSTREAM = 'https://www.noaa.gov/jetstream/ocean/waves'
const WAVES_OCEAN_EXPLORER = 'https://oceanexplorer.noaa.gov/facts/waves.html'
// The safety tip's answer comes from the NWS: "Only swim at a beach with lifeguards."
export const RIP_CURRENT_NWS = 'https://www.weather.gov/safety/ripcurrent'

// 皇帝企鵝, 威德爾海豹 and 磷蝦 moved here from 動物 (Hank, 2026-12-29), with their sources unchanged.
const PENGUIN = 'https://kids.nationalgeographic.com/animals/birds/facts/emperor-penguin'
const WEDDELL_SEAL = 'https://www.antarctica.gov.au/about-antarctica/animals/seals/weddell-seal/'
const PENGUIN_AAD = 'https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/'
const KRILL = 'https://www.antarctica.gov.au/about-antarctica/animals/krill/'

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
  {
    id: 'jellyfish',
    category: 'ocean',
    title: { zh: '水母', en: 'The jellyfish' },
    scene: 'jellyfish',
    facts: [
      {
        focus: 'water',
        source: 'https://oceanservice.noaa.gov/facts/jellyfish.html',
        text: {
          little: { zh: '水母的身體大多是水。', en: 'A jellyfish is mostly water.' },
          middle: { zh: '水母的身體大約有百分之九十五是水。離開海水，牠就變成軟軟的一團。', en: 'A jellyfish is about 95 percent water. Out of the sea, it becomes a soft blob.' },
          big: {
            zh: '水母的身體只有大約 5% 是固體，其他都是水。牠的身體有三層，中間那層像果凍一樣，又厚又有彈性。',
            en: 'Only about 5 percent of a jellyfish is solid; the rest is water. Its body has three layers, and the middle one is a thick, stretchy jelly.',
          },
        },
      },
      {
        focus: 'brain',
        source: 'https://oceanservice.noaa.gov/facts/jellyfish.html',
        text: {
          little: { zh: '水母沒有腦，也沒有心臟。', en: 'A jellyfish has no brain and no heart.' },
          middle: { zh: '水母沒有腦、沒有心臟，也沒有血。牠靠一張「神經網」感覺光和氣味。', en: 'Jellyfish have no brain, no heart and no blood. A simple nerve net lets them sense light and smell.' },
          big: {
            zh: '水母沒有腦、心臟，也沒有血。牠全身有一張簡單的神經網，讓牠聞得到氣味、感覺得到光，也能做出反應。',
            en: 'Jellyfish have no brain, no heart and no blood. A simple nerve net lets them smell, sense light and respond to things around them.',
          },
        },
      },
      {
        focus: 'tentacles',
        source: 'https://www.montereybayaquarium.org/animals/animals-a-to-z/sea-nettle',
        text: {
          little: { zh: '水母用觸手抓食物。', en: 'A jellyfish catches food with its tentacles.' },
          middle: { zh: '水母的觸手上有會螫人的細胞。小動物一碰到，就被抓住了。', en: 'A jellyfish’s tentacles have stinging cells. When small animals touch them, they get caught.' },
          big: {
            zh: '海刺水母拖著長長的觸手，捕捉漂在海裡的小動物。觸手上布滿刺細胞，一碰到獵物，就讓牠動不了，還會緊緊黏住。',
            en: 'A sea nettle hunts tiny drifting animals by trailing its long tentacles. They are covered with stinging cells, which stop the prey moving and stick tight.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tentacles',
      source: 'https://oceanservice.noaa.gov/facts/jellyfish.html',
      text: {
        zh: '水母的消化腔又當胃、又當腸子，而且只有一個開口。吃東西和排出廢物，都是用同一個洞！',
        en: 'A jellyfish’s simple gut works as both its stomach and its intestine. It has just one opening, so food goes in and waste comes out the same way!',
      },
    },
    quiz: {
      question: { zh: '水母的身體大多是什麼？', en: 'What is a jellyfish mostly made of?' },
      answers: [
        { zh: '水', en: 'Water' },
        { zh: '骨頭', en: 'Bones' },
      ],
      correct: 0,
    },
  },
  {
    id: 'clownfish',
    category: 'ocean',
    title: { zh: '小丑魚', en: 'The clownfish' },
    scene: 'clownfish',
    facts: [
      {
        focus: 'mucus',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/clownfish',
        text: {
          little: { zh: '小丑魚住在海葵裡。', en: 'A clownfish lives in a sea anemone.' },
          middle: { zh: '海葵的觸手會螫魚。小丑魚身上有一層黏液，所以不會被螫。', en: 'A sea anemone’s tentacles sting fish. A clownfish has a coat of slime, so it is not stung.' },
          big: {
            zh: '海葵會用有毒的觸手螫魚來吃。小丑魚皮膚上有一層黏液，保護牠不被螫。搬進去以前，牠會先輕輕碰觸手，慢慢適應。',
            en: 'Sea anemones sting fish and eat them. A layer of mucus on a clownfish’s skin protects it from the sting. Before moving in, it gently touches the tentacles to get used to them.',
          },
        },
      },
      {
        focus: 'partners',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/clownfish',
        text: {
          little: { zh: '小丑魚和海葵互相幫忙。', en: 'Clownfish and anemones help each other.' },
          middle: { zh: '海葵保護小丑魚。小丑魚幫海葵趕走入侵者，也幫牠清潔。', en: 'The anemone keeps the clownfish safe. The clownfish chases off intruders and cleans the anemone.' },
          big: {
            zh: '海葵給小丑魚一個安全的家，還有吃剩的食物。小丑魚就幫海葵趕走入侵者，也幫牠清掉身上的寄生蟲。',
            en: 'The anemone gives the clownfish safety and food scraps. In return, the clownfish drives off intruders and cleans its host, removing parasites.',
          },
        },
      },
      {
        focus: 'stripes',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/clownfish',
        text: {
          little: { zh: '小丑魚是橘色的，有白色條紋。', en: 'A clownfish is orange with white stripes.' },
          middle: { zh: '小丑魚是亮橘色的，身上有三條白色條紋。牠大約 11 公分長。', en: 'Clownfish are bright orange with three white bands. They grow to about 11 centimetres long.' },
          big: {
            zh: '最常見的公子小丑魚大約 11 公分長，亮橘色的身上有三條白色條紋。小丑魚一共至少有 30 種，大多住在印度洋、紅海和西太平洋的淺海。',
            en: 'The best-known clownfish, the clown anemonefish, grows to about 11 centimetres and is bright orange with three white bands. There are at least 30 kinds of clownfish, mostly in shallow parts of the Indian Ocean, Red Sea and western Pacific.',
          },
        },
      },
    ],
    deeper: {
      focus: 'partners',
      source: 'https://www.nationalgeographic.com/animals/fish/facts/clownfish',
      text: {
        zh: '小丑魚出生的時候，全部都是雄魚。一群小丑魚裡，只有一條會變成雌魚，當上這群的老大。',
        en: 'All clownfish are born male. They can change, but only to become the leading female of their group.',
      },
    },
    quiz: {
      question: { zh: '小丑魚為什麼不怕海葵螫？', en: 'Why don’t anemones sting clownfish?' },
      answers: [
        { zh: '身上有一層黏液', en: 'A layer of slime on its skin' },
        { zh: '牠游得很快', en: 'It swims very fast' },
      ],
      correct: 0,
    },
  },
  {
    id: 'dolphin',
    category: 'ocean',
    title: { zh: '海豚', en: 'The dolphin' },
    scene: 'dolphin',
    facts: [
      {
        focus: 'blowhole',
        source: 'https://oceanservice.noaa.gov/facts/dolphin.html',
        text: {
          little: { zh: '海豚用頭頂的洞呼吸。', en: 'A dolphin breathes through a hole on its head.' },
          middle: { zh: '海豚不是魚，是哺乳動物。牠用肺呼吸，頭頂的噴氣孔就像鼻子。', en: 'Dolphins are mammals, not fish. They breathe air with lungs, and the blowhole on top works like a nose.' },
          big: {
            zh: '海豚一直住在海裡，卻是哺乳動物，不是魚。魚用鰓呼吸，海豚卻用肺呼吸空氣，所以要常常游到海面換氣。頭頂的噴氣孔就是牠的「鼻子」。',
            en: 'Dolphins live in the sea all the time, but they are mammals, not fish. Fish breathe with gills, but dolphins breathe air with lungs, so they often come up for a breath. The blowhole on top of the head acts as a nose.',
          },
        },
      },
      {
        focus: 'sound',
        source: 'https://www.nationalgeographic.com/animals/mammals/facts/common-bottlenose-dolphin',
        text: {
          little: { zh: '海豚用聲音找食物。', en: 'Dolphins find food with sound.' },
          middle: { zh: '海豚會發出喀喀聲。聲音碰到魚會彈回來，海豚就知道魚在哪裡。', en: 'Dolphins make clicking sounds. The echoes bounce back from fish, showing the dolphin where they are.' },
          big: {
            zh: '海豚用「回聲定位」找獵物，一秒鐘最多可以發出 1,000 次喀喀聲。聲音碰到東西會彈回來，告訴海豚它在哪裡、多大、是什麼形狀。',
            en: 'Dolphins track prey with echolocation, making up to 1,000 clicks a second. The sounds bounce back off objects, telling the dolphin where they are, how big they are and what shape they are.',
          },
        },
      },
      {
        focus: 'pod',
        source: 'https://www.nationalgeographic.com/animals/mammals/facts/common-bottlenose-dolphin',
        text: {
          little: { zh: '海豚喜歡成群一起游。', en: 'Dolphins like to swim together in groups.' },
          middle: { zh: '海豚成群生活，用吱吱聲和口哨聲互相溝通。', en: 'Dolphins live in groups and talk to each other with squeaks and whistles.' },
          big: {
            zh: '瓶鼻海豚成群生活，用複雜的吱吱聲和口哨聲互相溝通。牠們游得很快，時速可以超過 29 公里。',
            en: 'Bottlenose dolphins live in groups and talk with a complex system of squeaks and whistles. They can swim faster than 29 kilometres an hour.',
          },
        },
      },
    ],
    deeper: {
      focus: 'blowhole',
      source: 'https://www.nationalgeographic.com/animals/mammals/facts/common-bottlenose-dolphin',
      text: {
        zh: '瓶鼻海豚很常浮上海面呼吸，大約一分鐘兩到三次。',
        en: 'Bottlenose dolphins come up to breathe often, about two or three times a minute.',
      },
    },
    quiz: {
      question: { zh: '海豚用什麼呼吸？', en: 'What does a dolphin breathe with?' },
      answers: [
        { zh: '肺', en: 'Lungs' },
        { zh: '鰓', en: 'Gills' },
      ],
      correct: 0,
    },
  },
  {
    id: 'seahorse',
    category: 'ocean',
    title: { zh: '海馬', en: 'The seahorse' },
    scene: 'seahorse',
    facts: [
      {
        focus: 'pouch',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/seahorses',
        text: {
          little: { zh: '海馬寶寶是爸爸生的！', en: 'Seahorse dads give birth to the babies!' },
          middle: { zh: '海馬媽媽把卵放進爸爸前面的育兒袋。爸爸照顧卵，再把寶寶生出來。', en: 'A mother seahorse puts her eggs into the father’s pouch. He looks after them and gives birth to the babies.' },
          big: {
            zh: '在海馬家族裡，懷孕的是爸爸。媽媽把卵放進爸爸的育兒袋，爸爸照顧牠們兩到四週，再生下寶寶。',
            en: 'In the seahorse family, it is the fathers that get pregnant. The mother puts her eggs into his brood pouch, and he carries the young for two to four weeks.',
          },
        },
      },
      {
        focus: 'tail',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/seahorses',
        text: {
          little: { zh: '海馬用尾巴抓住海草。', en: 'A seahorse holds on to seaweed with its tail.' },
          middle: { zh: '海馬的尾巴像一隻手，可以捲住海草，就不會被海水沖走。', en: 'A seahorse’s tail can grip like a hand. It holds on to seaweed so it does not drift away.' },
          big: {
            zh: '海馬的尾巴可以像手一樣抓住東西。牠用尾巴捲住海底的海草，不讓自己漂走。求偶的時候，兩隻海馬也會把尾巴勾在一起。',
            en: 'A seahorse’s tail can grip things, much like a hand. It holds on to seaweed on the seabed so it does not drift. When courting, two seahorses link tails.',
          },
        },
      },
      {
        focus: 'fin',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/seahorses',
        text: {
          little: { zh: '海馬游得很慢。', en: 'Seahorses swim slowly.' },
          middle: { zh: '海馬不太會游泳。牠背上的小鰭拍得很快，才能慢慢前進。', en: 'Seahorses are not good swimmers. A small fin on the back beats very fast to move them along.' },
          big: {
            zh: '海馬是直立著游泳的魚，游得不太好。牠靠背上的鰭快速拍動前進，一秒最多拍 70 次，再用胸前的小鰭控制方向。',
            en: 'Seahorses swim upright and are poor swimmers. A fin on the back beats up to 70 times a second to push them along, and tiny side fins steer.',
          },
        },
      },
    ],
    deeper: {
      focus: 'pouch',
      source: 'https://www.nationalgeographic.com/animals/fish/facts/seahorses',
      text: {
        zh: '有些海馬爸爸一次可以生下一千多隻寶寶。',
        en: 'Some seahorse fathers can give birth to more than a thousand babies at once.',
      },
    },
    quiz: {
      question: { zh: '誰把海馬寶寶生出來？', en: 'Who gives birth to seahorse babies?' },
      answers: [
        { zh: '爸爸', en: 'The father' },
        { zh: '媽媽', en: 'The mother' },
      ],
      correct: 0,
    },
  },
  {
    id: 'anglerfish',
    category: 'ocean',
    title: { zh: '深海鮟鱇魚', en: 'The deep-sea anglerfish' },
    scene: 'anglerfish',
    facts: [
      {
        focus: 'lure',
        source: 'https://www.mbari.org/animal/deep-sea-anglerfish/',
        text: {
          little: { zh: '鮟鱇魚媽媽頭上有一盞燈。', en: 'A mother anglerfish has a light on its head.' },
          middle: { zh: '雌的深海鮟鱇魚頭上有一根「釣竿」，尖端會發光。小魚和小蝦都會被光吸引過來。', en: 'A female deep-sea anglerfish has a “fishing rod” on its head with a glowing tip. Small fish and shrimp are drawn to the light.' },
          big: {
            zh: '雌的深海鮟鱇魚，背鰭的第一根刺變成了一根釣竿。尖端有一個小囊，裡面住著會發光的細菌。這個發光的誘餌，會把小魚和小蝦吸引過來。',
            en: 'In a female deep-sea anglerfish, the first ray of the back fin is shaped like a fishing rod. At its tip is a sac of glowing bacteria. This shining lure draws small fish and crustaceans closer.',
          },
        },
      },
      {
        focus: 'dark',
        source: 'https://www.mbari.org/animal/deep-sea-anglerfish/',
        text: {
          little: { zh: '深海鮟鱇魚住在很深很黑的海裡。', en: 'Deep-sea anglerfish live deep down in the dark sea.' },
          middle: { zh: '深海鮟鱇魚住在幾百到幾千公尺深的海裡。那裡很黑，食物也很少。', en: 'Deep-sea anglerfish live hundreds to thousands of metres down. It is dark there, and food is scarce.' },
          big: {
            zh: '深海鮟鱇魚住在約 300 到 4,000 公尺深的海裡，那裡很黑，食物也很少。牠的皮膚黑黑的，會吸收光線，讓牠藏在黑暗裡。',
            en: 'Deep-sea anglerfish live about 300 to 4,000 metres deep, where it is dark and food is scarce. Their dark skin soaks up light, which helps them hide.',
          },
        },
      },
      {
        focus: 'mouth',
        source: 'https://www.nationalgeographic.com/animals/fish/facts/anglerfish',
        text: {
          little: { zh: '深海鮟鱇魚的嘴巴好大！', en: 'A deep-sea anglerfish has a huge mouth!' },
          middle: { zh: '深海鮟鱇魚有很大的嘴巴和尖尖的牙齒。小魚游近，牠就一口咬住。', en: 'Anglerfish have huge mouths and sharp teeth. When prey comes close, they snap it up.' },
          big: {
            zh: '鮟鱇魚的頭很大，嘴巴像彎彎的月亮，裡面有尖尖的透明牙齒。牠的嘴巴和身體都很有彈性，可以吞下比自己大一倍的獵物。',
            en: 'Anglerfish have large heads and huge crescent-shaped mouths full of sharp, see-through teeth. Their mouths and bodies stretch so much that they can swallow prey twice their size.',
          },
        },
      },
    ],
    deeper: {
      focus: 'lure',
      source: 'https://oceanexplorer.noaa.gov/facts/bioluminescence.html',
      text: {
        zh: '在海面下 200 到 1,000 公尺深的海裡，大約八成的動物都會自己發光。這些光通常是藍色的，因為藍光在海水裡傳得最好。',
        en: 'Between 200 and 1,000 metres deep, about 80 percent of the animals make their own light. It is usually blue, because blue light travels best through water.',
      },
    },
    quiz: {
      question: { zh: '深海鮟鱇魚頭上的燈有什麼用？', en: 'What is the light on a deep-sea anglerfish’s head for?' },
      answers: [
        { zh: '把小魚吸引過來', en: 'To bring small fish close' },
        { zh: '幫牠看路', en: 'To light its way' },
      ],
      correct: 0,
    },
  },
  {
    id: 'waves',
    category: 'ocean',
    title: { zh: '海浪是怎麼來的？', en: 'Where do waves come from?' },
    scene: 'waves',
    facts: [
      {
        focus: 'wind',
        source: WAVES_JETSTREAM,
        text: {
          little: { zh: '風吹過海面，吹出了海浪。', en: 'Wind blowing over the sea makes waves.' },
          middle: {
            zh: '風吹過海面，會吹出海浪。風越強、吹得越久，浪就越大。',
            en: 'Wind blowing over the sea makes waves. The stronger the wind and the longer it blows, the bigger the waves.',
          },
          big: {
            zh: '風吹過海面，會吹出海浪。浪有多大，要看三件事：風有多強、吹了多久、吹過多長的海面。風越強、吹得越久、吹過的海面越長，浪就越大。',
            en: 'Wind blowing over the sea makes waves. Their size depends on three things: how strong the wind is, how long it blows, and how far it blows across the water.',
          },
        },
      },
      {
        focus: 'energy',
        source: WAVES_OCEAN_EXPLORER,
        text: {
          little: { zh: '浪往前走，水差不多留在原地。', en: 'A wave moves on, but the water stays.' },
          middle: {
            zh: '海浪是能量穿過海水。浮在海上的球，只會轉一個小圈圈，回到差不多的地方。',
            en: 'A wave is energy passing through the water. A floating ball just goes round in a small circle and stays near its place.',
          },
          big: {
            zh: '海浪其實是能量穿過海水，讓水繞著小圈圈轉。水自己沒有跑遠。海浪帶著跑過大海的，只有能量。',
            en: 'Waves are really energy passing through the water, making it turn in small circles. The water itself does not travel far. The only thing waves carry across the sea is energy.',
          },
        },
      },
      {
        focus: 'break',
        source: WAVES_OCEAN_EXPLORER,
        text: {
          little: { zh: '浪到了岸邊，會倒下來。', en: 'Near the beach, a wave tips over.' },
          middle: {
            zh: '靠近岸邊，海底變淺了。浪越變越高，最後倒下來。',
            en: 'Near the shore, the sea floor gets shallow. The wave grows taller and taller, then comes crashing down.',
          },
          big: {
            zh: '靠近岸邊，海底變淺，浪的下半部被拖慢、擠在一起，浪頭就被推得更高。最後浪頭站不穩，倒了下來。',
            en: 'Near the shore, the shallow sea floor slows the bottom of the wave and squeezes it, so the top is pushed higher. At last the top cannot stay up, and it comes crashing down.',
          },
        },
      },
    ],
    deeper: {
      focus: 'energy',
      source: WAVES_JETSTREAM,
      text: {
        zh: '有些海浪離開起風的地方以後，還會一直往前走，叫做湧浪。湧浪可以跑好幾千公里，高度幾乎不變。',
        en: 'Some waves keep going long after they leave the windy place where they began. These waves are called swells. Swells can travel thousands of kilometres and stay almost as tall.',
      },
    },
    // A safety tip, not a quiz: the facts don't teach it. The answer comes from RIP_CURRENT_NWS; CWA's 巨浪 Q&A
    // (https://www.cwa.gov.tw/V8/assets/pdf/LargeSurf_QA_zhtw.pdf) warns people off reefs and breakwaters in big waves.
    quiz: {
      question: { zh: '在海邊玩水，要在哪裡玩？', en: 'Where should you play in the sea?' },
      answers: [
        { zh: '有救生員看著的地方', en: 'Where a lifeguard is watching' },
        { zh: '浪很大的岩石上', en: 'On rocks with big waves' },
      ],
      correct: 0,
      tip: true,
    },
  },
  {
    id: 'penguin',
    category: 'ocean',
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
    deeper: {
      focus: 'egg',
      source: PENGUIN_AAD,
      text: {
        zh: '爸爸孵蛋時會擠在一起取暖，很冷時每平方公尺能擠進 10 隻。擠在一起最多能少流失一半的熱，中間最暖可到 24 度。牠們會輪流從吹風的外圍，走到溫暖的中間。',
        en: 'While keeping their eggs warm in very cold weather, the fathers huddle, up to 10 penguins in every square metre. Huddling cuts heat loss by up to half, and the inside can reach 24 °C. They take turns moving from the windy edge to the warm centre.',
      },
    },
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
    id: 'weddell-seal',
    category: 'ocean',
    title: { zh: '威德爾海豹', en: 'The Weddell seal' },
    scene: 'weddell-seal',
    facts: [
      {
        focus: 'home',
        source: WEDDELL_SEAL,
        text: {
          little: { zh: '威德爾海豹住在南極的海冰下。', en: 'Weddell seals live under the Antarctic sea ice.' },
          middle: { zh: '威德爾海豹是住在最南邊的哺乳動物。牠們大部分時間待在海冰下面。', en: 'Weddell seals are the mammals that live farthest south. They spend much of their time under the sea ice.' },
          big: { zh: '威德爾海豹是住在最南邊的哺乳動物。大人大約 3 公尺長，重 400 到 500 公斤。牠們會爬上冰面休息，也在冰上生寶寶。', en: 'Weddell seals are the mammals that live farthest south. Adults are about 3 metres long and weigh 400 to 500 kilograms. They climb onto the ice to rest and to have their pups.' },
        },
      },
      {
        focus: 'holes',
        source: WEDDELL_SEAL,
        text: {
          little: { zh: '海豹用牙齒在冰上磨出洞。', en: 'Seals use their teeth to scrape holes in the ice.' },
          middle: { zh: '海豹要呼吸空氣，可是冬天海面會結冰。牠用牙齒把冰磨開，留一個呼吸洞。', en: 'Seals breathe air, but the sea freezes over in winter. A Weddell seal scrapes the ice with its teeth to keep a breathing hole open.' },
          big: { zh: '冬天時，冰上的裂縫都結冰了。威德爾海豹用前面的牙齒把新冰磨開，保持呼吸洞。磨久了，牙齒會越來越短。', en: 'In winter, the cracks in the ice freeze over. Weddell seals scrape the new ice with their front teeth to keep breathing holes open. Over time, this wears their teeth down.' },
        },
      },
      {
        focus: 'dive',
        source: WEDDELL_SEAL,
        text: {
          little: { zh: '海豹可以在水裡待很久。', en: 'Weddell seals can stay underwater a long time.' },
          middle: { zh: '威德爾海豹很會潛水。牠可以在水下待 45 分鐘。', en: 'Weddell seals are great divers. They can stay underwater for up to 45 minutes.' },
          big: { zh: '威德爾海豹可以在水下待 45 分鐘，潛到 720 公尺深。牠們吃魚、魷魚和章魚。在黑暗的冬天，牠們還是找得到呼吸洞！', en: 'Weddell seals can stay underwater for up to 45 minutes and dive 720 metres deep. They eat fish, squid and octopus. Even in the dark winter, they find their way back to their breathing holes!' },
        },
      },
    ],
    deeper: {
      focus: 'home',
      source: WEDDELL_SEAL,
      text: {
        zh: '威德爾海豹寶寶出生時重 25 到 30 公斤。媽媽照顧牠 6 個星期，牠就長到 110 到 140 公斤。寶寶才 1 週大，就開始學游泳了。',
        en: 'A Weddell seal pup weighs 25 to 30 kilograms at birth. After 6 weeks of its mother\'s care, it has grown to 110 to 140 kilograms. Pups start learning to swim at just one week old.',
      },
    },
    quiz: {
      question: { zh: '威德爾海豹用什麼把冰打開？', en: 'What does a Weddell seal use to open the ice?' },
      answers: [
        { zh: '牙齒', en: 'Its teeth' },
        { zh: '尾巴', en: 'Its tail' },
      ],
      correct: 0,
    },
  },
  {
    id: 'krill',
    category: 'ocean',
    title: { zh: '南極磷蝦', en: 'Antarctic krill' },
    scene: 'krill',
    facts: [
      {
        focus: 'body',
        source: KRILL,
        text: {
          little: { zh: '磷蝦是小小的、像蝦子的動物。', en: 'Krill are tiny animals that look like shrimp.' },
          middle: { zh: '南極磷蝦大約 6 公分長，看起來像小蝦子。牠的身體幾乎是透明的，帶一點紅色。', en: 'Antarctic krill are about 6 centimetres long and look like small prawns. Their bodies are almost see-through, with a red tinge.' },
          big: { zh: '南極磷蝦大約 6 公分長，看起來像小蝦子。身體幾乎透明，帶一點紅色，還有大大的黑眼睛。吃了很多海裡的小植物後，肚子常常是綠色的！', en: 'Antarctic krill are about 6 centimetres long and look like small prawns. They are almost see-through, with a red tinge and large black eyes. After eating lots of tiny ocean plants, their gut often looks green!' },
        },
      },
      {
        focus: 'swarm',
        source: KRILL,
        text: {
          little: { zh: '磷蝦會一大群一起游。', en: 'Krill swim together in huge groups.' },
          middle: { zh: '磷蝦會聚成很大的一群。多到可以把海水染成紅棕色！', en: 'Krill gather in huge swarms. There can be so many that they turn the sea reddish-brown!' },
          big: { zh: '南極磷蝦會聚成很大的一群。在一立方公尺的海水裡，最多可以有 3 萬隻！南極海裡的磷蝦，加起來大約重 4 億公噸。', en: 'Antarctic krill gather in huge swarms. One cubic metre of sea can hold up to 30,000 of them! Together, the krill in the Southern Ocean weigh about 400 million tonnes.' },
        },
      },
      {
        focus: 'food',
        source: KRILL,
        text: {
          little: { zh: '很多南極動物都吃磷蝦。', en: 'Many Antarctic animals eat krill.' },
          middle: { zh: '磷蝦吃海裡很小的植物。海豹、鯨魚和海鳥，都要靠磷蝦生活。', en: 'Krill eat tiny ocean plants. Seals, whales and seabirds all depend on krill.' },
          big: { zh: '磷蝦吃海裡很小的植物，冬天也吃海冰下面的藻類。南極大部分的大型動物，像海豹、鯨魚、海鳥和魷魚，都要靠磷蝦生活。所以磷蝦是南極很重要的食物。', en: 'Krill eat tiny ocean plants, and in winter they eat algae under the sea ice. Most large Antarctic animals, like seals, whales, seabirds and squid, depend on krill. That makes krill a key food in Antarctica.' },
        },
      },
    ],
    deeper: {
      focus: 'food',
      source: KRILL,
      text: {
        zh: '南極的冬天食物很少，但磷蝦能撐大約 200 天不吃東西。牠們會一次次脫殼讓身體變小，把自己身體裡的蛋白質當成燃料。',
        en: 'In the Antarctic winter, food is scarce, but krill can survive about 200 days without eating. They moult and shrink their bodies, using their own body protein as fuel.',
      },
    },
    quiz: {
      question: { zh: '一大群磷蝦可以把海水變成什麼顏色？', en: 'What colour can a huge krill swarm turn the sea?' },
      answers: [
        { zh: '紅棕色', en: 'Reddish-brown' },
        { zh: '紫色', en: 'Purple' },
      ],
      correct: 0,
    },
  },
]
