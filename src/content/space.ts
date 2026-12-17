import type { Topic } from './types.ts'

const ROCKET_PRINCIPLES = 'https://www.grc.nasa.gov/WWW/K-12/TRC/Rockets/rocket_principles.html'
const PRACTICAL_ROCKETRY = 'https://www.grc.nasa.gov/WWW/K-12/TRC/Rockets/practical_rocketry.html'
const TRITON_TASA = 'https://www.tasa.org.tw/zh-TW/missions/detail/TRITON'

export const TOPICS: Topic[] = [
  {
    id: 'solar-system',
    category: 'space',
    title: { zh: '太陽和行星', en: 'The Sun and the planets' },
    scene: 'solar-system',
    facts: [
      {
        focus: 'sun',
        source: 'https://science.nasa.gov/sun/facts/',
        text: {
          little: { zh: '太陽比地球大很多很多。', en: 'The Sun is much, much bigger than Earth.' },
          middle: { zh: '太陽好大！裡面可以放進大約 130 萬個地球。', en: 'The Sun is huge. About 1.3 million Earths could fit inside it.' },
          big: {
            zh: '太陽裡面可以放進大約 130 萬個地球。要超過 33 萬個地球，才會和太陽一樣重。',
            en: 'About 1.3 million Earths could fit inside the Sun. It would take more than 330,000 Earths to weigh as much as the Sun.',
          },
        },
      },
      {
        focus: 'earth',
        source: 'https://science.nasa.gov/earth/facts/',
        text: {
          little: { zh: '地球一直繞著太陽轉圈圈。', en: 'Earth keeps going around the Sun.' },
          middle: { zh: '地球繞太陽一圈，大約要 365 天，也就是一年。', en: 'Earth takes about 365 days, one year, to go around the Sun.' },
          big: {
            zh: '地球繞太陽一圈，其實要 365 天又四分之一天。月曆一年只算 365 天，所以會在閏年多加一天。',
            en: 'Earth really takes 365 and a quarter days to go around the Sun. Our calendar counts 365 days, so a leap year adds an extra day.',
          },
        },
      },
      {
        focus: 'mercury',
        source: 'https://science.nasa.gov/mercury/facts/',
        text: {
          little: { zh: '水星離太陽最近。', en: 'Mercury is the closest planet to the Sun.' },
          middle: { zh: '水星是離太陽最近的行星，也是最小的行星。', en: 'Mercury is the planet closest to the Sun. It is also the smallest planet.' },
          big: {
            zh: '水星是最小、也離太陽最近的行星。它跑得最快，繞太陽一圈只要 88 天。',
            en: 'Mercury is the smallest planet and the closest to the Sun. It is the fastest planet, going around the Sun every 88 days.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '地球繞太陽一圈要多久？', en: 'How long does Earth take to go around the Sun?' },
      answers: [
        { zh: '一天', en: 'One day' },
        { zh: '一年', en: 'One year' },
      ],
      correct: 1,
    },
  },
  {
    id: 'the-moon',
    category: 'space',
    title: { zh: '月亮', en: 'The Moon' },
    scene: 'the-moon',
    facts: [
      {
        focus: 'light',
        source: 'https://spaceplace.nasa.gov/all-about-the-moon/en/',
        text: {
          little: { zh: '月亮自己不會發光。', en: 'The Moon does not make its own light.' },
          middle: { zh: '月亮自己不會發光。我們看到的月光，其實是太陽的光。', en: 'The Moon does not make its own light. Moonlight is really sunlight bouncing off it.' },
          big: {
            zh: '月亮不會自己發光，它只是反射太陽的光。月亮繞著地球走，我們看到被照亮的部分一直在變。所以月亮看起來好像會變形狀。',
            en: 'The Moon does not shine with its own light; it reflects sunlight. As it travels around Earth, we see different parts of it lit up. That is why its shape seems to change.',
          },
        },
      },
      {
        focus: 'craters',
        source: 'https://spaceplace.nasa.gov/all-about-the-moon/en/',
        text: {
          little: { zh: '月亮上有好多坑洞。', en: 'The Moon is covered with craters.' },
          middle: { zh: '月亮上到處都是坑洞。它們是小行星和彗星撞出來的。', en: 'The Moon is covered with craters. Asteroids and comets crashed into it and made them.' },
          big: {
            zh: '小行星、彗星和流星體撞上月亮，留下很多坑洞。月亮上沒有風，也沒有空氣，坑洞不會被抹平。所以新的和舊的坑洞都還留著。',
            en: 'Asteroids, comets and meteoroids crashed into the Moon and left craters. There is no wind or air to wipe them away. So old and new craters are all still there.',
          },
        },
      },
      {
        focus: 'astronaut',
        source: 'https://spaceplace.nasa.gov/all-about-the-moon/en/',
        text: {
          little: { zh: '有人在月亮上走過路！', en: 'People have walked on the Moon!' },
          middle: { zh: '1969 年，太空人第一次踏上月亮。到現在一共有 12 個人走過月亮。', en: 'In 1969, astronauts first walked on the Moon. So far, 12 people have walked there.' },
          big: {
            zh: '1969 年，阿姆斯壯和艾德林最先踏上月亮。後來又有 10 位美國太空人上去過。月亮的重力只有地球的大約六分之一。',
            en: 'In 1969, Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon. Ten more American astronauts followed them. The Moon has only about one-sixth of Earth’s gravity.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '月亮的光是從哪裡來的？', en: 'Where does moonlight come from?' },
      answers: [
        { zh: '月亮自己發光', en: 'The Moon makes it' },
        { zh: '太陽的光', en: 'The Sun' },
      ],
      correct: 1,
    },
  },
  {
    id: 'mars',
    category: 'space',
    title: { zh: '火星', en: 'Mars' },
    scene: 'mars',
    facts: [
      {
        focus: 'dust',
        source: 'https://science.nasa.gov/mars/facts/',
        text: {
          little: { zh: '火星被叫做紅色星球。', en: 'Mars is called the Red Planet.' },
          middle: { zh: '火星被叫做「紅色星球」。因為它的土裡有鐵，鐵生鏽了。', en: 'Mars is called the Red Planet. Iron in its dirt has rusted, so it looks red.' },
          big: {
            zh: '火星常被叫做「紅色星球」。岩石、土和灰塵裡的鐵生鏽了，看起來就紅紅的。風把灰塵吹上天，所以從遠處看，火星大多是紅色。',
            en: 'Mars is often called the Red Planet. Iron in its rocks, soil and dust has rusted, which makes it look red. Dust is kicked up into the air, so from far away Mars looks mostly red.',
          },
        },
      },
      {
        focus: 'volcano',
        source: 'https://science.nasa.gov/mars/facts/',
        text: {
          little: { zh: '火星上有超大的火山。', en: 'Mars has a giant volcano.' },
          middle: { zh: '太陽系最大的火山就在火星上，叫做奧林帕斯山。', en: 'The biggest volcano in the solar system is on Mars. It is called Olympus Mons.' },
          big: {
            zh: '太陽系最大的火山叫奧林帕斯山，就在火星上。從山腳到山頂，它有 40 多公里高。火星的火山現在都已經熄滅了。',
            en: 'Olympus Mons, on Mars, is the largest volcano in the solar system. It stands more than 40 kilometres tall from base to top. The volcanoes on Mars are now extinct.',
          },
        },
      },
      {
        focus: 'rover',
        source: 'https://spaceplace.nasa.gov/all-about-mars/en/',
        text: {
          little: { zh: '有機器車在火星上開來開去。', en: 'Robot rovers drive around on Mars.' },
          middle: { zh: '火星是我們唯一送探測車去的行星。', en: 'Mars is the only planet we have sent rovers to.' },
          big: {
            zh: '火星是人類唯一送探測車去的行星。探測車在火星上到處開，會拍照片，也會做測量。',
            en: 'Mars is the only planet we have sent rovers to. The rovers drive around Mars, taking pictures and measurements.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '火星為什麼是紅色的？', en: 'Why is Mars red?' },
      answers: [
        { zh: '鐵生鏽了', en: 'Its iron has rusted' },
        { zh: '它著火了', en: 'It is on fire' },
      ],
      correct: 0,
    },
  },
  {
    id: 'stars',
    category: 'space',
    title: { zh: '星星', en: 'Stars' },
    scene: 'stars',
    facts: [
      {
        focus: 'sun',
        source: 'https://science.nasa.gov/sun/facts/',
        text: {
          little: { zh: '太陽也是一顆星星！', en: 'The Sun is a star too!' },
          middle: { zh: '太陽是一顆星星，是又熱又會發光的氣體大球。', en: 'The Sun is a star. It is a hot, glowing ball of gas.' },
          big: {
            zh: '太陽是一顆恆星，是又熱又會發光的氫氣和氦氣大球。它是太陽系唯一的恆星，離地球大約 1 億 5 千萬公里。',
            en: 'The Sun is a star, a hot glowing ball of hydrogen and helium. It is the only star in our solar system, about 150 million kilometres from Earth.',
          },
        },
      },
      {
        focus: 'far',
        source: 'https://science.nasa.gov/sun/facts/',
        text: {
          little: { zh: '別的星星離我們非常非常遠。', en: 'Other stars are very, very far away.' },
          middle: { zh: '離太陽最近的星星也好遠。光要跑 4 年多，才到得了那裡。', en: 'Even the star nearest the Sun is very far. Light needs over 4 years to get there.' },
          big: {
            zh: '離太陽最近的恆星叫比鄰星，大約 4.24 光年遠。一光年是光走一年的距離，大約 9.5 兆公里。',
            en: 'The nearest star to the Sun is Proxima Centauri, about 4.24 light-years away. A light-year is how far light travels in one year, about 9.5 trillion kilometres.',
          },
        },
      },
      {
        focus: 'sizes',
        source: 'https://spaceplace.nasa.gov/sun-compare/en/',
        text: {
          little: { zh: '有的星星比太陽大很多。', en: 'Some stars are much bigger than the Sun.' },
          middle: { zh: '太陽是中等大小的星星。有的星星比它大，有的比它小。', en: 'The Sun is a medium-sized star. Some stars are bigger, and some are smaller.' },
          big: {
            zh: '太陽只是中等大小的星星。有的星星直徑是太陽的 1000 倍，有的只有太陽的十分之一。',
            en: 'The Sun is just an average-sized star. Some stars are 1,000 times wider than the Sun, and some are only one tenth its size.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '太陽是什麼？', en: 'What is the Sun?' },
      answers: [
        { zh: '一顆星星', en: 'A star' },
        { zh: '一顆行星', en: 'A planet' },
      ],
      correct: 0,
    },
  },
  {
    id: 'space-station',
    category: 'space',
    title: { zh: '國際太空站', en: 'The International Space Station' },
    scene: 'space-station',
    facts: [
      {
        focus: 'orbit',
        source: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/',
        text: {
          little: { zh: '太空站一直繞著地球飛。', en: 'The space station keeps flying around Earth.' },
          middle: { zh: '太空站飛得好快，大約 90 分鐘就繞地球一圈。', en: 'The station is very fast. It goes around Earth about every 90 minutes.' },
          big: {
            zh: '太空站每秒大約飛 8 公里，大約 90 分鐘繞地球一圈。一天裡，太空人會看到 16 次日出和日落。',
            en: 'The station flies about 8 kilometres every second and circles Earth about every 90 minutes. In one day, the crew sees 16 sunrises and sunsets.',
          },
        },
      },
      {
        focus: 'crew',
        source: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/',
        text: {
          little: { zh: '太空人住在太空站裡。', en: 'Astronauts live on the space station.' },
          middle: { zh: '太空站裡通常住著 7 個人，在那裡生活和工作。', en: 'Usually seven people live and work on the space station.' },
          big: {
            zh: '從 2000 年 11 月起，太空站裡一直都有人住。它比有六間臥室的房子還大，還有兩間廁所和一間健身房。',
            en: 'People have lived on the station without a break since November 2000. It is bigger than a six-bedroom house, with two bathrooms and a gym.',
          },
        },
      },
      {
        focus: 'panels',
        source: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/',
        text: {
          little: { zh: '太空站有很大的太陽能板。', en: 'The space station has huge solar panels.' },
          middle: { zh: '太空站靠大大的太陽能板來供電。', en: 'Big solar panels make power for the space station.' },
          big: {
            zh: '太空站的太陽能板展開大約 109 公尺，比最大的客機還長。有時在清晨或傍晚，抬頭就能看到太空站飛過天空。',
            en: 'The solar panels stretch about 109 metres, longer than the biggest passenger plane. At dawn or dusk, you can sometimes see the station fly overhead.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '太空站繞地球一圈大約要多久？', en: 'How long does the station take to go around Earth?' },
      answers: [
        { zh: '大約 90 分鐘', en: 'About 90 minutes' },
        { zh: '大約一年', en: 'About one year' },
      ],
      correct: 0,
    },
  },
  {
    id: 'rocket',
    category: 'space',
    title: { zh: '火箭是什麼', en: 'What is a rocket?' },
    scene: 'rocket',
    facts: [
      {
        focus: 'push',
        source: ROCKET_PRINCIPLES,
        text: {
          little: { zh: '火箭把氣體往下噴，自己就往上飛。', en: 'A rocket pushes gas down, and it goes up.' },
          middle: {
            zh: '火箭把氣體用力往下推，氣體就把火箭往上推。就像吹飽的氣球，一放手就飛走了。',
            en: 'A rocket pushes gas down, and the gas pushes the rocket up. A blown-up balloon zooms away the same way when you let go.',
          },
          big: {
            zh: '火箭把氣體很快地往下推出去，氣體就把火箭往上推。吹飽的氣球一放手，空氣往後跑，氣球就往前衝。往上的推力要比重力大，火箭才飛得起來。',
            en: 'A rocket pushes gas out of its bottom very fast, and the gas pushes the rocket up. Let go of a blown-up balloon, and it zooms away as the air rushes out. The upward push must be stronger than gravity for the rocket to lift off.',
          },
        },
      },
      {
        focus: 'oxygen',
        source: PRACTICAL_ROCKETRY,
        text: {
          little: { zh: '太空沒有空氣，火箭自己帶著氧氣。', en: 'Space has no air, so rockets bring their own oxygen.' },
          middle: {
            zh: '燃料要有氧氣才能燒，可是太空沒有空氣。所以火箭自己帶著氧氣上去。',
            en: 'Fuel needs oxygen to burn, but space has no air. So a rocket carries its own oxygen with it.',
          },
          big: {
            zh: '太空沒有空氣，所以火箭要自己帶氧氣，才能燒燃料。很多火箭有兩個大桶，一個裝燃料，一個裝氧氣。大火箭會把用完的一節丟掉，變輕了就能飛得更高。',
            en: 'Space has no air, so a rocket carries its own oxygen to burn its fuel. Many rockets keep fuel in one big tank and oxygen in another. Big rockets drop their empty parts, called stages, so they get lighter and fly higher.',
          },
        },
      },
      {
        focus: 'satellite',
        source: TRITON_TASA,
        text: {
          little: { zh: '火箭把衛星送上太空。', en: 'Rockets carry satellites up into space.' },
          middle: {
            zh: '2023 年，火箭把台灣的氣象衛星「獵風者」送上太空。它是台灣自己設計、自己做的。',
            en: 'In 2023, a rocket carried TRITON, a Taiwanese weather satellite, into space. Taiwan designed and built it.',
          },
          big: {
            zh: '2023 年，火箭把「獵風者」送上太空，它是台灣第一顆自己的氣象衛星。國家太空中心自己設計、製造了它。它從太空觀測海面上的風。',
            en: 'In 2023, a rocket carried TRITON into space, Taiwan’s first weather satellite of its own. Taiwan’s space agency designed and built it. From space, it watches the wind blowing over the sea.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '火箭把氣體往下推，火箭會往哪裡走？', en: 'A rocket pushes gas down. Which way does the rocket go?' },
      answers: [
        { zh: '往上', en: 'Up' },
        { zh: '往下', en: 'Down' },
      ],
      correct: 0,
    },
  },
]
