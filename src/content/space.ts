import type { Topic } from './types.ts'

const SOUND_ON_MARS_NASA = 'https://science.nasa.gov/mission/mars-2020-perseverance/sounds-of-mars/'
const ROCKET_PRINCIPLES = 'https://www.grc.nasa.gov/WWW/K-12/TRC/Rockets/rocket_principles.html'
const PRACTICAL_ROCKETRY = 'https://www.grc.nasa.gov/WWW/K-12/TRC/Rockets/practical_rocketry.html'
const TRITON_TASA = 'https://www.tasa.org.tw/zh-TW/missions/detail/TRITON'
const RINGS_NASA_SATURN = 'https://science.nasa.gov/saturn/facts/'
const RINGS_NASA_BASICS = 'https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/'
const ECLIPSE_NASA_TYPES = 'https://science.nasa.gov/eclipses/types/'
const ECLIPSE_SPACE_PLACE = 'https://spaceplace.nasa.gov/total-solar-eclipse/en/'
const ECLIPSE_NASA_SAFETY = 'https://science.nasa.gov/eclipses/safety/'
const COMETS_NASA = 'https://science.nasa.gov/solar-system/comets/'
const COMETS_SPACE_PLACE = 'https://spaceplace.nasa.gov/comets/en/'
const COMETS_HALLEY_NASA = 'https://science.nasa.gov/solar-system/comets/1p-halley/'
const SPACE_FOOD_TORTILLA_NASA = 'https://www.nasa.gov/pdf/146852main_Food_for_Spaceflight_Educator.pdf'
const SPACE_FOOD_DRINKS_RMG = 'https://www.rmg.co.uk/stories/space-astronomy/what-do-astronauts-eat-space'
const SPACE_FOOD_TASTE_SMITHSONIAN = 'https://airandspace.si.edu/stories/editorial/whats-menu-recipes-iss'
const SLEEP_CSA = 'https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/sleeping-in-space.asp'
const TOILET_NASA_UWMS = 'https://www.nasa.gov/humans-in-space/boldly-go-nasas-new-space-toilet-offers-more-comfort-improved-efficiency-for-deep-space-missions/'
const TOILET_NASA_WATER = 'https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/'
const EXERCISE_CSA = 'https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/physical-activity-in-space.asp'
const SPACESUIT_NASA_K4 = 'https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-a-spacesuit-grades-k-4/'
const SPACESUIT_NASA_58 = 'https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-a-spacesuit-2/'
const CLEAN_CSA_TEETH = 'https://www.asc-csa.gc.ca/eng/multimedia/search/video/17858'
const CLEAN_CSA_HYGIENE = 'https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/personal-hygiene-in-space.asp'
const CLEAN_CSA_ORION = 'https://www.asc-csa.gc.ca/eng/multimedia/search/video/19698'
const WRITING_SCIAM_2006 = 'https://www.scientificamerican.com/article/fact-or-fiction-nasa-spen/'
const WRITING_SCIAM_2007 = 'https://www.scientificamerican.com/article/nasa-spent-millions-on-a-pen-able-t/'
const WRITING_NASA_SPACE_PEN = 'https://www.nasa.gov/technology/tech-transfer-spinoffs/space-pens-pencils-and-how-nasa-takes-notes-in-space/'
// NASA's Perseverance rover components page: the six wheels, and the nuclear power source with its 14-year life.
// The 火星車 power fact cites it; that fact's Opportunity half (solar panels, dust, wind) comes from
// ROVER_OPPORTUNITY_NASA, which the distance fact cites (review N7, 2026-12-27).
const ROVER_PARTS_NASA = 'https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/'
const ROVER_OPPORTUNITY_NASA = 'https://science.nasa.gov/mission/mer-opportunity/'
const ROVER_PERSEVERANCE_NASA = 'https://science.nasa.gov/mission/mars-2020-perseverance/'
const FALCON9_WIKI = 'https://en.wikipedia.org/wiki/Falcon_9'
const STARSHIP_CATCH_WIKI = 'https://en.wikipedia.org/wiki/Starship_flight_test_5'

// 太空望遠鏡 Space telescopes (2026-12-29). Each fact cites the one page that says every level of it.
const SCOPE_WHY_NASA = 'https://science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/'
const SCOPE_WEBB_FACTS_NASA = 'https://science.nasa.gov/mission/webb/fact-sheet/'
const SCOPE_WEBB_SPACE_PLACE = 'https://spaceplace.nasa.gov/james-webb-space-telescope/en/'
const SCOPE_BACK_IN_TIME_NASA = 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/'

// 外星有生命嗎？ Is there life on other planets? (2026-12-29)
// NASA Europa Clipper, "Why Europa: Ingredients for Life": three key ingredients, liquid water ("tops the list"),
// certain chemical elements and energy; a salty ocean beneath Europa's icy crust with about twice as much water as
// all of Earth's oceans combined.
const ALIEN_EUROPA_NASA = 'https://science.nasa.gov/mission/europa-clipper/why-europa-ingredients-for-life'
// NASA Perseverance mission page: more than 3.5 billion years ago river channels spilled into Jezero Crater and made
// a lake; the rover is searching for signs of ancient microbial life and collects samples a future mission may bring
// to Earth. (ROVER_PERSEVERANCE_NASA is the same page; 火星車 uses it for other facts.)
const ALIEN_MARS_NASA = ROVER_PERSEVERANCE_NASA
// NASA "Are We Alone?": thousands of planets confirmed beyond our solar system, many in habitable zones where liquid
// water could exist on the surface; "so far, we have no evidence of life beyond Earth".
const ALIEN_EXOPLANETS_NASA = 'https://science.nasa.gov/exoplanets/search-for-life/'
// NASA Enceladus page: a global ocean inside the moon feeds its jets; it sprays its ocean into space where
// spacecraft can sample it; it has most of the chemical ingredients needed for life.
const ALIEN_ENCELADUS_NASA = 'https://science.nasa.gov/saturn/moons/enceladus/'

// 地球為什麼是圓的？ Why is Earth round? (2026-12-29)
// NASA Space Place, "Why are planets round?": material bumps and clumps together; gravity pulls equally from all
// sides, from the centre, so a planet is a sphere; spinning makes stuff at the equator want to fly out like mud off
// a tire; Earth is 0.3% thicker in the middle; Saturn bulges most, 10.7% thicker, like a squished basketball.
const ROUND_SPACE_PLACE = 'https://spaceplace.nasa.gov/planets-round/en/'
// NASA "What Are Asteroids? (Ages 14-18)": objects with a lot of mass made enough gravity to pull themselves into
// spheres, many smaller objects didn't and became comets, small moons and asteroids; most asteroids are oblong,
// bumpy or jagged.
const ROUND_ASTEROIDS_NASA = 'https://www.nasa.gov/learning-resources/what-are-asteroids-ages-14-18/'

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
    deeper: {
      focus: 'sun',
      source: 'https://science.nasa.gov/sun/facts/',
      text: {
        zh: '太陽的中心大約有 1,500 萬 °C。我們看到的太陽表面算是比較「涼」，也有大約 5,500 °C。中心這麼熱，才能產生讓太陽發光的能量。',
        en: 'The centre of the Sun is about 15 million °C. Even its surface, the part we see, is about 5,500 °C. The hot centre makes the energy that lets the Sun shine.',
      },
    },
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
    deeper: {
      focus: 'light',
      source: 'https://science.nasa.gov/moon/facts/',
      text: {
        zh: '月亮自轉一圈的時間，和它繞地球一圈的時間一樣長。所以月亮總是用同一面對著地球。我們在地球上，永遠看不到月亮的背面。',
        en: 'The Moon spins once in the same time it takes to go around Earth. So the same side of the Moon always faces us. From Earth, we never see its far side.',
      },
    },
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
    insideTitle: { zh: '在火星上', en: 'On Mars' },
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
    deeper: {
      focus: 'dust',
      source: 'https://science.nasa.gov/mars/facts/',
      text: {
        zh: '火星的一天大約 24.6 小時，和地球的一天差不多長。但是火星繞太陽一圈，要 687 個地球天。所以火星上的一年，將近地球的兩年。',
        en: 'A day on Mars lasts about 24.6 hours, close to a day on Earth. But Mars takes 687 Earth days to go around the Sun. So a year on Mars is nearly two Earth years.',
      },
    },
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
    deeper: {
      focus: 'sun',
      source: 'https://spaceplace.nasa.gov/sun-compare/en/',
      text: {
        zh: '太陽是獨自一顆的恆星，身邊只有行星、彗星和小行星。但宇宙裡一半以上的恆星，都和別的恆星在一起。那裡的行星，天空中可能有兩個太陽！',
        en: 'Our Sun is a star on its own, with only planets, comets and asteroids around it. But more than half of all stars share their system with other stars. A planet there might see two suns in the sky!',
      },
    },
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
    deeper: {
      focus: 'crew',
      source: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/',
      text: {
        zh: '在幾乎感覺不到重力的太空站裡，太空人的肌肉和骨頭會慢慢變少。為了保持強壯，他們每天至少運動兩個小時。',
        en: 'In near-weightless space, astronauts slowly lose muscle and bone. To stay strong, they exercise for at least two hours every day.',
      },
    },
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
    insideTitle: { zh: '更多火箭', en: 'More about rockets' },
    title: { zh: '火箭是什麼？', en: 'What is a rocket?' },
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
            zh: '2023 年，火箭把臺灣的氣象衛星「獵風者」送上太空。它是臺灣自己設計、自己做的。',
            en: 'In 2023, a rocket carried TRITON, a Taiwanese weather satellite, into space. Taiwan designed and built it.',
          },
          big: {
            zh: '2023 年，火箭把「獵風者」送上太空，它是臺灣第一顆自己的氣象衛星。國家太空中心自己設計、製造了它。它從太空觀測海面上的風。',
            en: 'In 2023, a rocket carried TRITON into space, Taiwan’s first weather satellite of its own. Taiwan’s space agency designed and built it. From space, it watches the wind blowing over the sea.',
          },
        },
      },
    ],
    deeper: {
      focus: 'push',
      source: ROCKET_PRINCIPLES,
      text: {
        zh: '牛頓第三定律說：每個作用力，都有一個大小相等、方向相反的反作用力。從滑板上往前跳下來，滑板就會往反方向滑走。火箭升空，也是同一個道理。',
        en: 'Newton’s third law says every action has an equal and opposite reaction. Jump off a skateboard, and the skateboard rolls the other way. A rocket lifting off works the same way.',
      },
    },
    quiz: {
      question: { zh: '火箭把氣體往下推，火箭會往哪裡走？', en: 'A rocket pushes gas down. Which way does the rocket go?' },
      answers: [
        { zh: '往上', en: 'Up' },
        { zh: '往下', en: 'Down' },
      ],
      correct: 0,
    },
  },
  {
    id: 'comets',
    category: 'space',
    title: { zh: '彗星是什麼？', en: 'What is a comet?' },
    scene: 'comets',
    facts: [
      {
        focus: 'snowball',
        source: COMETS_NASA,
        text: {
          little: { zh: '彗星像一顆髒髒的大雪球。', en: 'A comet is like a big, dirty snowball.' },
          middle: {
            zh: '彗星是冰、灰塵和岩石做成的球。它一直繞著太陽轉。',
            en: 'A comet is a ball of ice, dust and rock. It travels around the Sun.',
          },
          big: {
            zh: '彗星像太空裡的雪球，由結冰的氣體、岩石和灰塵組成。結冰的彗星大約有一個小鎮那麼大。可能有幾十億顆彗星繞著太陽轉。',
            en: 'Comets are like space snowballs made of frozen gases, rock and dust. A frozen comet is about the size of a small town. There are likely billions of comets going around the Sun.',
          },
        },
      },
      {
        focus: 'tail',
        source: COMETS_SPACE_PLACE,
        text: {
          little: { zh: '彗星靠近太陽，會長出長尾巴。', en: 'Near the Sun, a comet grows a long tail.' },
          middle: {
            zh: '彗星靠近太陽時會變熱，冰變成氣體。氣體和灰塵變成一條發亮的長尾巴。',
            en: 'Near the Sun, a comet warms up and its ice turns to gas. The gas and dust make a long, bright tail.',
          },
          big: {
            zh: '彗星靠近太陽時，冰會變成氣體，帶著灰塵噴出來。陽光和太陽吹出的小粒子，把它們推成發亮的長尾巴。所以彗星的尾巴總是指向背對太陽的那一邊。',
            en: 'Near the Sun, a comet’s ice turns to gas, and jets carry dust out with it. Sunlight and tiny bits from the Sun push them into a bright tail. That is why a comet’s tail always points away from the Sun.',
          },
        },
      },
      {
        focus: 'halley',
        source: COMETS_HALLEY_NASA,
        text: {
          little: { zh: '哈雷彗星大約 76 年回來一次。', en: 'Halley’s Comet comes back about every 76 years.' },
          middle: {
            zh: '哈雷彗星大約每 76 年回來一次。上一次是 1986 年，下一次是 2061 年。',
            en: 'Halley’s Comet comes back about every 76 years. It was last seen in 1986 and will return in 2061.',
          },
          big: {
            zh: '哈雷彗星常被叫做最有名的彗星，大約每 76 年繞太陽一圈。它上一次出現在 1986 年，下一次會在 2061 年。天文學家哈雷最先算出它會回來，所以用他的名字命名。',
            en: 'Halley’s Comet is often called the most famous comet, going around the Sun about every 76 years. It was last seen in 1986 and will return in 2061. It is named after Edmond Halley, who first worked out that it would come back.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tail',
      source: COMETS_NASA,
      text: {
        zh: '彗星靠近太陽時，會噴出塵埃和氣體，形成一顆發光的頭。這顆頭比大多數的行星還要大。它的尾巴可以拉長到幾百萬公里以上。',
        en: 'Near the Sun, a comet throws out dust and gas into a glowing head. This head can be bigger than most planets. Its tail can stretch for millions of kilometres.',
      },
    },
    quiz: {
      question: { zh: '彗星的尾巴指向哪一邊？', en: 'Which way does a comet’s tail point?' },
      answers: [
        { zh: '背對太陽', en: 'Away from the Sun' },
        { zh: '朝向太陽', en: 'Toward the Sun' },
      ],
      correct: 0,
    },
  },
  {
    id: 'space-food',
    category: 'space',
    inside: 'space-station',
    title: { zh: '太空人怎麼吃飯？', en: 'How do astronauts eat?' },
    scene: 'space-food',
    facts: [
      {
        focus: 'tortilla',
        source: SPACE_FOOD_TORTILLA_NASA,
        text: {
          little: { zh: '太空人吃墨西哥薄餅，不吃麵包。', en: 'Astronauts eat tortillas instead of bread.' },
          middle: {
            zh: '麵包會掉屑屑，屑屑會在太空站裡飄來飄去。墨西哥薄餅不會掉屑屑。',
            en: 'Bread drops crumbs, and crumbs float around the space station. Tortillas do not make crumbs.',
          },
          big: {
            zh: '墨西哥薄餅不會掉屑屑，屑屑在太空站裡會飄走，可能跑進機器裡。薄餅平平的，不佔空間。太空站的薄餅特別做過，可以放大約 18 個月。',
            en: 'Tortillas do not make crumbs, and floating crumbs can get into the station’s machines. Tortillas lie flat and take up little room. The station’s special tortillas stay good for about 18 months.',
          },
        },
      },
      {
        focus: 'drinks',
        source: SPACE_FOOD_DRINKS_RMG,
        text: {
          little: { zh: '太空人用吸管從袋子裡喝水。', en: 'Astronauts sip drinks from bags with a straw.' },
          middle: {
            zh: '在太空，水會從杯子裡飄出來。所以太空人用吸管從袋子裡喝。',
            en: 'In space, water would float out of a cup. So astronauts drink from bags with a straw.',
          },
          big: {
            zh: '太空人大多喝水，也有咖啡、茶和柳橙汁。這些飲料是裝在密封袋裡的乾粉。太空人用水管把水加進袋子，再用吸管喝。',
            en: 'Astronauts mostly drink water, but they also have coffee, tea and orange juice. These drinks come as dry mixes in sealed pouches. Astronauts add water through a hose, then sip with a straw.',
          },
        },
      },
      {
        focus: 'taste',
        source: SPACE_FOOD_TASTE_SMITHSONIAN,
        text: {
          little: { zh: '在太空，食物吃起來比較淡。', en: 'In space, food tastes a little bland.' },
          middle: {
            zh: '在太空，太空人覺得鼻子塞塞的，像感冒一樣。所以食物吃起來比較淡。',
            en: 'In space, astronauts feel stuffy, like having a cold. So food tastes blander.',
          },
          big: {
            zh: '在太空，重力不會把身體裡的水分往下拉。太空人覺得鼻子塞塞的，像感冒一樣，食物就變淡了。所以太空站上常放著辣醬，幫食物加點味道。',
            en: 'In space, gravity does not pull the body’s fluids down. Astronauts feel stuffy, like having a cold, so food tastes blander. So the space station keeps hot sauce to add flavour.',
          },
        },
      },
    ],
    deeper: {
      focus: 'taste',
      source: SPACE_FOOD_DRINKS_RMG,
      text: {
        zh: '太空站的菜單有一百多種食物，連番茄醬和芥末醬都有。太空人每天吃三餐加點心，至少吃到 2,500 大卡。大卡是用來算食物能量的單位。',
        en: 'The station’s menu has more than a hundred foods, even ketchup and mustard. Astronauts get three meals a day plus snacks. That gives each of them at least 2,500 calories, the energy in food.',
      },
    },
    quiz: {
      question: { zh: '太空人為什麼吃墨西哥薄餅，不吃麵包？', en: 'Why do astronauts eat tortillas instead of bread?' },
      answers: [
        { zh: '薄餅不會掉屑屑', en: 'Tortillas make no crumbs' },
        { zh: '薄餅比較好看', en: 'Tortillas look nicer' },
      ],
      correct: 0,
    },
  },
  {
    id: 'space-sleep',
    category: 'space',
    inside: 'space-station',
    title: { zh: '在太空睡覺', en: 'Sleeping in space' },
    scene: 'space-sleep',
    facts: [
      {
        focus: 'bag',
        source: SLEEP_CSA,
        text: {
          little: { zh: '太空人睡在綁在牆上的睡袋裡。', en: 'Astronauts sleep in sleeping bags tied to the wall.' },
          middle: {
            zh: '太空站裡沒有上下，所以睡袋綁在牆上也很舒服。',
            en: 'There is no up or down on the station. A sleeping bag on the wall is as comfy as one on the floor.',
          },
          big: {
            zh: '太空人可以把睡袋綁在地板、天花板或牆上，因為沒有上下之分。睡袋裡有一塊硬墊子壓著背，讓他們覺得像躺在床墊上。',
            en: 'Astronauts can tie their sleeping bag to the floor, the ceiling or the wall, since there is no up or down. A stiff cushion in the bag presses on their back, like a mattress on Earth.',
          },
        },
      },
      {
        focus: 'room',
        source: SLEEP_CSA,
        text: {
          little: { zh: '每個太空人有一間小小的睡覺房間。', en: 'Each astronaut has a tiny bedroom.' },
          middle: { zh: '太空人的睡覺小房間，大約像電話亭那麼大。', en: 'Each astronaut’s sleep room is about the size of a phone booth.' },
          big: {
            zh: '小房間裡有睡袋、枕頭、燈和電腦。睡覺時要靠近通風口，不然呼出的二氧化碳可能會圍在頭旁邊。',
            en: 'The little room has a sleeping bag, a pillow, a lamp and a laptop. Astronauts sleep near an air vent, or the carbon dioxide they breathe out could gather round their head.',
          },
        },
      },
      {
        focus: 'sunrise',
        source: SLEEP_CSA,
        text: {
          little: { zh: '在太空站，每 90 分鐘就看到一次日出。', en: 'On the station, the Sun rises every 90 minutes.' },
          middle: {
            zh: '太空站一天有 16 次日出。太空人常戴眼罩和耳塞睡覺。',
            en: 'The station sees 16 sunrises a day. Astronauts often sleep with an eye mask and earplugs.',
          },
          big: {
            zh: '太空人每天大約有 8 個半小時可以睡覺。日出這麼多次，很難照平常的時間睡。所以太空站用格林威治時間，照固定的時間表作息。',
            en: 'Astronauts get about eight and a half hours for sleep each day. With so many sunrises, it is hard to keep a normal sleep pattern. So the station keeps one clock, Greenwich Mean Time, for a regular schedule.',
          },
        },
      },
    ],
    deeper: {
      focus: 'bag',
      source: SLEEP_CSA,
      text: {
        zh: '雖然有 8 個半小時可以睡，很多太空人只睡 6 小時就夠了。有些專家認為，在太空裡肌肉不用那麼用力，身體比較不累。',
        en: 'Astronauts get eight and a half hours for sleep, but many feel rested after about six. Some experts think the body tires less in space, because muscles do not work as hard.',
      },
    },
    quiz: {
      question: { zh: '太空人為什麼可以睡在牆上？', en: 'Why can astronauts sleep on the wall?' },
      answers: [
        { zh: '因為牆比較軟', en: 'The wall is softer' },
        { zh: '因為太空站裡沒有上下', en: 'There is no up or down on the station' },
      ],
      correct: 1,
    },
  },
  {
    id: 'space-toilet',
    category: 'space',
    inside: 'space-station',
    title: { zh: '太空廁所', en: 'The space toilet' },
    scene: 'space-toilet',
    facts: [
      {
        focus: 'air',
        source: TOILET_NASA_UWMS,
        text: {
          little: { zh: '太空廁所用空氣把尿和便便吸走。', en: 'The space toilet sucks pee and poo away with air.' },
          middle: {
            zh: '在太空，東西不會往下掉。所以廁所像吸塵器一樣，用空氣把它們吸走。',
            en: 'In space, nothing falls down. So the toilet uses moving air to pull waste away, like a vacuum cleaner.',
          },
          big: {
            zh: '沒有重力，尿和便便不會自己往下掉。太空廁所用流動的空氣，把它們從身體拉進收集的地方。新的太空馬桶一掀開蓋子，空氣就自動開始流動。',
            en: 'Without gravity, pee and poo do not fall away by themselves. Space toilets use moving air to pull them away from the body. On the newest toilet, lifting the lid starts the air flow.',
          },
        },
      },
      {
        focus: 'water',
        source: TOILET_NASA_WATER,
        text: {
          little: { zh: '尿會被清乾淨，變成可以喝的水。', en: 'Pee is cleaned and turned into drinking water.' },
          middle: { zh: '太空站把尿和汗水清乾淨，再變成乾淨的飲用水。', en: 'The station cleans pee and sweat and turns them back into drinking water.' },
          big: {
            zh: '太空站把尿、汗水和呼出的水氣收集起來，清乾淨再喝。100 公升的水，大約有 98 公升可以一直重複使用。負責的工程師說，這些水比我們在地球上喝的水還乾淨。',
            en: 'The station collects pee, sweat and the water in breath, and cleans it to drink again. Of every 100 litres of water, about 98 keep going round and round. Engineers say it is cleaner than the water we drink on Earth.',
          },
        },
      },
      {
        focus: 'stall',
        source: TOILET_NASA_UWMS,
        text: {
          little: { zh: '太空人抓著把手上廁所，才不會飄走。', en: 'Astronauts hold handles so they do not float away.' },
          middle: {
            zh: '太空廁所在一個小隔間裡。有固定腳和手的地方，人才不會飄走。',
            en: 'The space toilet is in a small stall. Foot holds and handles keep astronauts from floating away.',
          },
          big: {
            zh: '太空廁所在小隔間裡，就像地球上的公共廁所。尿用特別的漏斗和管子收集，便便用座位收集。大部分裝便便的袋子會放進貨運太空船，在大氣層裡燒掉。',
            en: 'The toilet sits in a stall, like a public toilet on Earth. Pee goes into a funnel and hose, and poo goes into the seat. Most bags of poo are packed onto a cargo ship that burns up in Earth’s air.',
          },
        },
      },
    ],
    deeper: {
      focus: 'water',
      source: TOILET_NASA_WATER,
      text: {
        zh: '以前太空站只能回收 93% 到 94% 的水。後來加了一台機器，從尿剩下的濃鹽水裡再取出水，才達到 98%。',
        en: 'The station used to recover 93 to 94% of its water. A new machine now takes the last water out of the salty brine left from pee, reaching 98%.',
      },
    },
    quiz: {
      question: { zh: '在太空廁所，是什麼把尿和便便帶走？', en: 'On a space toilet, what takes the pee and poo away?' },
      answers: [
        { zh: '流動的空氣', en: 'Moving air' },
        { zh: '重力', en: 'Gravity' },
      ],
      correct: 0,
    },
  },
  {
    id: 'space-exercise',
    category: 'space',
    inside: 'space-station',
    title: { zh: '在太空運動', en: 'Exercise in space' },
    scene: 'space-exercise',
    facts: [
      {
        focus: 'body',
        source: EXERCISE_CSA,
        text: {
          little: { zh: '在太空不運動，骨頭和肌肉會變弱。', en: 'In space, bones and muscles get weak without exercise.' },
          middle: {
            zh: '在地球上，每次動一動，重力都讓肌肉用力。在太空身體不用撐住體重，骨頭和肌肉就會變弱。',
            en: 'On Earth, gravity makes our muscles work every time we move. In space, the body does not hold up its weight, so bones and muscles get weaker.',
          },
          big: {
            zh: '即使每天運動，太空人的骨質每個月還是會少大約 1%。在地球上，老人家大約一年才少 1%。回到地球後，骨質會慢慢恢復。',
            en: 'Even with exercise, astronauts lose about 1% of their bone density each month. On Earth, an older person loses about 1% a year. Back on Earth, the bone slowly comes back.',
          },
        },
      },
      {
        focus: 'time',
        source: EXERCISE_CSA,
        text: {
          little: { zh: '太空人每天運動大約兩個小時。', en: 'Astronauts exercise about two hours every day.' },
          middle: { zh: '太空人每天運動大約兩個小時，才能保持強壯。', en: 'Astronauts exercise about two hours a day to stay strong.' },
          big: {
            zh: '住在太空站好幾個月的太空人，每天要運動大約兩小時。這樣練習，有些太空人回到地球時，肌肉甚至比出發前還多。',
            en: 'Astronauts who stay for months exercise about two hours every day. Thanks to this, some come back to Earth with more muscle than when they left.',
          },
        },
      },
      {
        focus: 'machines',
        source: EXERCISE_CSA,
        text: {
          little: { zh: '太空人用綁帶把自己綁在跑步機上。', en: 'Astronauts strap themselves to a treadmill to run.' },
          middle: {
            zh: '太空站有跑步機、腳踏車和舉重機。跑步時用綁帶拉住身體，才不會飄走。',
            en: 'The station has a treadmill, a bike and a weight machine. A harness holds runners down so they do not float off.',
          },
          big: {
            zh: '跑步機的綁帶把人往下拉，力量從體重的 60% 慢慢加到 85%。舉重機 ARED 用抽真空的圓筒，做出最多 272 公斤的力。騎腳踏車不用座位，用手抓著把手就好。',
            en: 'The treadmill harness pulls astronauts down with 60% of their body weight at first, rising to 85%. The ARED weight machine uses vacuum cylinders to push back with up to 272 kilograms. The bike has no seat: they just hold on.',
          },
        },
      },
    ],
    deeper: {
      focus: 'body',
      source: EXERCISE_CSA,
      text: {
        zh: '在太空裡，心臟不用對抗重力，把血往上送到頭。心臟也會變懶，所以運動也是在鍛鍊心臟。',
        en: 'In space, the heart does not have to fight gravity to pump blood up to the head. It gets lazy too, so exercise also keeps the heart strong.',
      },
    },
    quiz: {
      question: { zh: '太空人為什麼每天要運動？', en: 'Why do astronauts exercise every day?' },
      answers: [
        { zh: '因為太空站很冷', en: 'The station is cold' },
        { zh: '讓骨頭和肌肉保持強壯', en: 'To keep bones and muscles strong' },
      ],
      correct: 1,
    },
  },
  {
    id: 'spacesuit',
    category: 'space',
    inside: 'space-station',
    title: { zh: '太空衣', en: 'The spacesuit' },
    scene: 'spacesuit',
    facts: [
      {
        focus: 'spacecraft',
        source: SPACESUIT_NASA_58,
        text: {
          little: { zh: '太空衣像一艘小小的太空船。', en: 'A spacesuit is like a tiny spaceship.' },
          middle: {
            zh: '太空人到太空站外面工作時，要穿太空衣。它就像一個人的小太空船。',
            en: 'Astronauts wear a spacesuit to work outside the station, on a spacewalk. It is like a one-person spaceship.',
          },
          big: {
            zh: '太空衣其實是一艘給一個人用的太空船。它有好幾個部分：胸前的硬殼、手臂和手套、頭盔，還有包住腿和腳的部分。',
            en: 'A spacesuit is really a one-person spacecraft. It has several parts: a hard top for the chest, arms with gloves, a helmet, and a part for the legs and feet.',
          },
        },
      },
      {
        focus: 'air',
        source: SPACESUIT_NASA_K4,
        text: {
          little: { zh: '太空衣背上的背包裝著氧氣。', en: 'The spacesuit’s backpack holds oxygen to breathe.' },
          middle: {
            zh: '太空沒有空氣。背包送氧氣給太空人呼吸，也把呼出的二氧化碳拿走。',
            en: 'Space has no air. The backpack gives oxygen to breathe and takes away the carbon dioxide breathed out.',
          },
          big: {
            zh: '背包裡有氧氣和一桶水，也提供衣服要用的電。風扇讓氧氣在衣服裡流動。水流過裡面那件衣服裡的細管子，讓太空人保持涼爽。',
            en: 'The backpack holds oxygen and a water tank, and supplies electricity for the suit. A fan moves the oxygen through the suit. Water flows through thin tubes in the clothes worn underneath, keeping the astronaut cool.',
          },
        },
      },
      {
        focus: 'shield',
        source: SPACESUIT_NASA_58,
        text: {
          little: { zh: '太空衣擋住太熱和太冷。', en: 'A spacesuit keeps out the heat and the cold.' },
          middle: {
            zh: '太空衣擋住很熱和很冷的溫度。頭盔的面罩擋住刺眼的陽光。',
            en: 'A spacesuit protects from great heat and cold. A visor on the helmet blocks the bright sunlight.',
          },
          big: {
            zh: '太空站外面，曬到太陽時大約有 120 °C。沒有陽光時，可以冷到零下 157 °C。太空衣也擋住比子彈還快的小灰塵。',
            en: 'Outside the station, it can be about 120 °C in sunlight. Out of the sunlight, it can be as cold as minus 157 °C. The suit also stops tiny bits of dust that fly faster than a bullet.',
          },
        },
      },
    ],
    deeper: {
      focus: 'air',
      source: SPACESUIT_NASA_58,
      text: {
        zh: '太空衣背上還有一個叫 SAFER 的小噴射器。萬一太空人和太空站分開、飄走了，可以用它飛回來。',
        en: 'On the back of the suit is SAFER, with small thruster jets. If an astronaut came loose from the station, they could use it to fly back.',
      },
    },
    quiz: {
      question: { zh: '太空衣背上的背包裝著什麼？', en: 'What does the spacesuit’s backpack hold?' },
      answers: [
        { zh: '點心', en: 'Snacks' },
        { zh: '氧氣', en: 'Oxygen' },
      ],
      correct: 1,
    },
  },
  {
    id: 'space-clean',
    category: 'space',
    inside: 'space-station',
    title: { zh: '在太空保持乾淨', en: 'Keeping clean in space' },
    scene: 'space-clean',
    facts: [
      {
        focus: 'teeth',
        source: CLEAN_CSA_TEETH,
        text: {
          little: { zh: '太空人刷完牙，把牙膏吞下去。', en: 'Astronauts swallow the toothpaste after brushing their teeth.' },
          middle: {
            zh: '太空站沒有洗手臺，水會飄成一顆球。太空人刷完牙，就把牙膏吞下去。',
            en: 'The station has no sink, and water floats as a ball. After brushing, astronauts swallow the toothpaste.',
          },
          big: {
            zh: '太空站不能裝水龍頭和洗手臺，因為水會到處飄。太空人從水袋擠出一顆水球，沾濕牙刷。刷完把牙膏吞下去，再用一點水把牙刷洗乾淨。',
            en: 'There is no tap or sink, because the water would float everywhere. Astronauts squeeze a ball of water from a bag to wet the brush. Then they swallow the toothpaste and rinse the brush with a little water.',
          },
        },
      },
      {
        focus: 'hair',
        source: CLEAN_CSA_HYGIENE,
        text: {
          little: { zh: '太空人洗頭，用不必沖掉的洗髮精。', en: 'Astronauts use a shampoo that needs no rinsing.' },
          middle: {
            zh: '把洗髮精抹在頭上，用力搓一搓，不用沖水。再用毛巾擦乾，讓頭髮自己乾。',
            en: 'They rub the shampoo hard into their hair, with no rinsing. Then they dry it with a towel and let it air-dry.',
          },
          big: {
            zh: '洗頭不用沖水：抹上洗髮精、用力按摩頭皮，再用毛巾擦乾。掉下來的頭髮會飄走，可能被吸進鼻子，或刺激眼睛。',
            en: 'No rinsing: they rub in the shampoo, massage the scalp, then towel it dry. Loose hairs float away, and could be breathed in or bother the eyes.',
          },
        },
      },
      {
        focus: 'shower',
        source: CLEAN_CSA_HYGIENE,
        text: {
          little: { zh: '太空站沒有淋浴，要用濕毛巾擦身體。', en: 'The station has no shower: astronauts wipe with wet cloths.' },
          middle: {
            zh: '在太空，水不會往下流，所以不能淋浴。太空人用毛巾沾免沖的清潔液擦身體。',
            en: 'In space, water does not flow down, so there is no shower. Astronauts wash with a cloth and a no-rinse soap.',
          },
          big: {
            zh: '太空站的水很少，非常珍貴。太空人用毛巾沾免沖洗的清潔液擦澡。衣服也不洗：穿到太髒就丟掉，和垃圾一起在大氣層裡燒掉。',
            en: 'Water on the station is scarce and precious. Astronauts wash with a cloth and a no-rinse soap. Clothes are not washed: when too dirty, they are thrown out and burn up with the rubbish.',
          },
        },
      },
    ],
    deeper: {
      focus: 'teeth',
      source: CLEAN_CSA_ORION,
      text: {
        zh: '在獵戶座太空船上刷牙，不想吞下去的話，就吐在毛巾上。',
        en: 'Brushing teeth on the Orion spaceship, astronauts who do not want to swallow spit into a towel.',
      },
    },
    quiz: {
      question: { zh: '太空人刷完牙，牙膏怎麼辦？', en: 'After brushing, what do astronauts do with the toothpaste?' },
      answers: [
        { zh: '吐進洗手臺', en: 'Spit it into the sink' },
        { zh: '吞下去', en: 'Swallow it' },
      ],
      correct: 1,
    },
  },
  {
    id: 'space-writing',
    category: 'space',
    inside: 'space-station',
    title: { zh: '在太空寫字', en: 'Writing in space' },
    scene: 'space-writing',
    facts: [
      {
        focus: 'pen',
        source: WRITING_SCIAM_2006,
        text: {
          little: { zh: '一般的原子筆，要靠重力讓墨水流下來。', en: 'An ordinary pen needs gravity to pull its ink down.' },
          middle: {
            zh: '原子筆的墨水，靠重力流到筆尖的小圓珠。在太空，墨水可能不會流下來。',
            en: 'In a ballpoint pen, gravity pulls the ink down to the tiny ball at the tip. In space, the ink may not flow.',
          },
          big: {
            zh: '大部分的原子筆，靠重力把墨水送到筆尖的小圓珠。到了太空，墨水可能不會好好流下來。最早的美國和蘇聯太空人，都用鉛筆寫字。',
            en: 'Most ballpoint pens use gravity to bring ink to the little ball at the tip. In space, the ink may not flow well. The first American and Soviet astronauts wrote with pencils.',
          },
        },
      },
      {
        focus: 'pencil',
        source: WRITING_SCIAM_2007,
        text: {
          little: { zh: '斷掉的鉛筆芯會在太空裡飄來飄去。', en: 'A broken pencil tip floats around in space.' },
          middle: {
            zh: '鉛筆芯會斷掉、掉碎屑，在太空船裡飄來飄去。它們可能傷到太空人，或弄壞機器。',
            en: 'Pencil tips can flake or break off and drift around. The bits could hurt an astronaut or harm machines.',
          },
          big: {
            zh: '鉛筆芯會斷掉、掉碎屑，可能傷到太空人或弄壞機器。鉛筆也會燒起來。阿波羅 1 號失火以後，NASA 盡量不讓會燒的東西上太空船。',
            en: 'Pencil tips can flake or break off, and the bits could hurt an astronaut or harm machines. Pencils can also burn. After the Apollo 1 fire, NASA wanted fewer things on board that could burn.',
          },
        },
      },
      {
        focus: 'spacepen',
        source: WRITING_NASA_SPACE_PEN,
        text: {
          little: { zh: '太空筆裡有氣體，把墨水推出來。', en: 'In a space pen, gas pushes the ink out.' },
          middle: {
            zh: '太空筆的墨水管裡裝了加壓的氮氣，把墨水推向筆尖。倒過來也能寫。',
            en: 'In a space pen, squeezed nitrogen gas pushes the ink to the tip. It writes upside down too.',
          },
          big: {
            zh: '很多人以為 NASA 花了好幾百萬美元發明太空筆。其實不是：保羅．費雪的筆公司早就在做，NASA 負責測試。從 1968 年起，每次 NASA 載人任務都帶著它。',
            en: 'Many people think NASA spent millions of dollars inventing the space pen. Not true: Paul Fisher’s pen company was already working on it, and NASA tested it. It has flown on every NASA crewed mission since 1968.',
          },
        },
      },
    ],
    deeper: {
      focus: 'spacepen',
      source: WRITING_SCIAM_2007,
      text: {
        zh: '據說費雪的公司花了大約 100 萬美元做太空筆。這些錢都不是 NASA 出的。後來 NASA 買了 400 支太空筆，給阿波羅任務用。',
        en: 'Fisher’s company is said to have spent about 1 million US dollars making the space pen. None of that money came from NASA. Later, NASA bought 400 of the pens for the Apollo missions.',
      },
    },
    quiz: {
      question: { zh: '太空筆用什麼把墨水推出來？', en: 'What pushes the ink out of a space pen?' },
      answers: [
        { zh: '氣體', en: 'Gas' },
        { zh: '磁鐵', en: 'Magnets' },
      ],
      correct: 0,
    },
  },
  {
    id: 'saturn-rings',
    category: 'space',
    title: { zh: '土星為什麼有光環？', en: 'Why does Saturn have rings?' },
    scene: 'saturn-rings',
    facts: [
      {
        focus: 'ice',
        source: RINGS_NASA_SATURN,
        text: {
          little: { zh: '土星的光環是很多冰塊做的。', en: 'Saturn’s rings are made of lots of ice chunks.' },
          middle: {
            zh: '光環是幾十億塊冰和石頭。有的像灰塵一樣小，有的像房子一樣大。',
            en: 'The rings are billions of chunks of ice and rock. Some are tiny like dust, and some are as big as a house.',
          },
          big: {
            zh: '土星的光環是幾十億塊冰和石頭，外面還沾著灰塵。小的像灰塵，大的像房子，少數像山一樣大。每一圈光環繞著土星轉的速度都不一樣。',
            en: 'Saturn’s rings are billions of chunks of ice and rock, coated with dust. Most are between dust-sized grains and house-sized chunks, and a few are as big as mountains. Each ring goes around Saturn at a different speed.',
          },
        },
      },
      {
        focus: 'thin',
        source: RINGS_NASA_SATURN,
        text: {
          little: { zh: '光環很寬，可是非常薄。', en: 'The rings are very wide but very thin.' },
          middle: {
            zh: '光環從土星往外伸得好遠好遠。可是主要的光環大多只有大約 10 公尺厚。',
            en: 'The rings reach very far out from Saturn. But the main rings are mostly only about 10 metres thick.',
          },
          big: {
            zh: '土星的光環最遠伸到離土星 28 萬公里的地方。可是主要的光環大多只有大約 10 公尺厚，差不多三層樓高。',
            en: 'Saturn’s rings reach out as far as 282,000 kilometres from the planet. But the main rings are mostly only about 10 metres thick, about as tall as a three-storey building.',
          },
        },
      },
      {
        focus: 'others',
        source: RINGS_NASA_BASICS,
        text: {
          little: { zh: '木星、天王星和海王星也有光環。', en: 'Jupiter, Uranus and Neptune have rings too.' },
          middle: {
            zh: '四顆巨大的行星都有光環。土星的光環很壯觀，用小望遠鏡就看得到。',
            en: 'All four giant planets have rings. Saturn’s rings look amazing, even in a small telescope.',
          },
          big: {
            zh: '木星、土星、天王星和海王星這四顆大行星都有光環。土星、天王星和海王星的光環是冰做的。木星的光環是細細的灰塵，從後面被太陽照著時最清楚。',
            en: 'Jupiter, Saturn, Uranus and Neptune, the four giant planets, all have rings. The rings of Saturn, Uranus and Neptune are made of bits of ice. Jupiter’s rings are fine dust that shows up best with sunlight shining from behind.',
          },
        },
      },
    ],
    deeper: {
      focus: 'ice',
      source: RINGS_NASA_SATURN,
      text: {
        zh: '科學家認為，土星環原本是彗星、小行星或衛星的碎片。它們還沒撞上土星，就被土星強大的重力扯碎了。',
        en: 'Scientists think Saturn’s rings were once pieces of comets, asteroids or moons. Saturn’s strong gravity tore them apart before they could reach the planet.',
      },
    },
    quiz: {
      question: { zh: '土星的光環是用什麼做的？', en: 'What are Saturn’s rings made of?' },
      answers: [
        { zh: '冰和石頭', en: 'Ice and rock' },
        { zh: '彩色的光', en: 'Coloured light' },
      ],
      correct: 0,
    },
  },
  {
    id: 'solar-eclipse',
    category: 'space',
    title: { zh: '日食是怎麼發生的？', en: 'How does a solar eclipse happen?' },
    scene: 'solar-eclipse',
    facts: [
      {
        focus: 'line-up',
        source: ECLIPSE_NASA_TYPES,
        text: {
          little: { zh: '月亮跑到太陽前面，擋住了太陽。', en: 'The Moon moves in front of the Sun.' },
          middle: { zh: '月亮走到太陽和地球中間。月亮的影子就落在地球上。', en: 'The Moon passes between the Sun and Earth. Its shadow falls on Earth.' },
          big: {
            zh: '月亮走到太陽和地球中間，影子落在地球上，就是日食。月亮繞行的路線有一點斜，所以不是每個月都有日食。站在影子正中間的人，會看到太陽整個被擋住。',
            en: 'A solar eclipse happens when the Moon passes between the Sun and Earth and its shadow falls on Earth. The Moon’s path is a little tilted, so this does not happen every month. People in the middle of the shadow see the Sun covered completely.',
          },
        },
      },
      {
        focus: 'same-size',
        source: ECLIPSE_SPACE_PLACE,
        text: {
          little: { zh: '在天上，太陽和月亮看起來一樣大。', en: 'The Sun and the Moon look the same size.' },
          middle: {
            zh: '太陽比月亮大很多，可是離我們也遠很多。所以它們在天上看起來差不多大。',
            en: 'The Sun is much bigger than the Moon, but also much farther away. So they look about the same size in the sky.',
          },
          big: {
            zh: '太陽的寬度大約是月亮的 400 倍。太陽離地球也比月亮遠大約 400 倍。所以從地球看，它們差不多一樣大，月亮剛好能把太陽整個蓋住。',
            en: 'The Sun is about 400 times wider than the Moon. It is also about 400 times farther from Earth. So from Earth they look about the same size, and the Moon can just cover the Sun.',
          },
        },
      },
      {
        focus: 'safe',
        source: ECLIPSE_NASA_SAFETY,
        text: {
          little: { zh: '沒戴日食眼鏡，不要直接看太陽。', en: 'Do not look straight at the Sun without eclipse glasses.' },
          middle: {
            zh: '太陽只被擋住一部分時，還是不能直接看。要和大人一起，戴上專用的日食眼鏡。',
            en: 'Even when the Moon covers part of the Sun, do not look straight at it. Watch with a grown-up, wearing special eclipse glasses.',
          },
          big: {
            zh: '太陽只被擋住一部分時，直接看還是不安全。日食眼鏡不是一般的太陽眼鏡，太陽眼鏡再黑也不安全。沒有日食眼鏡，可以和大人用針孔投影器，背對太陽看紙上的影像。',
            en: 'Even when the Moon covers part of the Sun, looking straight at it is not safe. Eclipse glasses are not sunglasses, and sunglasses are not safe, however dark. Without eclipse glasses, use a pinhole projector with a grown-up, and look at the Sun’s picture on paper with your back to the Sun.',
          },
        },
      },
    ],
    deeper: {
      focus: 'same-size',
      source: ECLIPSE_SPACE_PLACE,
      text: {
        zh: '月亮每年離地球遠大約 3.8 公分，所以看起來會越來越小。超過 6 億年以後，月亮就再也遮不住整個太陽。那時候，地球上就不會再有日全食了。',
        en: 'The Moon’s orbit grows about 3.8 centimetres every year, so the Moon slowly looks smaller. In more than 600 million years, it will look too small to cover the whole Sun. Then there will be no more total solar eclipses.',
      },
    },
    quiz: {
      question: { zh: '日食的時候，要怎麼看太陽才安全？', en: 'How can you watch a solar eclipse safely?' },
      answers: [
        { zh: '直接用眼睛看', en: 'Just with your eyes' },
        { zh: '戴日食眼鏡', en: 'With eclipse glasses' },
      ],
      correct: 1,
    },
  },
  // Hank, 2026-12-27: 火星車 sits inside 火星, and SpaceX's rockets that come back inside 火箭; neither is on the
  // 宇宙 shelf.
  {
    id: 'space-telescopes',
    category: 'space',
    title: { zh: '為什麼要把望遠鏡送上太空？', en: 'Why do we send telescopes into space?' },
    scene: 'space-telescopes',
    facts: [
      {
        focus: 'air',
        source: SCOPE_WHY_NASA,
        text: {
          little: { zh: '太空望遠鏡在空氣上面，看星星更清楚。', en: 'Above the air, a space telescope sees stars clearly.' },
          middle: {
            zh: '地球的空氣一直在流動，讓星星看起來一閃一閃、有點模糊。哈伯太空望遠鏡在空氣上面，看到的星光很穩定。',
            en: 'Earth\'s air keeps moving, so stars twinkle and look a little blurry. The Hubble Space Telescope is above the air, so the starlight it sees is steady.',
          },
          big: {
            zh: '地球的空氣一直在流動，讓地上望遠鏡拍的照片變模糊，也讓星星一閃一閃。空氣還會擋住一些光，像紫外線。哈伯太空望遠鏡在空氣上面，看到的星光很穩定，也收得到紫外線。',
            en: 'Earth\'s moving air blurs the pictures taken by telescopes on the ground, and makes stars twinkle. The air also blocks some kinds of light, such as ultraviolet. The Hubble Space Telescope is above the air, so its starlight is steady, and ultraviolet light reaches it too.',
          },
        },
      },
      {
        focus: 'mirror',
        source: SCOPE_WEBB_FACTS_NASA,
        text: {
          little: { zh: '韋伯望遠鏡有一面很大的金色鏡子。', en: 'The Webb Space Telescope has a very big gold mirror.' },
          middle: {
            zh: '韋伯的大鏡子是 18 塊鏡子拼起來的。它太大了，裝不進火箭，所以先摺起來，到太空再打開。',
            en: 'Webb\'s big mirror is made of 18 pieces. It was too big for the rocket, so it was folded and opened in space.',
          },
          big: {
            zh: '韋伯的主鏡大約 6.5 公尺寬，由 18 塊鍍金的鏡子拼成。它太大了，只好像摺紙一樣摺起來放進火箭，到了太空再打開。韋伯在 2021 年的聖誕節發射。',
            en: 'Webb\'s main mirror is about 6.5 metres across, made of 18 gold-coated pieces. It was too big for the rocket, so it was folded like origami and opened in space. Webb was launched on Christmas Day, 2021.',
          },
        },
      },
      {
        focus: 'shield',
        source: SCOPE_WEBB_SPACE_PLACE,
        text: {
          little: { zh: '韋伯的遮陽罩大約跟網球場一樣大。', en: 'Webb\'s sunshield is about as big as a tennis court.' },
          middle: {
            zh: '韋伯看的是紅外線，紅外線照在身上，我們會覺得熱熱的。遮陽罩擋住太陽，保護韋伯的鏡子和相機。',
            en: 'Webb looks for infrared light, which we can feel as heat. Its sunshield blocks the Sun to protect Webb\'s mirrors and cameras.',
          },
          big: {
            zh: '韋伯看的是紅外線，紅外線照在身上會覺得熱，韋伯的相機對太陽的熱很敏感。所以它有一個像網球場那麼大的遮陽罩。遮陽罩向著太陽的那一面，和背著太陽的那一面，溫度相差超過攝氏 300 度。',
            en: 'Webb looks for infrared light, which we can feel as heat, and its cameras are sensitive to the Sun\'s heat. So it has a sunshield about the size of a tennis court. The side facing the Sun is more than 300 °C warmer than the shady side.',
          },
        },
      },
    ],
    deeper: {
      focus: 'mirror',
      source: SCOPE_BACK_IN_TIME_NASA,
      text: {
        zh: '光要花時間，才能跑到我們這裡。很遠的星系發出的光，跑了幾十億年才到。所以韋伯看到的，是這些星系很久很久以前的樣子。',
        en: 'Light takes time to travel across space to us. Light from very far galaxies has travelled for billions of years. So Webb sees those galaxies as they were long, long ago.',
      },
    },
    quiz: {
      question: { zh: '為什麼要把望遠鏡送上太空？', en: 'Why do we send telescopes into space?' },
      answers: [
        { zh: '空氣會讓星星看起來模糊', en: 'The air makes stars look blurry' },
        { zh: '望遠鏡在太空不會壞', en: 'Telescopes never break in space' },
      ],
      correct: 0,
    },
  },
  {
    id: 'mars-rover',
    category: 'space',
    inside: 'mars',
    title: { zh: '火星車', en: 'Mars rovers' },
    scene: 'mars-rover',
    facts: [
      {
        focus: 'wheels',
        source: ROVER_PARTS_NASA,
        text: {
          little: { zh: '火星車有六個輪子。', en: 'A Mars rover has six wheels.' },
          middle: {
            zh: '毅力號火星車有六個輪子，每個輪子都有自己的馬達。前面和後面的輪子還能轉彎。',
            en: 'The Perseverance rover has six wheels, and each wheel has its own motor. The front and back wheels can also steer.',
          },
          big: {
            zh: '毅力號有六個鋁做的輪子，每個都有自己的馬達。特別的懸吊系統，讓六個輪子在高低不平的地上都踩得穩。在平地上，它最快每小時也只走大約 152 公尺。',
            en: 'Perseverance has six aluminium wheels, each with its own motor. A special suspension keeps all six wheels on bumpy ground. On flat ground its top speed is only about 152 metres an hour.',
          },
        },
      },
      {
        focus: 'power',
        source: ROVER_PARTS_NASA,
        text: {
          little: { zh: '有的火星車用太陽能板發電。', en: 'Some rovers get power from solar panels.' },
          middle: {
            zh: '機會號用太陽能板發電。沙塵蓋住板子，電就變少了；有時候風會把沙塵吹掉。',
            en: 'Opportunity got power from solar panels. Dust covered the panels and cut the power, but sometimes the wind blew them clean.',
          },
          big: {
            zh: '機會號用太陽能板發電，所以沙塵暴一來，電就不夠用。毅力號不需要陽光，它帶著核能電源，把鈽放出的熱變成電。這個電源設計上能用大約 14 年。',
            en: 'Opportunity ran on solar panels, so dust storms left it short of power. Perseverance does not need sunlight, because it carries a nuclear power source that turns heat from plutonium into electricity. This power source is built to last about 14 years.',
          },
        },
      },
      {
        focus: 'distance',
        source: ROVER_OPPORTUNITY_NASA,
        text: {
          little: { zh: '機會號在火星上開了好遠好遠。', en: 'The rover Opportunity drove very far on Mars.' },
          middle: {
            zh: '機會號原本只計畫工作大約 90 天。結果它做了 14 年多，開了超過 45 公里。',
            en: 'Opportunity was planned to work for about 90 days. It kept going for more than 14 years and drove over 45 kilometres.',
          },
          big: {
            zh: '機會號原本只計畫工作大約 90 天，結果撐了 60 倍那麼久。它開了 45 公里多，是第一台在別的星球上開完馬拉松距離的車。2018 年一場大沙塵暴之後，它就再也沒有回音了。',
            en: "Opportunity was planned to work for about 90 days, but it lasted 60 times longer. It drove more than 45 kilometres, the first to go a marathon's distance on another world. After a huge dust storm in 2018, it never called home again.",
          },
        },
      },
    ],
    deeper: {
      focus: 'distance',
      source: ROVER_PERSEVERANCE_NASA,
      text: {
        zh: '毅力號會用鑽頭從岩石鑽出小石柱，封在管子裡。科學家希望以後把這些管子帶回地球，找找看很久以前有沒有小小的生命。',
        en: 'Perseverance drills small cores out of rocks and seals them in tubes. Scientists hope to bring the tubes back to Earth one day, to look for signs of tiny life from long ago.',
      },
    },
    quiz: {
      question: { zh: '機會號為什麼會電不夠用？', en: 'Why did Opportunity run short of power?' },
      answers: [
        { zh: '沙塵蓋住了太陽能板', en: 'Dust covered its solar panels' },
        { zh: '輪子壞掉了', en: 'Its wheels broke' },
      ],
      correct: 0,
    },
  },
  {
    id: 'reusable-rocket',
    category: 'space',
    inside: 'rocket',
    title: { zh: '會飛回來的火箭', en: 'Rockets that come back' },
    scene: 'reusable-rocket',
    facts: [
      {
        focus: 'landing',
        source: FALCON9_WIKI,
        text: {
          little: { zh: '這種火箭會飛回來，站著降落。', en: 'This rocket flies back and lands standing up.' },
          middle: {
            zh: 'SpaceX 的獵鷹 9 號送完東西後，下半截會飛回來。它伸出四隻腳，站著降落。',
            en: "SpaceX's Falcon 9 sends its bottom part back after launch. It opens four legs and lands standing up.",
          },
          big: {
            zh: '獵鷹 9 號的第一節分開後，會打開格子狀的小翅膀控制方向，再點火減速。最後它伸出四隻腳，降落在陸地上或海上的無人船上。2015 年 12 月，它第一次降落成功。',
            en: "After Falcon 9's first stage comes off, it opens grid fins to steer and fires its engines to slow down. Then it opens four legs and lands on the ground or on a drone ship at sea. The first landing worked in December 2015.",
          },
        },
      },
      {
        focus: 'reuse',
        source: FALCON9_WIKI,
        text: {
          little: { zh: '同一支火箭可以飛好多次。', en: 'The same rocket can fly many times.' },
          middle: {
            zh: '以前的火箭只能用一次。現在有一支獵鷹 9 號的第一節，已經飛了 30 次以上。',
            en: 'Rockets used to fly only once. Now one Falcon 9 first stage has flown more than 30 times.',
          },
          big: {
            zh: '2017 年 3 月，飛過的第一節火箭第一次再飛上太空。現在飛最多次的那一支，已經飛了 30 多次。不用每次都造新火箭，上太空就便宜多了。',
            en: 'In March 2017, a used first stage flew to space again for the first time. Now the busiest one has flown more than 30 times. Not building a new rocket every time makes going to space much cheaper.',
          },
        },
      },
      {
        focus: 'catch',
        source: STARSHIP_CATCH_WIKI,
        text: {
          little: { zh: '大火箭飛回來，被鐵塔的手臂接住。', en: 'A giant rocket flew back, and a tower caught it.' },
          middle: {
            zh: '星艦的超重型推進器更大，而且沒有腳。2024 年，它飛回發射塔，被兩隻像筷子的大手臂接住。',
            en: "Starship's Super Heavy booster is even bigger, and it has no legs. In 2024 it flew back to its tower and was caught by two arms like chopsticks.",
          },
          big: {
            zh: '2024 年 10 月，星艦的超重型推進器飛回發射場。它在空中幾乎停住，橫著移到發射塔旁邊，讓兩隻叫「筷子」的大手臂接住。所以它不需要降落用的腳。',
            en: "In October 2024, Starship's Super Heavy booster flew back to its launch site. It nearly hovered, slid sideways to the tower, and two big arms called “chopsticks” caught it. So this booster does not need landing legs.",
          },
        },
      },
    ],
    deeper: {
      focus: 'reuse',
      source: FALCON9_WIKI,
      text: {
        zh: '火箭頂端保護衛星的外殼叫做整流罩。它會打開降落傘，掉進海裡，再被船撈起來，也可以再飛好幾次。',
        en: 'The nose cone that protects the satellites is called a fairing. It falls back under parachutes into the sea, a ship picks it up, and it can fly again several times.',
      },
    },
    quiz: {
      question: { zh: '火箭飛回來再用一次，有什麼好處？', en: 'Why bring a rocket back and fly it again?' },
      answers: [
        { zh: '上太空變便宜', en: 'It makes going to space cheaper' },
        { zh: '火箭飛得比較快', en: 'It makes the rocket faster' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sound-on-mars',
    category: 'space',
    // Hank, 2026-12-27: moved from 物理 to sit inside 火星, beside 火星車.
    inside: 'mars',
    title: { zh: '在火星上說話會怎樣？', en: 'What would your voice sound like on Mars?' },
    scene: 'sound-on-mars',
    facts: [
      {
        focus: 'mics',
        source: SOUND_ON_MARS_NASA,
        text: {
          little: { zh: '火星上的探測車有麥克風。', en: 'A rover on Mars has microphones.' },
          middle: { zh: '毅力號探測車帶了兩個麥克風。它錄到了火星上的風聲。', en: 'NASA\'s Perseverance rover carries two microphones. It has recorded the sound of wind on Mars.' },
          big: {
            zh: '毅力號探測車帶了兩個麥克風，第一次直接錄下火星的聲音。它錄到了風聲和塵捲風的聲音。它也錄到自己的輪子壓過石頭的聲音。',
            en: 'NASA\'s Perseverance rover carries two microphones, so we can hear Mars directly for the first time. It has recorded Martian wind and whirling dust devils. It has also recorded its own wheels crunching over rocks.',
          },
        },
      },
      {
        focus: 'quiet',
        source: SOUND_ON_MARS_NASA,
        text: {
          little: { zh: '在火星上，聲音會變得比較小聲。', en: 'On Mars, sounds would be much quieter.' },
          middle: { zh: '火星的空氣很稀薄，所以聲音比較小。朋友要站近一點，才聽得到你。', en: 'The air on Mars is very thin, so sounds are softer. A friend would need to stand closer to hear you.' },
          big: {
            zh: '火星的空氣，比地球的稀薄大約一百倍。空氣這麼少，聲音聽起來比較小，也比較悶。朋友要站得比在地球上近很多，才聽得到一樣大聲。',
            en: 'The air on Mars is about 100 times less dense than on Earth. With so little air, sounds come out softer and more muffled. A friend would have to stand much closer to hear you as loudly as on Earth.',
          },
        },
      },
      {
        focus: 'slow',
        source: SOUND_ON_MARS_NASA,
        text: {
          little: { zh: '在火星上，聲音跑得比較慢。', en: 'Sound moves more slowly on Mars.' },
          middle: { zh: '火星很冷，聲音跑得比在地球上慢。你說的話，會晚一點點才傳到。', en: 'Mars is very cold, and sound moves more slowly there. Your words would reach a friend a tiny bit later.' },
          big: {
            zh: '在地球上，聲音每秒大約跑 340 公尺。火星很冷，聲音每秒只跑大約 240 公尺。站得近聽不出差別，離得遠就可能發現。',
            en: 'On Earth, sound travels about 340 metres each second. On cold Mars, it travels only about 240 metres each second. Up close you would not notice, but far away you might.',
          },
        },
      },
    ],
    deeper: {
      focus: 'quiet',
      source: SOUND_ON_MARS_NASA,
      text: {
        zh: '火星的空氣有 96% 是二氧化碳，會吸收高音。所以哨子聲、鈴聲和鳥叫聲，在火星上幾乎聽不見。只有低沉的聲音，才能傳得比較遠。',
        en: 'Mars\'s air is 96% carbon dioxide, which soaks up high-pitched sounds. So whistles, bells and bird songs would be almost impossible to hear there. Only low sounds would travel far.',
      },
    },
    quiz: {
      question: { zh: '在火星上，聲音聽起來會怎樣？', en: 'How would sounds be on Mars?' },
      answers: [
        { zh: '比較小聲', en: 'Quieter' },
        { zh: '比較大聲', en: 'Louder' },
      ],
      correct: 0,
    },
  },
  {
    id: 'alien-life',
    category: 'space',
    title: { zh: '外星有生命嗎？', en: 'Is there life on other planets?' },
    scene: 'alien-life',
    facts: [
      {
        focus: 'europa',
        source: ALIEN_EUROPA_NASA,
        text: {
          little: { zh: '我們知道的生命，都需要水。', en: 'All the life we know needs water.' },
          middle: {
            zh: '我們知道的生命，需要液態水、碳和氧這些材料，還有能量。木星的衛星木衛二，冰下面可能有鹹鹹的海。',
            en: "Life as we know it needs liquid water, building blocks like carbon and oxygen, and energy. Jupiter's moon Europa may have a salty ocean under its ice.",
          },
          big: {
            zh: '科學家說，要找生命，就要找液態水、化學元素（像碳和氧）和能量。木星的衛星木衛二，冰殼下面可能有一片鹹鹹的大海。那片海的水，可能是地球所有海洋的兩倍那麼多！',
            en: "Scientists say to look for three things: liquid water, chemical elements like carbon and oxygen, and energy. Under the icy crust of Jupiter's moon Europa, there may be a salty ocean. It may hold about twice as much water as all of Earth's oceans!",
          },
        },
      },
      {
        focus: 'mars',
        source: ALIEN_MARS_NASA,
        text: {
          little: { zh: '很久以前，火星上有湖。', en: 'Long ago, Mars had a lake.' },
          middle: {
            zh: '很久很久以前，火星上有河流和湖。毅力號探測車在那裡找古代小生物的痕跡。',
            en: 'Long, long ago, rivers made a lake on Mars. The Perseverance rover looks there for signs of tiny ancient life.',
          },
          big: {
            zh: '35億多年前，河水流進火星上的一個大坑，變成了湖。毅力號探測車在那裡尋找古代微生物留下的痕跡。它還收集岩石樣本，也許以後會被帶回地球研究。',
            en: 'More than 3.5 billion years ago, rivers filled a crater on Mars and made a lake. The Perseverance rover is searching there for signs of ancient microscopic life. It also collects rock samples that a future mission may bring to Earth.',
          },
        },
      },
      {
        focus: 'far-planets',
        source: ALIEN_EXOPLANETS_NASA,
        text: {
          little: { zh: '我們還沒找到外星生命。', en: 'We have not found life out there yet.' },
          middle: {
            zh: '科學家在別的星星旁邊，找到好幾千顆行星。可是到現在，還沒找到任何外星生命。',
            en: 'Scientists have found thousands of planets around other stars. But so far, we have found no life beyond Earth.',
          },
          big: {
            zh: '科學家已經找到好幾千顆繞著別的星星轉的行星。有些行星離它的星星剛剛好，表面可能有液態水。不過到現在，我們只知道地球上有生命，所以科學家還在繼續找。',
            en: 'Scientists have found thousands of planets that go around other stars. Some are at just the right distance for liquid water on the surface. But so far, the only life we know of is on Earth, so scientists keep looking.',
          },
        },
      },
    ],
    deeper: {
      focus: 'europa',
      source: ALIEN_ENCELADUS_NASA,
      text: {
        zh: '土星的衛星土衛二，冰下面也有一片海。它會把海水噴到太空，太空船可以飛過去採樣。它有生命需要的大部分化學材料。',
        en: "Saturn's moon Enceladus also has an ocean under its ice. It sprays its ocean water out into space, where spacecraft can sample it. It has most of the chemicals that life needs.",
      },
    },
    quiz: {
      question: { zh: '科學家找到外星生命了嗎？', en: 'Have scientists found life beyond Earth yet?' },
      answers: [
        { zh: '還沒有，還在找', en: 'Not yet, they keep looking' },
        { zh: '找到了，在月亮上', en: 'Yes, on the Moon' },
        { zh: '找到了，在太陽上', en: 'Yes, on the Sun' },
      ],
      correct: 0,
    },
  },
  {
    id: 'round-earth',
    category: 'space',
    title: { zh: '地球為什麼是圓的？', en: 'Why is Earth round?' },
    scene: 'round-earth',
    facts: [
      {
        focus: 'gravity',
        source: ROUND_SPACE_PLACE,
        text: {
          little: { zh: '重力從四面八方，把地球拉成圓球。', en: 'Gravity pulls from all sides and makes Earth a ball.' },
          middle: {
            zh: '地球的重力從每一邊，一樣地往中心拉。所以大大的地球，就變成了一顆球。',
            en: "Earth's gravity pulls equally from every side, towards the centre. So big Earth becomes a ball.",
          },
          big: {
            zh: '行星形成時，太空裡的東西撞在一起、黏成一團。東西夠多了，重力就變強，從每一邊一樣地往中心拉。這樣拉出來的形狀，就是一顆球。',
            en: 'Planets form when bits in space bump and clump together. With enough stuff, gravity gets strong and pulls equally from all sides, towards the centre. That pull makes a ball shape, called a sphere.',
          },
        },
      },
      {
        focus: 'asteroid',
        source: ROUND_ASTEROIDS_NASA,
        text: {
          little: { zh: '小小的小行星，常常凹凸不平。', en: 'Small asteroids are often lumpy, not round.' },
          middle: {
            zh: '小行星太小了，重力不夠強。它拉不成圓球，所以常常是凹凸不平的。',
            en: 'Small asteroids do not have enough gravity. They cannot pull themselves into balls, so many are lumpy.',
          },
          big: {
            zh: '很重的東西，例如行星，重力夠強，能把自己拉成球。很多比較小的東西沒辦法，就變成小行星、彗星或小衛星。所以大多數小行星的形狀是長長的、凹凸不平的，或尖尖的。',
            en: 'Things with a lot of mass, like planets, have enough gravity to pull themselves into balls. Many smaller things could not, and became asteroids, comets or small moons. So most asteroids are oblong, bumpy or jagged.',
          },
        },
      },
      {
        focus: 'spin',
        source: ROUND_SPACE_PLACE,
        text: {
          little: { zh: '地球會轉，中間鼓出來一點點。', en: 'Earth spins, so its middle bulges a tiny bit.' },
          middle: {
            zh: '地球一直在轉，赤道上的東西想往外甩。所以地球的中間，比上下寬一點點。',
            en: 'Earth keeps spinning, and stuff at the equator wants to fling out. So Earth is a tiny bit wider in the middle.',
          },
          big: {
            zh: '赤道在南北極的正中間，地球轉的時候，那裡跑得最遠、最快。東西想往外甩，就像輪胎甩出泥巴，但重力把它拉住。所以地球中間只厚了 0.3%，幾乎是圓的。',
            en: 'The equator is halfway between the poles, and as Earth spins, things there travel farthest and fastest. Stuff wants to fly out, like mud off a tyre, but gravity holds it in. So Earth is only 0.3% thicker in the middle, almost round.',
          },
        },
      },
    ],
    deeper: {
      focus: 'spin',
      source: ROUND_SPACE_PLACE,
      text: {
        zh: '土星又大又轉得很快，所以它是太陽系中間鼓得最多的行星。它的中間厚了 10.7%，像一顆被人坐扁的籃球。',
        en: 'Saturn is big and spins really fast, so it bulges the most of all the planets. It is 10.7% thicker around the middle, like a basketball someone is sitting on.',
      },
    },
    quiz: {
      question: { zh: '是什麼把地球拉成圓球？', en: 'What pulls Earth into a ball?' },
      answers: [
        { zh: '重力', en: 'Gravity' },
        { zh: '風', en: 'The wind' },
        { zh: '月亮', en: 'The Moon' },
      ],
      correct: 0,
    },
  },
]
