import type { Topic } from './types.ts'

const WATER_CYCLE = 'https://www.noaa.gov/education/resource-collections/freshwater/water-cycle'
const LIGHTNING_OVERVIEW = 'https://www.weather.gov/safety/lightning-science-overview'
const THUNDER = 'https://www.weather.gov/safety/lightning-science-thunder'
const LIGHTNING_SAFETY = 'https://www.weather.gov/safety/lightning-safety'
const RAINBOW_GLOSSARY = 'https://forecast.weather.gov/glossary.php?word=Rainbow'
const RAINBOW_SIMULATOR = 'https://www.nesdis.noaa.gov/about/k-12-education/optical-phenomena/rainbow-simulator'
const CLOUDS = 'https://www.noaa.gov/jetstream/clouds'
const CLOUDS_FORM = 'https://www.noaa.gov/jetstream/clouds/how-clouds-form'
const CLOUD_TYPES = 'https://www.noaa.gov/jetstream/clouds/four-core-types-of-clouds'
const TYPHOON_CWA_KIDS = 'https://pweb.cwa.gov.tw/PopularScience/wt/wt_14.html'
const TYPHOON_CWA_FAQ = 'https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/index.html'
const TORNADO_BASICS = 'https://www.nssl.noaa.gov/education/svrwx101/tornadoes/'
const TORNADO_FAQ = 'https://www.nssl.noaa.gov/education/svrwx101/tornadoes/faq/'
const TORNADO_SAFETY = 'https://www.weather.gov/safety/tornado-during'
const SEASONS_TILT = 'https://www.planetary.org/articles/solstices-equinoxes-and-seasons'
const SEASONS_NOAA = 'https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/why-does-earth-have-seasons'
const AURORA_MAGNET_JAXA = 'https://iss.jaxa.jp/kids/en/space/502.html'
const AURORA_SPACEPLACE = 'https://spaceplace.nasa.gov/aurora/en/'
const AURORA_COLORS_NASA = 'https://science.nasa.gov/sun/auroras/'
const TAM_SOLSTICE_2025 ='https://tam.gov.taipei/News_Content.aspx?n=B64052C7930D4913&sms=2CF1F5E2E0B96411&s=C881A8681CC67490'

export const TOPICS: Topic[] = [
  {
    id: 'water-cycle',
    category: 'weather',
    title: { zh: '雨是怎麼來的？', en: 'How rain forms' },
    scene: 'water-cycle',
    facts: [
      {
        focus: 'evaporation',
        source: WATER_CYCLE,
        text: {
          little: { zh: '太陽讓海裡的水變成水氣。', en: 'Sunshine turns sea water into water vapor.' },
          middle: { zh: '水吸收太陽的能量後，會變成空氣裡的水氣。', en: 'When water soaks up energy from the Sun, it turns into water vapor in the air.' },
          big: {
            zh: '海洋、水坑，連落下的雨滴都會蒸發。水吸收太陽或空氣的能量後，就變成水氣。',
            en: 'Water in the ocean, in a puddle, and even in falling rain can evaporate. It turns into water vapor when it soaks up energy from the Sun or the air.',
          },
        },
      },
      {
        focus: 'condensation',
        source: WATER_CYCLE,
        text: {
          little: { zh: '水氣變成小水滴，就成了雲。', en: 'Water vapor turns into tiny drops that make clouds.' },
          middle: { zh: '空氣裡的水氣太多時，會凝結成小水滴，變成雲。', en: 'When the air has too much water vapor, the vapor turns into tiny drops. The drops make clouds.' },
          big: {
            zh: '空氣能裝多少水氣，要看溫度。水氣太多時，就凝結成小水滴。很多小水滴聚在一起，就是雲。',
            en: 'How much water vapor the air can hold depends on its temperature. When there is more vapor than the air can hold, it condenses into droplets. These droplets form clouds.',
          },
        },
      },
      {
        focus: 'precipitation',
        source: WATER_CYCLE,
        text: {
          little: { zh: '雲裡的水會變成雨落下來。', en: 'Water in clouds falls back down as rain.' },
          middle: { zh: '雲裡的水最後會變成雨或雪，落回地面。', en: 'Water in clouds falls back to Earth as rain or snow.' },
          big: {
            zh: '雲裡的水最後會變成雨或雪，落回地面。雨水流進河流和湖泊，也會滲進土裡。然後水又會再蒸發，一直循環下去。',
            en: 'Water in clouds falls back to Earth as rain or snow. It flows into streams and lakes or soaks into the ground. Then it can evaporate again, and the cycle keeps going.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '水氣變成什麼，就成了雲？', en: 'What does water vapor turn into to make clouds?' },
      answers: [
        { zh: '小水滴', en: 'Tiny water drops' },
        { zh: '小石頭', en: 'Tiny stones' },
      ],
      correct: 0,
    },
  },
  {
    id: 'lightning',
    category: 'weather',
    title: { zh: '閃電和打雷', en: 'Lightning and thunder' },
    scene: 'lightning',
    facts: [
      {
        focus: 'spark',
        source: LIGHTNING_OVERVIEW,
        text: {
          little: { zh: '閃電是一道超大的電火花。', en: 'Lightning is a huge electric spark.' },
          middle: { zh: '雷雨雲裡的冰粒互相碰撞，會帶電。電累積太多時，就放出閃電。', en: 'In a storm cloud, bits of ice bump into each other and get charged. When too much charge builds up, lightning flashes.' },
          big: {
            zh: '雷雨雲中間，小冰晶和冰雹互相碰撞而帶電。輕的冰晶帶正電，被上升的空氣帶到雲頂。正負電差太大時，就會突然放電，這就是閃電。',
            en: 'In the middle of a storm cloud, ice crystals and small hail crash together and become charged. Light ice crystals get a positive charge and are carried to the top. When the difference in charge gets too big, electricity rushes out very fast: that is lightning.',
          },
        },
      },
      {
        focus: 'thunder',
        source: THUNDER,
        text: {
          little: { zh: '閃電讓空氣變熱，發出雷聲。', en: 'Lightning heats the air and makes thunder.' },
          middle: { zh: '閃電讓空氣一下子變得很熱、很快膨脹。這樣就發出轟隆的雷聲。', en: 'Lightning heats the air so fast that the air expands quickly. This makes the sound we hear as thunder.' },
          big: {
            zh: '閃電經過的空氣，可以熱到大約攝氏 2 萬 8 千度，比太陽表面熱 5 倍。空氣急速膨脹又收縮，就產生雷聲。',
            en: 'Air in a lightning channel can reach about 27,800 °C, five times hotter than the Sun’s surface. The air expands and then shrinks very fast, and that makes thunder.',
          },
        },
      },
      {
        focus: 'safety',
        source: LIGHTNING_SAFETY,
        text: {
          little: { zh: '聽到打雷，要趕快進到屋裡！', en: 'If you hear thunder, go inside right away!' },
          middle: { zh: '打雷的時候，外面沒有安全的地方。聽到雷聲，就要進到屋裡。', en: 'No place outside is safe when a thunderstorm is near. If you hear thunder, go indoors.' },
          big: {
            zh: '雷雨在附近時，戶外沒有安全的地方。聽得到雷聲，代表你可能在閃電打得到的範圍內。所以一聽到雷聲，就要馬上進到室內。',
            en: 'There is no safe place outside when thunderstorms are nearby. If you can hear thunder, you are likely close enough for lightning to strike you. So go indoors as soon as you hear it.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '聽到打雷時，應該怎麼做？', en: 'What should you do when you hear thunder?' },
      answers: [
        { zh: '進到屋裡', en: 'Go indoors' },
        { zh: '躲到大樹下', en: 'Stand under a big tree' },
      ],
      correct: 0,
    },
  },
  {
    id: 'rainbow',
    category: 'weather',
    title: { zh: '彩虹', en: 'Rainbows' },
    scene: 'rainbow',
    facts: [
      {
        focus: 'colors',
        source: RAINBOW_GLOSSARY,
        text: {
          little: { zh: '彩虹有七種顏色，從紅到紫。', en: 'A rainbow has seven colors, from red to violet.' },
          middle: { zh: '彩虹有紅、橙、黃、綠、藍、靛、紫。它常在下雨時或雨剛停時出現。', en: 'A rainbow has red, orange, yellow, green, blue, indigo and violet. It shows up during or just after a rain shower.' },
          big: {
            zh: '彩虹是一道發光的彎弧，有紅橙黃綠藍靛紫七色。陽光照過雨滴或水霧時，才看得到它。彩虹總是在太陽對面的天空，所以太陽會在你背後。',
            en: 'A rainbow is a bright arc with red, orange, yellow, green, blue, indigo and violet. You see it when sunlight shines through raindrops or spray. It is always on the side of the sky away from the Sun, so the Sun is behind you.',
          },
        },
      },
      {
        focus: 'drops',
        source: RAINBOW_SIMULATOR,
        text: {
          little: { zh: '陽光照進雨滴，就分成好多顏色。', en: 'Sunlight goes into raindrops and splits into colors.' },
          middle: { zh: '陽光進入水滴時會轉彎，再從水滴後面反彈出來。光就這樣分成不同顏色。', en: 'Sunlight bends as it goes into a water drop, then bounces off the back. This splits the light into colors.' },
          big: {
            zh: '光在水裡走得比在空氣裡慢，所以進入水滴時會轉彎。光碰到水滴後面反彈，出來時又轉彎一次。這樣轉彎就像三稜鏡，把光分成不同顏色。',
            en: 'Light travels slower in water than in air, so it bends when it enters a water drop. It bounces off the back of the drop and bends again on the way out. This bending splits the light into colors, like a prism.',
          },
        },
      },
      {
        focus: 'double',
        source: RAINBOW_SIMULATOR,
        text: {
          little: { zh: '有時候會看到兩道彩虹！', en: 'Sometimes you can see two rainbows!' },
          middle: { zh: '第二道彩虹在第一道上面，顏色比較淡。它的顏色順序是反過來的。', en: 'A second rainbow can appear above the main one. It is fainter, and its colors are in the opposite order.' },
          big: {
            zh: '主虹的紅色在最上面，第二道彩虹的紅色在最下面。陽光在雨滴裡反彈兩次，就形成第二道彩虹。每反彈一次就少掉一些光，所以它比較淡。',
            en: 'The main rainbow has red on top, but the second rainbow has red on the bottom. It forms when sunlight bounces twice inside raindrops. Some light is lost with each bounce, so it looks fainter.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '看到彩虹時，太陽在哪裡？', en: 'When you see a rainbow, where is the Sun?' },
      answers: [
        { zh: '在你背後', en: 'Behind you' },
        { zh: '在彩虹裡面', en: 'Inside the rainbow' },
      ],
      correct: 0,
    },
  },
  {
    id: 'clouds',
    category: 'weather',
    title: { zh: '雲', en: 'Clouds' },
    scene: 'clouds',
    facts: [
      {
        focus: 'droplets',
        source: CLOUDS,
        text: {
          little: { zh: '雲是很多很小的水滴或冰。', en: 'Clouds are made of tiny bits of water or ice.' },
          middle: { zh: '雲是由很多小水滴或小冰粒組成的。空氣裡的水氣凝結，就形成雲。', en: 'Clouds are made of many tiny bits of water or ice. They form when water vapor in the air condenses.' },
          big: {
            zh: '雲是由很多小水滴或小冰粒組成的。雲可以重達幾千萬噸，卻還是飄在空中。時速高達 240 公里的風，可以吹著雲走。',
            en: 'Clouds are made of many tiny bits of water or ice. Clouds can weigh tens of millions of tons, yet they float. Winds of up to 240 kilometres per hour can carry them along.',
          },
        },
      },
      {
        focus: 'seeds',
        source: CLOUDS_FORM,
        text: {
          little: { zh: '每顆雲滴裡面都有灰塵或鹽。', en: 'Each cloud drop has dust or salt inside.' },
          middle: { zh: '空氣往上升會變冷。水氣就附在灰塵或鹽粒上，變成雲滴。', en: 'Rising air gets cooler. Then water vapor sticks to bits of dust or salt and becomes cloud drops.' },
          big: {
            zh: '空氣上升時會膨脹而變冷。冷到一定程度，水氣就凝結在灰塵、泥土或鹽的小顆粒上。所以每顆雲滴的中心，都有一粒灰塵或鹽。',
            en: 'As air rises, it expands and cools. When it is cool enough, water vapor condenses onto tiny bits of dust, dirt or salt. So every cloud droplet has a speck at its center.',
          },
        },
      },
      {
        focus: 'shapes',
        source: CLOUD_TYPES,
        text: {
          little: { zh: '積雲白白的，像一團團棉花。', en: 'Puffy cumulus clouds look like cotton balls.' },
          middle: { zh: '積雲像一團團棉花，層雲像一條大毯子。下雨的雲通常最厚。', en: 'Cumulus clouds look like cotton balls, and stratus clouds spread like a blanket. Rain clouds are usually the thickest.' },
          big: {
            zh: '積雲像蓬鬆的棉花球，層雲像鋪開的毯子。卷雲由冰晶組成，又高又細，像一絲絲頭髮。大部分的雨，都是從最厚的雨雲落下來的。',
            en: 'Cumulus clouds look like fluffy cotton balls, and stratus clouds spread like a blanket. Cirrus clouds are high and wispy like hair, and made of ice crystals. Most rain falls from nimbus clouds, which are usually the thickest.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '雲是由什麼組成的？', en: 'What are clouds made of?' },
      answers: [
        { zh: '小水滴或冰', en: 'Tiny bits of water or ice' },
        { zh: '棉花', en: 'Cotton' },
      ],
      correct: 0,
    },
  },
  {
    id: 'typhoon',
    category: 'weather',
    title: { zh: '颱風', en: 'Typhoons' },
    scene: 'typhoon',
    facts: [
      {
        focus: 'ocean',
        source: TYPHOON_CWA_KIDS,
        text: {
          little: { zh: '颱風在溫暖的海上形成。', en: 'Typhoons form over warm tropical seas.' },
          middle: { zh: '夏天熱帶的海水很溫暖，熱空氣大量上升。四周的空氣流過來，就轉成大漩渦。', en: 'In summer, tropical seas are warm, and lots of hot air rises. Air rushes in from all around and starts to spin.' },
          big: {
            zh: '熱帶海面上的熱空氣上升，四周空氣流進來補充並旋轉。地面最大風速達到每小時 62 公里以上，就叫颱風。平均一年大約有 3 到 4 個颱風侵襲臺灣。',
            en: 'Over warm tropical seas, hot air rises, and air from around it rushes in and spins. When the strongest winds near the ground reach 62 kilometres per hour or more, it is called a typhoon. On average, about 3 or 4 typhoons hit Taiwan each year.',
          },
        },
      },
      {
        focus: 'spin',
        source: TYPHOON_CWA_KIDS,
        text: {
          little: { zh: '颱風是一個轉圈圈的大風暴。', en: 'A typhoon is a huge spinning storm.' },
          middle: { zh: '颱風轉起來像一個大陀螺。在北半球，颱風底層的風是反時針轉的。', en: 'A typhoon spins like a giant top. In the northern half of the world, its winds turn counterclockwise.' },
          big: {
            zh: '颱風的半徑可以從 100 公里大到 300 到 400 公里。這差不多是臺北到高雄的距離。在北半球，颱風底層的風是反時針旋轉的。',
            en: 'A typhoon’s radius can be from 100 kilometres up to 300 or 400 kilometres. That is about the distance from Taipei to Kaohsiung. In the Northern Hemisphere, its winds near the ground turn counterclockwise.',
          },
        },
      },
      {
        focus: 'eye',
        source: TYPHOON_CWA_FAQ,
        text: {
          little: { zh: '颱風中間有一個安靜的颱風眼。', en: 'The middle of a typhoon has a calm eye.' },
          middle: { zh: '風雨突然停了，可能是颱風眼經過。大約 20 到 30 分鐘後，風雨會再來。', en: 'If the wind and rain suddenly stop, the eye may be passing. In about 20 to 30 minutes, the storm comes back.' },
          big: {
            zh: '颱風眼裡沒有狂風暴雨，平均直徑大約 45 公里。眼經過時風雨會突然停，大約 20 到 30 分鐘後又會再來。所以風雨突然停了，不代表颱風已經走了。',
            en: 'Inside the eye there are no strong winds or heavy rain, and it is about 45 kilometres wide on average. When the eye passes, the storm stops suddenly, then returns in about 20 to 30 minutes. So a sudden calm does not mean the typhoon has gone.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '颱風的風雨突然停了，可能是什麼？', en: 'If a typhoon’s wind and rain suddenly stop, what may it be?' },
      answers: [
        { zh: '颱風眼經過', en: 'The eye passing over' },
        { zh: '颱風走了', en: 'The typhoon has gone' },
      ],
      correct: 0,
    },
  },
  {
    id: 'tornado',
    category: 'weather',
    title: { zh: '龍捲風', en: 'Tornadoes' },
    scene: 'tornado',
    facts: [
      {
        focus: 'funnel',
        source: TORNADO_BASICS,
        text: {
          little: { zh: '龍捲風是一根轉得很快的空氣柱子。', en: 'A tornado is a fast-spinning column of air.' },
          middle: {
            zh: '龍捲風從雷雨雲往下伸，一直碰到地面。如果還沒碰到地面，就叫做漏斗雲。',
            en: 'A tornado reaches down from a thunderstorm cloud all the way to the ground. If it has not touched the ground, it is called a funnel cloud.',
          },
          big: {
            zh: '龍捲風是一根很窄、轉得很猛的空氣柱，從雷雨雲一直連到地面。最強的龍捲風，常常來自會旋轉的大雷雨，叫做超大胞。科學家到現在還沒有完全弄懂龍捲風怎麼形成。',
            en: 'A tornado is a narrow, violently spinning column of air that reaches from a thunderstorm to the ground. The strongest ones often come from big rotating thunderstorms called supercells. Scientists still do not fully understand how tornadoes form.',
          },
        },
      },
      {
        focus: 'wind',
        source: TORNADO_FAQ,
        text: {
          little: { zh: '龍捲風的風非常非常強。', en: 'A tornado’s winds are very, very strong.' },
          middle: {
            zh: '龍捲風很窄，常常只有大約 90 公尺寬。可是最強的龍捲風，風速每小時可以到大約 480 公里。',
            en: 'A tornado is narrow, often only about 90 metres across. But in the strongest tornadoes, the wind can reach about 480 kilometres per hour.',
          },
          big: {
            zh: '龍捲風常常只有大約 90 公尺寬，平均只維持大約 5 分鐘。測到最快的風速，是 1999 年美國奧克拉荷馬州的每小時大約 512 公里。龍捲風不像颱風，它沒有「眼」。',
            en: 'A tornado is often only about 90 metres wide, and on average it lasts about five minutes. The fastest wind measured in one was about 512 kilometres per hour, in Oklahoma, USA, in 1999. Unlike a typhoon, a tornado has no eye.',
          },
        },
      },
      {
        focus: 'safety',
        source: TORNADO_SAFETY,
        text: {
          little: { zh: '龍捲風來了，要躲進沒有窗戶的小房間。', en: 'In a tornado, hide in a room with no windows.' },
          middle: {
            zh: '有龍捲風警報時，要躲到地下室，或沒有窗戶的室內房間。',
            en: 'In a tornado warning, go to a basement, or an inside room with no windows.',
          },
          big: {
            zh: '有龍捲風警報時，要躲到地下室、避難室，或遠離窗戶的室內房間。不要待在體育館、禮堂這種大空間。工具間、帳篷和組合屋都不安全。',
            en: 'In a tornado warning, go to a basement, a safe room, or an inside room away from windows. Stay out of big open rooms like gyms and halls. Sheds, tents and mobile homes are not safe.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '龍捲風來了，躲在哪裡最安全？', en: 'If a tornado comes, where is the safest place to hide?' },
      answers: [
        { zh: '沒有窗戶的室內房間', en: 'An inside room with no windows' },
        { zh: '窗戶旁邊', en: 'Next to a window' },
      ],
      correct: 0,
    },
  },
  {
    id: 'seasons',
    category: 'weather',
    title: { zh: '為什麼有四季', en: 'Why we have four seasons' },
    scene: 'seasons',
    facts: [
      {
        focus: 'tilt',
        source: SEASONS_TILT,
        text: {
          little: { zh: '地球是斜斜的，所以有四季。', en: 'Earth is tilted, and that gives us seasons.' },
          middle: {
            zh: '地球斜斜的繞著太陽轉。地球的北半邊斜向太陽時，臺灣就是夏天。',
            en: 'Earth leans as it goes around the Sun. When the north half leans toward the Sun, it is summer in Taiwan.',
          },
          big: {
            zh: '地球的自轉軸是斜的，而且一直指向同一個方向。北半球斜向太陽時，陽光照得比較直，白天也比較長，就是夏天。斜離太陽時，陽光比較斜，白天比較短，就是冬天。',
            en: 'Earth’s axis is tilted, and it always points the same way as Earth goes around the Sun. When the north half tilts toward the Sun, sunlight hits it more directly and days are longer: summer. When it tilts away, sunlight is more slanted and days are shorter: winter.',
          },
        },
      },
      {
        focus: 'not-distance',
        source: SEASONS_NOAA,
        text: {
          little: { zh: '離太陽比較近，不會變成夏天。', en: 'Being closer to the Sun does not make summer.' },
          middle: { zh: '地球每年一月離太陽最近。那時臺灣卻是冬天！', en: 'Earth is closest to the Sun in January. But that is winter in Taiwan!' },
          big: {
            zh: '地球每年一月離太陽最近，那時臺灣卻是冬天。十二月時，換南半球斜向太陽，所以南半球是夏天。十二月去南半球的南非玩，要帶泳衣，不用帶滑雪板。',
            en: 'Earth is closest to the Sun in January, yet that is winter in Taiwan. In December the south half tilts toward the Sun, so it has summer. If you visit South Africa in December, pack a swimsuit, not skis.',
          },
        },
      },
      {
        focus: 'noon-sun',
        source: TAM_SOLSTICE_2025,
        text: {
          little: { zh: '夏天中午影子短，冬天中午影子長。', en: 'Noon shadows are short in summer and long in winter.' },
          middle: {
            zh: '夏至大約在 6 月 21 日。這天中午，站在北回歸線上，幾乎看不到自己的影子。',
            en: 'The summer solstice comes around June 21. At noon that day, people on the Tropic of Cancer have almost no shadow.',
          },
          big: {
            zh: '夏至中午，太陽幾乎在北回歸線的正上方，影子幾乎不見了。北回歸線經過嘉義水上和花蓮瑞穗，那裡都有標誌。冬天中午太陽比較低，影子就比較長。',
            en: 'At noon on the summer solstice, the Sun is almost straight above the Tropic of Cancer, so shadows nearly vanish. The line crosses Shuishang in Chiayi and Ruisui in Hualien, which have markers. At noon in winter the Sun is lower, so shadows are longer.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '地球離太陽最近的時候，臺灣是什麼季節？', en: 'When Earth is closest to the Sun, what season is it in Taiwan?' },
      answers: [
        { zh: '冬天', en: 'Winter' },
        { zh: '夏天', en: 'Summer' },
      ],
      correct: 0,
    },
  },
  {
    id: 'aurora',
    category: 'weather',
    title: { zh: '極光是怎麼來的？', en: 'How do auroras happen?' },
    scene: 'aurora',
    facts: [
      {
        focus: 'magnet',
        source: AURORA_MAGNET_JAXA,
        text: {
          little: { zh: '地球就像一塊超大的磁鐵。', en: 'Earth is like a giant magnet.' },
          middle: { zh: '地球就像一塊超大的磁鐵。看不見的磁場，把整個地球包起來。', en: 'Earth is like a giant magnet. An invisible magnetic field wraps all the way around it.' },
          big: {
            zh: '地球本身就像一塊超大的磁鐵。磁鐵四周有看不見的磁場，地球四周也有。這個磁場像一面盾牌，幫我們擋住太空來的小粒子。',
            en: 'Earth itself acts like a huge magnet. A magnet has an invisible magnetic field around it, and so does Earth. This field works like a shield and keeps out tiny particles from space.',
          },
        },
      },
      {
        focus: 'particles',
        source: AURORA_SPACEPLACE,
        text: {
          little: { zh: '太陽來的小粒子，會飛向南北極。', en: 'Tiny bits from the Sun fly toward the poles.' },
          middle: { zh: '太陽除了光和熱，還會送出很小的粒子。地球的磁場把一些粒子帶到南北極。', en: 'Besides light and heat, the Sun sends out tiny particles. Earth\'s magnetic field guides some of them to the North and South Poles.' },
          big: {
            zh: '太陽除了光和熱，還一直送出很小的粒子。地球的磁場擋住了大部分，我們根本感覺不到。有些粒子會沿著磁場的線，滑進南北極附近的天空。',
            en: 'The Sun sends us light, heat and lots of tiny particles. Earth\'s magnetic field keeps most of them away, so we do not even notice them. Some particles slide along magnetic field lines into the sky near the North and South Poles.',
          },
        },
      },
      {
        focus: 'glow',
        source: AURORA_COLORS_NASA,
        text: {
          little: { zh: '小粒子撞到空氣，天空就會發光。', en: 'When the bits hit the air, the sky glows.' },
          middle: { zh: '粒子撞到高空的空氣，空氣就會發光。極光最常見的顏色是綠色。', en: 'When the particles hit air high above us, the air glows. The most common aurora color is green.' },
          big: {
            zh: '粒子撞到高空的氣體，氣體就會發出光來。氧氣在大約 100 公里高的地方發出綠光，更高的地方發出紅光。氮氣會發出藍光，極光的下緣還會有紫紅色。',
            en: 'When particles hit gases high in the air, the gases give off light. Oxygen glows green about 100 kilometres up, and red even higher. Nitrogen glows blue, and the lower edge can glow reddish-purple.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '極光最常出現在哪裡？', en: 'Where do auroras usually appear?' },
      answers: [
        { zh: '南北極附近', en: 'Near the North and South Poles' },
        { zh: '赤道附近', en: 'Near the equator' },
      ],
      correct: 0,
    },
  },
]
