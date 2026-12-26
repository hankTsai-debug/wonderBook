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
const CLOUD_COLOR = 'https://www.noaa.gov/jetstream/clouds/color-of-clouds'
const CLOUD_LOW_MO = 'https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/low-level-clouds'
const SKY_SPACEPLACE = 'https://spaceplace.nasa.gov/blue-sky/en/'
const SKY_METOFFICE = 'https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/why-is-the-sky-blue'
const RAINDROP_GPM = 'https://gpm.nasa.gov/science/anatomy-of-a-raindrop'
const RAINDROP_GPM_FAQ = 'https://gpm.nasa.gov/resources/faq/are-raindrops-really-shaped-teardrops'
const RAINDROP_USGS = 'https://www.usgs.gov/water-science-school/science/are-raindrops-shaped-teardrops'
// 中央氣象署 氣候百問 (the answer loads under the list page at its #id)
const CWA_MONSOON_WINTER = 'https://www.cwa.gov.tw/V8/C/K/Encyclopedia/climate/climate6_list.html#climate6-03'
const CWA_RAIN_REGIONS = 'https://www.cwa.gov.tw/V8/C/K/Encyclopedia/climate/climate2_list.html#climate2-08'
const CWA_COLD_LEVELS = 'https://www.cwa.gov.tw/V8/C/K/Encyclopedia/climate/climate3_list.html#climate3-11'
// 公視新聞 2020-01-13, quoting the CWA: a cold air mass plus moisture from South China brought snow above 3,000 m
const PTS_HEHUAN_SNOW = 'https://news.pts.org.tw/article/462567'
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
const WIND_ORIGIN = 'https://www.noaa.gov/jetstream/synoptic/origin-of-wind'
const SEA_BREEZE = 'https://www.noaa.gov/jetstream/ocean/sea-breeze'
const FOG_GLOSSARY = 'https://forecast.weather.gov/glossary.php?word=fog'
const FOG_DRIVING = 'https://www.weather.gov/safety/fog-driving'
const HAIL_BASICS = 'https://www.nssl.noaa.gov/education/svrwx101/hail/'
const SNOWFLAKES_NOAA = 'https://www.noaa.gov/stories/how-do-snowflakes-form-get-science-behind-snow'
const USGS_RAINBOW = 'https://www.usgs.gov/media/images/if-there-no-landscape-interfere-rainbows-are-actually-circular'
const NSIDC_SNOW = 'https://nsidc.org/learn/parts-cryosphere/snow/science-snow'
const TAM_SOLSTICE_2025 ='https://tam.gov.taipei/News_Content.aspx?n=B64052C7930D4913&sms=2CF1F5E2E0B96411&s=C881A8681CC67490'

export const TOPICS: Topic[] = [
  {
    id: 'water-cycle',
    category: 'weather',
    title: { zh: '雨是怎麼來的？', en: 'How does rain form?' },
    scene: 'water-cycle',
    facts: [
      {
        focus: 'evaporation',
        source: WATER_CYCLE,
        text: {
          little: { zh: '太陽讓海裡的水變成水氣。', en: 'Sunshine turns sea water into water vapour.' },
          middle: { zh: '水吸收太陽的能量後，會變成空氣裡的水氣。', en: 'When water soaks up energy from the Sun, it turns into water vapour in the air.' },
          big: {
            zh: '海洋、水坑，連落下的雨滴都會蒸發。水吸收太陽或空氣的能量後，就變成水氣。',
            en: 'Water in the ocean, in a puddle, and even in falling rain can evaporate. It turns into water vapour when it soaks up energy from the Sun or the air.',
          },
        },
      },
      {
        focus: 'condensation',
        source: WATER_CYCLE,
        text: {
          little: { zh: '水氣變成小水滴，就成了雲。', en: 'Water vapour turns into tiny drops that make clouds.' },
          middle: { zh: '空氣裡的水氣太多時，會凝結成小水滴，變成雲。', en: 'When the air has too much water vapour, the vapour turns into tiny drops. The drops make clouds.' },
          big: {
            zh: '空氣能裝多少水氣，要看溫度。水氣太多時，就凝結成小水滴。很多小水滴聚在一起，就是雲。',
            en: 'How much water vapour the air can hold depends on its temperature. When there is more vapour than the air can hold, it condenses into droplets. These droplets form clouds.',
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
    deeper: {
      focus: 'evaporation',
      source: WATER_CYCLE,
      text: {
        zh: '地球上大約 97% 的水，都是海裡的鹹水。淡水大約有 68% 凍在冰川和冰層裡。湖泊、河流和濕地的水還不到淡水的 1%，卻是人們最重要的用水來源。',
        en: 'About 97% of Earth\'s water is salty ocean water. About 68% of the fresh water is frozen in glaciers and ice sheets. Lakes, rivers and wetlands hold less than 1% of it, yet they are the most important water source for people.',
      },
    },
    quiz: {
      question: { zh: '水氣變成什麼，就成了雲？', en: 'What does water vapour turn into to make clouds?' },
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
    deeper: {
      focus: 'thunder',
      source: THUNDER,
      text: {
        zh: '閃電的光一下子就看到，雷聲卻要大約 3 秒才走 1 公里。數一數閃電到雷聲隔幾秒，除以 3，就大約知道閃電有幾公里遠。不過要先待在安全的室內再數。',
        en: 'You see lightning at once, but thunder takes about 3 seconds to travel 1 kilometre. Count the seconds from flash to thunder and divide by 3 to get the distance in kilometres. Count only once you are safely indoors.',
      },
    },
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
          little: { zh: '彩虹有七種顏色，從紅到紫。', en: 'A rainbow has seven colours, from red to violet.' },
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
          little: { zh: '陽光照進雨滴，就分成好多顏色。', en: 'Sunlight goes into raindrops and splits into colours.' },
          middle: { zh: '陽光進入水滴時會轉彎，再從水滴後面反彈出來。光就這樣分成不同顏色。', en: 'Sunlight bends as it goes into a water drop, then bounces off the back. This splits the light into colours.' },
          big: {
            zh: '光在水裡走得比在空氣裡慢，所以進入水滴時會轉彎。光碰到水滴後面反彈，出來時又轉彎一次。這樣轉彎就像三稜鏡，把光分成不同顏色。',
            en: 'Light travels slower in water than in air, so it bends when it enters a water drop. It bounces off the back of the drop and bends again on the way out. This bending splits the light into colours, like a prism.',
          },
        },
      },
      {
        focus: 'double',
        source: RAINBOW_SIMULATOR,
        text: {
          little: { zh: '有時候會看到兩道彩虹！', en: 'Sometimes you can see two rainbows!' },
          middle: { zh: '第二道彩虹在第一道上面，顏色比較淡。它的顏色順序是反過來的。', en: 'A second rainbow can appear above the main one. It is fainter, and its colours are in the opposite order.' },
          big: {
            zh: '主虹的紅色在最上面，第二道彩虹的紅色在最下面。陽光在雨滴裡反彈兩次，就形成第二道彩虹。每反彈一次就少掉一些光，所以它比較淡。',
            en: 'The main rainbow has red on top, but the second rainbow has red on the bottom. It forms when sunlight bounces twice inside raindrops. Some light is lost with each bounce, so it looks fainter.',
          },
        },
      },
    ],
    deeper: {
      focus: 'colors',
      source: USGS_RAINBOW,
      text: {
        zh: '彩虹其實是一個圓圈，只是下半部常被地面擋住。坐飛機時，常常可以看到整圈的彩虹。雨滴越大，彩虹就越鮮豔。',
        en: 'A rainbow is really a full circle, but the ground usually hides the bottom part. From an aeroplane, people often see the whole circle. The bigger the raindrops, the brighter the rainbow.',
      },
    },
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
          middle: { zh: '雲是由很多小水滴或小冰粒組成的。空氣裡的水氣凝結，就形成雲。', en: 'Clouds are made of many tiny bits of water or ice. They form when water vapour in the air condenses.' },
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
          middle: { zh: '空氣往上升會變冷。水氣就附在灰塵或鹽粒上，變成雲滴。', en: 'Rising air gets cooler. Then water vapour sticks to bits of dust or salt and becomes cloud drops.' },
          big: {
            zh: '空氣上升時會膨脹而變冷。冷到一定程度，水氣就凝結在灰塵、泥土或鹽的小顆粒上。所以每顆雲滴的中心，都有一粒灰塵或鹽。',
            en: 'As air rises, it expands and cools. When it is cool enough, water vapour condenses onto tiny bits of dust, dirt or salt. So every cloud droplet has a speck at its centre.',
          },
        },
      },
      {
        focus: 'white',
        source: CLOUD_COLOR,
        text: {
          little: { zh: '雲滴把每種顏色都彈開，所以雲是白的。', en: 'Cloud drops bounce back all colours, so clouds look white.' },
          middle: { zh: '雲滴和光波差不多大，會把每種顏色一樣地散射。所有顏色混在一起，看起來就是白的。', en: 'Cloud drops are about as big as light waves, so they scatter every colour the same. All the colours mixed together look white.' },
          big: {
            zh: '雲滴和陽光的波長差不多大，會把每種顏色一樣地散射，所以雲看起來是白的。雲變厚時，陽光變少或透不過來，雲就變成灰色。有霾或灰塵時，雲還可能變黃、變橘或變紅。',
            en: 'Cloud droplets are about the same size as the waves of sunlight, so they scatter all colours equally and the cloud looks white. When a cloud gets thick, the sunlight through it dims or is blocked, so it looks grey. Haze and dust can make clouds look yellow, orange or red.',
          },
        },
      },
    ],
    deeper: {
      focus: 'seeds',
      source: CLOUDS_FORM,
      text: {
        zh: '雲形成之前，上升的空氣每升高 1 公里，大約會變冷 10 度。雲裡的小水滴一直有的在形成、有的在蒸發。所以雲會一下出現、一下消失，形狀也一直在變。',
        en: 'Before a cloud forms, rising air cools by about 10 °C for every kilometre it climbs. Inside a cloud, droplets are always forming and evaporating. That is why clouds appear, vanish and keep changing shape.',
      },
    },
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
    deeper: {
      focus: 'eye',
      source: TYPHOON_CWA_KIDS,
      text: {
        zh: '颱風眼外面不遠的地方雲層最厚，風雨也最大，叫做「眼牆」。越往外，風雨就慢慢變弱。臺灣還有「追風計畫」，派飛機去觀測可能侵襲臺灣的颱風。',
        en: 'Just outside the eye, the clouds are thickest and the wind and rain are strongest: this ring is called the eyewall. Farther out, the storm slowly gets weaker. Taiwan even sends aircraft to study typhoons that may hit the island.',
      },
    },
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
    deeper: {
      focus: 'funnel',
      source: TORNADO_BASICS,
      text: {
        zh: '風是看不見的，所以龍捲風通常很難看見。要等它形成漏斗雲，裡面有小水滴、灰塵和碎片，我們才看得到它。',
        en: 'Wind is invisible, so a tornado is hard to see. We usually see one only when it forms a funnel of water droplets, dust and debris.',
      },
    },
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
    deeper: {
      focus: 'noon-sun',
      source: TAM_SOLSTICE_2025,
      text: {
        zh: '夏至那天，臺北的白天有 13 小時 42 分，比冬至多 3 小時以上。可是夏至不是最熱的時候。地面和空氣要慢慢累積熱，所以最熱的日子在夏至後幾個星期才來。',
        en: 'On the summer solstice, daytime in Taipei lasts 13 hours 42 minutes, over 3 hours longer than at the winter solstice. Yet it is not the hottest time. The ground and air store heat slowly, so the hottest days come weeks later.',
      },
    },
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
          middle: { zh: '粒子撞到高空的空氣，空氣就會發光。極光最常見的顏色是綠色。', en: 'When the particles hit air high above us, the air glows. The most common aurora colour is green.' },
          big: {
            zh: '粒子撞到高空的氣體，氣體就會發出光來。氧氣在大約 100 公里高的地方發出綠光，更高的地方發出紅光。氮氣會發出藍光，極光的下緣還會有紫紅色。',
            en: 'When particles hit gases high in the air, the gases give off light. Oxygen glows green about 100 kilometres up, and red even higher. Nitrogen glows blue, and the lower edge can glow reddish-purple.',
          },
        },
      },
    ],
    deeper: {
      focus: 'glow',
      source: AURORA_SPACEPLACE,
      text: {
        zh: '極光不只出現在地球上。只要行星有大氣和磁場，可能就會有極光。科學家已經在木星和土星上，看到很壯觀的極光。',
        en: 'Auroras do not happen only on Earth. Any planet with an atmosphere and a magnetic field probably has them. Scientists have seen amazing auroras on Jupiter and Saturn.',
      },
    },
    quiz: {
      question: { zh: '極光最常出現在哪裡？', en: 'Where do auroras usually appear?' },
      answers: [
        { zh: '南北極附近', en: 'Near the North and South Poles' },
        { zh: '赤道附近', en: 'Near the equator' },
      ],
      correct: 0,
    },
  },
  {
    id: 'wind',
    category: 'weather',
    title: { zh: '風是怎麼來的？', en: 'Where does wind come from?' },
    scene: 'wind',
    facts: [
      {
        focus: 'moving-air',
        source: WIND_ORIGIN,
        text: {
          little: { zh: '風就是在動的空氣。', en: 'Wind is air on the move.' },
          middle: {
            zh: '風就是在動的空氣。我們看不到風，但看得到旗子和樹葉被吹動。',
            en: 'Wind is air that is moving. We cannot see it, but we can see flags and leaves blow.',
          },
          big: {
            zh: '風就是在動的空氣。風向標告訴我們風從哪裡來，風速計量出風有多快。新聞說「西風」，意思是風從西邊吹過來。',
            en: 'Wind is air in motion. A wind vane shows where the wind comes from, and an anemometer measures its speed. A west wind is wind that blows from the west.',
          },
        },
      },
      {
        focus: 'pressure',
        source: WIND_ORIGIN,
        text: {
          little: { zh: '空氣會從擠的地方，吹向鬆的地方。', en: 'Air moves from crowded places to less crowded places.' },
          middle: {
            zh: '空氣會從高氣壓的地方，流向低氣壓的地方。兩邊氣壓差越多，風就越大。',
            en: 'Air flows from high pressure to low pressure. The bigger the difference, the stronger the wind.',
          },
          big: {
            zh: '天氣圖上的 H 是高氣壓，L 是低氣壓。空氣從高氣壓流向低氣壓，就變成了風。兩地的氣壓差越大，風就吹得越快。',
            en: 'On weather maps, H marks high pressure and L marks low pressure. Air flows from high to low pressure, and that moving air is wind. The bigger the pressure difference, the faster the wind blows.',
          },
        },
      },
      {
        focus: 'sea-breeze',
        source: SEA_BREEZE,
        text: {
          little: { zh: '白天的風常從海上吹向陸地。', en: 'In the day, wind often blows in from the sea.' },
          middle: {
            zh: '白天陸地比海洋熱，海風就吹向陸地。晚上反過來，風從陸地吹向海。',
            en: 'By day, the land gets warmer than the sea, so a sea breeze blows in. At night, a land breeze blows out to sea.',
          },
          big: {
            zh: '白天陸地上的空氣比海上熱，熱空氣往上升，海上的涼空氣就吹過來，叫做海風。晚上陸地比海涼，風反過來從陸地吹向海，叫做陸風。海風吹到的地方，氣溫可能一下子降 8 到 11 度。',
            en: 'By day, the land warms the air above it, the warm air rises, and cooler sea air blows in: a sea breeze. At night the land is cooler than the sea, so a land breeze blows out to sea. When a sea breeze arrives, the air can cool by 8 to 11 °C.',
          },
        },
      },
    ],
    deeper: {
      focus: 'pressure',
      source: WIND_ORIGIN,
      text: {
        zh: '低氣壓附近的空氣擠在一起，只好往上升。上升的空氣變冷，水氣凝結成雲，常常會下雨。高氣壓附近的空氣往下沉、變暖，雲就散了，所以常是好天氣。',
        en: 'Near a low, air crowds together and has to rise. Rising air cools, so clouds form and it often rains. Near a high, air sinks and warms, clouds fade away, and the weather is often fine.',
      },
    },
    quiz: {
      question: { zh: '晴天的白天在海邊，風常從哪裡吹來？', en: 'On a sunny day at the beach, where does the wind often come from?' },
      answers: [
        { zh: '從海上', en: 'From the sea' },
        { zh: '從山上', en: 'From the mountains' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fog',
    category: 'weather',
    title: { zh: '霧', en: 'Fog' },
    scene: 'fog',
    facts: [
      {
        focus: 'droplets',
        source: FOG_GLOSSARY,
        text: {
          little: { zh: '霧是飄在地面附近的小水滴。', en: 'Fog is tiny water drops floating near the ground.' },
          middle: {
            zh: '霧是飄在地面的小水滴，就像一朵貼著地面的雲。濃霧裡，連前面的路都看不清楚。',
            en: 'Fog is tiny water drops floating in the air, like a cloud on the ground. In thick fog, it is hard to see the road ahead.',
          },
          big: {
            zh: '霧和雲一樣，都是飄在空氣裡的小水滴，只是霧貼近地面。能見度就是我們能看多遠。能見度只剩大約 400 公尺時，美國氣象局就會發布濃霧警告。',
            en: 'Fog is made of tiny water drops floating in the air, like a cloud, but right at the ground. Visibility means how far you can see. When it drops to about 400 metres or less, the US weather service warns of dense fog.',
          },
        },
      },
      {
        focus: 'forms',
        source: FOG_GLOSSARY,
        text: {
          little: { zh: '晚上地面變冷，就可能起霧。', en: 'At night, cold ground can make fog.' },
          middle: {
            zh: '晚上地面很快變冷，把貼近地面的空氣也變冷。空氣裡的水氣就變成小水滴，成了霧。',
            en: 'At night, the ground cools and chills the air just above it. Water vapour in that air turns into tiny drops: fog.',
          },
          big: {
            zh: '晚上地面變冷，貼近地面的空氣也變冷，水氣凝結成小水滴，這是地面霧。溫暖的空氣吹過冰冷的海面或地面，從下面被冷卻，也會起霧。這種霧叫做平流霧。',
            en: 'At night the ground cools, chills the air above it, and the water vapour turns into tiny drops: ground fog. Warm air flowing over a cold sea or cold ground is cooled from below and can also make fog. This kind is called advection fog.',
          },
        },
      },
      {
        focus: 'safety',
        source: FOG_DRIVING,
        text: {
          little: { zh: '起霧時，車子要開慢一點。', en: 'In fog, cars must drive slowly.' },
          middle: {
            zh: '起霧時，駕駛要開慢一點，打開近光燈。不要開遠光燈，會反光看不清楚。',
            en: 'In fog, drivers should slow down and turn on low-beam headlights. High beams make glare, so it is harder to see.',
          },
          big: {
            zh: '起霧時，駕駛要放慢速度，和前車保持更遠的距離。要開近光燈，這樣尾燈也會亮，後面的車才看得到你。不要開遠光燈，它會在霧裡反光，讓人更看不清楚。',
            en: 'In fog, drivers should slow down and leave more space behind the car in front. Low-beam headlights also turn on the tail lights, so other cars can see you. Never use high beams: they reflect off the fog and make it harder to see.',
          },
        },
      },
    ],
    deeper: {
      focus: 'droplets',
      source: FOG_GLOSSARY,
      text: {
        zh: '霧裡也會出現彩虹，叫做「霧虹」。它是一道白色的光帶，外圈帶一點紅色，內圈帶一點藍色。',
        en: 'A rainbow can even appear in fog: it is called a fogbow. It is a white band, edged with red on the outside and blue on the inside.',
      },
    },
    quiz: {
      question: { zh: '霧是什麼做成的？', en: 'What is fog made of?' },
      answers: [
        { zh: '很小的水滴', en: 'Tiny drops of water' },
        { zh: '煙', en: 'Smoke' },
      ],
      correct: 0,
    },
  },
  {
    id: 'hail',
    category: 'weather',
    title: { zh: '冰雹', en: 'Hail' },
    scene: 'hail',
    facts: [
      {
        focus: 'updraft',
        source: HAIL_BASICS,
        text: {
          little: { zh: '冰雹是雷雨雲裡做出來的冰球。', en: 'Hail is balls of ice made inside storm clouds.' },
          middle: {
            zh: '雷雨雲裡的強風，把雨滴往上吹到很冷的地方。雨滴就凍成了冰球。',
            en: 'Strong winds inside a thunderstorm push raindrops up into very cold air. The drops freeze into balls of ice.',
          },
          big: {
            zh: '雷雨雲裡有往上吹的強風，叫做上升氣流。它把雨滴帶到很冷的高空，雨滴凍成冰。冰球再撞上很冷的水滴，水滴凍上去，冰雹就越長越大。',
            en: 'Inside a thunderstorm, strong rising winds called updrafts carry raindrops high into very cold air, where they freeze. The ice balls hit liquid water drops, which freeze onto them. So the hailstones grow bigger and bigger.',
          },
        },
      },
      {
        focus: 'falls',
        source: HAIL_BASICS,
        text: {
          little: { zh: '冰雹太重了，就會掉下來。', en: 'When hail gets too heavy, it falls.' },
          middle: {
            zh: '上升氣流撐不住冰雹的重量時，冰雹就掉下來。風大的時候，冰雹還會斜斜的落下。',
            en: 'Hail falls when the updraft can no longer hold up its weight. In strong wind, hail can even fall sideways.',
          },
          big: {
            zh: '冰雹太重，上升氣流撐不住時，就被重力拉下來。小冰雹每小時大約掉 15 到 40 公里，很大的冰雹可以超過 160 公里。切開冰雹，常看到透明和白色一層一層的冰。',
            en: 'When hail grows too heavy for the updraft, gravity pulls it down. Small hail falls at about 15 to 40 km/h, and huge hail can pass 160 km/h. Cut one open and you often see layers of clear and cloudy ice.',
          },
        },
      },
      {
        focus: 'size',
        source: HAIL_BASICS,
        text: {
          little: { zh: '冰雹有的像豆子，有的像球一樣大。', en: 'Hail can be pea-sized or as big as a ball.' },
          middle: {
            zh: '冰雹有豌豆那麼小的，也有壘球那麼大的。大顆的冰雹會打破窗戶，打壞車子。',
            en: 'Hail can be as small as a pea or as big as a softball. Big hail can break windows and damage cars.',
          },
          big: {
            zh: '美國找到最大的冰雹，2010 年掉在南達科他州。它的直徑大約 20 公分，重大約 880 公克。氣象學家把直徑 2.5 公分以上的冰雹，算成劇烈天氣。',
            en: 'The largest hailstone found in the USA fell in South Dakota in 2010. It was about 20 cm across and weighed about 880 grams. Hail 2.5 cm wide or bigger counts as severe weather.',
          },
        },
      },
    ],
    deeper: {
      focus: 'falls',
      source: HAIL_BASICS,
      text: {
        zh: '冰雹裡的冰有的透明、有的白白的，原因在空氣泡泡。水滴一撞上就馬上結冰，泡泡被關在裡面，冰就變白。水慢慢結冰時泡泡跑得掉，冰就是透明的。',
        en: 'Why is some hail ice clear and some cloudy? If water freezes the instant it hits, air bubbles get trapped and the ice turns cloudy. If it freezes slowly, the bubbles escape and the ice stays clear.',
      },
    },
    quiz: {
      question: { zh: '冰雹是在哪裡長大的？', en: 'Where do hailstones grow?' },
      answers: [
        { zh: '雷雨雲裡', en: 'Inside a thunderstorm cloud' },
        { zh: '地面上', en: 'On the ground' },
      ],
      correct: 0,
    },
  },
  {
    id: 'snowflake',
    category: 'weather',
    title: { zh: '雪花', en: 'Snowflakes' },
    scene: 'snowflake',
    facts: [
      {
        focus: 'seed',
        source: SNOWFLAKES_NOAA,
        text: {
          little: { zh: '雪花從一粒小灰塵開始長大。', en: 'A snowflake starts on a tiny speck of dust.' },
          middle: {
            zh: '很冷的小水滴，凍在一粒灰塵或花粉上。這就是雪花的開始。',
            en: 'A very cold water droplet freezes onto a speck of dust or pollen. That is how a snowflake begins.',
          },
          big: {
            zh: '雪花從天上很冷的小水滴開始，它凍在一粒灰塵或花粉上，變成小冰晶。冰晶往下掉的時候，空氣裡的水氣也凍上去，讓它越長越大。',
            en: 'A snowflake starts high in the sky, when a very cold water droplet freezes onto dust or pollen and becomes an ice crystal. As it falls, water vapour in the air freezes onto it, and it grows bigger.',
          },
        },
      },
      {
        focus: 'six-arms',
        source: SNOWFLAKES_NOAA,
        text: {
          little: { zh: '雪花都有六隻手臂。', en: 'Every snowflake has six arms.' },
          middle: {
            zh: '水分子排隊結冰時，會排成六邊形。所以雪花都有六隻手臂。',
            en: 'When water freezes, its tiny molecules line up in a six-sided pattern. So every snowflake has six arms.',
          },
          big: {
            zh: '水結冰時，小小的水分子會排成六邊形。所以雪花不管長成什麼樣子，都有六個邊或六隻手臂。六隻手臂一起往下掉，遇到一樣的天氣，所以長得幾乎一樣。',
            en: 'When water freezes, its tiny molecules line up in a six-sided pattern. So whatever shape a snowflake takes, it keeps six sides or six arms. The six arms fall together through the same weather, so they grow almost the same.',
          },
        },
      },
      {
        focus: 'unique',
        source: SNOWFLAKES_NOAA,
        text: {
          little: { zh: '每一片雪花都長得不一樣。', en: 'No two snowflakes look exactly alike.' },
          middle: {
            zh: '每片雪花從天上掉下來的路都不同。所以沒有兩片雪花長得一模一樣。',
            en: 'Each snowflake falls down a slightly different path. So no two look exactly alike.',
          },
          big: {
            zh: '溫度決定雪花的樣子。大約零下 5 度會長成細細的針，大約零下 15 度會長成扁扁的薄片。每片雪花一路上遇到的溫度和濕度都不同，所以每片都不一樣。',
            en: 'Temperature decides a snowflake’s shape. At about minus 5 °C it grows into thin needles, and at about minus 15 °C into flat plates. Each snowflake meets different cold and damp air on its way down, so each one is different.',
          },
        },
      },
    ],
    deeper: {
      focus: 'unique',
      source: NSIDC_SNOW,
      text: {
        zh: '每片雪花都不一樣，堆在一起卻是白色的。因為乾淨的雪，幾乎把各種顏色的光都反射回來。可是在雪地挖個深洞往下看，洞裡可能會有點藍藍的。',
        en: 'Snowflakes are all different, yet a pile of snow looks white. That is because clean snow reflects back almost all colours of light. But poke a deep hole in the snow and look down, and it may look bluish.',
      },
    },
    quiz: {
      question: { zh: '一片雪花有幾隻手臂？', en: 'How many arms does a snowflake have?' },
      answers: [
        { zh: '六隻', en: 'Six' },
        { zh: '四隻', en: 'Four' },
      ],
      correct: 0,
    },
  },
  // Four topics added 2026-12-27: cold air from the continent, the shape of a raindrop, the colour of the sky, and cloud types.
  {
    id: 'cold-air-mass',
    category: 'weather',
    title: { zh: '大陸冷氣團', en: 'Cold air from the continent' },
    scene: 'cold-air-mass',
    facts: [
      {
        focus: 'flow',
        source: CWA_MONSOON_WINTER,
        text: {
          little: { zh: '冬天，亞洲大陸很冷的空氣會吹到臺灣。', en: 'In winter, very cold air blows from Asia to Taiwan.' },
          middle: { zh: '冬天，亞洲大陸冷得比海洋快。又冷又重的空氣往外吹，一路吹到臺灣。', en: 'In winter, the land of Asia cools faster than the sea. Its cold, heavy air flows out, all the way to Taiwan.' },
          big: {
            zh: '冬天，亞洲大陸冷得比海洋快。冷空氣密度大、氣壓高，形成西伯利亞高壓。風從冷的陸地吹向暖的海洋，到臺灣附近變成東北風，就是東北季風。',
            en: 'In winter, the land of Asia cools faster than the sea. The cold, dense air makes high pressure, called the Siberian High. Wind blows from the cold land to the warmer sea and turns into a northeast wind near Taiwan: the northeast monsoon.',
          },
        },
      },
      {
        focus: 'monsoon',
        source: CWA_RAIN_REGIONS,
        text: {
          little: { zh: '冬天，臺灣北部的雨比南部多。', en: 'In winter, northern Taiwan gets more rain than the south.' },
          middle: { zh: '東北季風迎面吹到北部和東部，帶來雨。中央山脈擋住了風，中南部比較乾。', en: 'The northeast monsoon blows straight onto the north and east, which get rain. The Central Mountain Range blocks it, so the middle and south stay drier.' },
          big: {
            zh: '東北季風迎面吹向北部和東部。那裡在 12 月和 1 月，平均每天約有 3 毫米的雨。中央山脈擋住了風，背風的中南部每天還不到 1 毫米。',
            en: 'The northeast monsoon blows straight onto the north and east. There, December and January bring about 3 mm of rain a day on average. The Central Mountain Range blocks the wind, so the sheltered middle and south get less than 1 mm a day.',
          },
        },
      },
      {
        focus: 'levels',
        source: CWA_COLD_LEVELS,
        text: {
          little: { zh: '臺北冷到 10 度或更低，就叫寒流。', en: '10 °C or colder in Taipei means a cold wave.' },
          middle: { zh: '氣象署看臺北一天最冷的溫度，替冷空氣分等級。降到 10 度或更低，就叫寒流。', en: "Taiwan's weather agency grades cold air by Taipei's lowest temperature of the day. At 10 °C or colder, it is called a cold wave." },
          big: {
            zh: '冷氣團來時，氣象署用臺北一天的最低溫來分等級。降到 14 度以下叫大陸冷氣團，12 度以下叫強烈大陸冷氣團。10 度或更低，就是寒流。',
            en: "When cold air comes, the weather agency grades it by Taipei's lowest temperature of the day. At 14 °C or below it is a continental cold air mass, and at 12 °C or below a strong one. At 10 °C or below, it is a cold wave.",
          },
        },
      },
    ],
    deeper: {
      focus: 'monsoon',
      source: PTS_HEHUAN_SNOW,
      text: {
        zh: '冷氣團來時，如果又有水氣，3000 公尺以上的高山就可能下雪。2020 年 1 月，合歡山的雪最深積到 10 公分。山頂的氣象站，量到零下 2 到 3 度。',
        en: 'When cold air comes and there is also enough moisture, mountains over 3,000 metres high can get snow. In January 2020, snow on Hehuanshan was up to 10 centimetres deep. The weather station on its top measured −2 to −3 °C.',
      },
    },
    quiz: {
      question: { zh: '冬天的冷空氣是從哪裡吹來的？', en: "Where does winter's cold air come from?" },
      answers: [
        { zh: '亞洲大陸', en: 'The land of Asia' },
        { zh: '熱熱的赤道', en: 'The hot equator' },
      ],
      correct: 0,
    },
  },
  {
    id: 'raindrop-shape',
    category: 'weather',
    title: { zh: '雨滴的形狀', en: 'The shape of a raindrop' },
    scene: 'raindrop-shape',
    facts: [
      {
        focus: 'round',
        source: RAINDROP_GPM,
        text: {
          little: { zh: '小雨滴是圓圓的，像一顆小球。', en: 'Small raindrops are round, like tiny balls.' },
          middle: { zh: '雨滴不是眼淚的形狀。小雨滴的水會緊緊黏在一起，變成圓球。', en: 'Raindrops are not shaped like tears. In a small drop, the water clings together into a round ball.' },
          big: {
            zh: '很多人以為雨滴像眼淚，其實不是。水有表面張力，讓水分子緊緊黏在一起。所以小於 1 毫米的小雨滴，都是圓圓的。',
            en: "Many people think raindrops look like tears, but they don't. Water has surface tension, which makes its molecules cling together. So small raindrops, under 1 millimetre in size, stay round.",
          },
        },
      },
      {
        focus: 'bun',
        source: RAINDROP_GPM,
        text: {
          little: { zh: '大一點的雨滴，下面被空氣壓扁了。', en: 'Bigger raindrops get pushed flat underneath by the air.' },
          middle: { zh: '雨滴落下時，下面的空氣往上推。大一點的雨滴就被壓扁，像漢堡上面那片麵包。', en: 'As a raindrop falls, air pushes up on its bottom. A bigger drop gets flattened, like the top of a hamburger bun.' },
          big: {
            zh: '大約 2 到 3 毫米的雨滴，落下時會被空氣推擠。下面的氣流比上面強，所以底部被壓扁。上面還是圓的，整顆就像漢堡的上層麵包。',
            en: 'Drops of about 2 to 3 millimetres are pushed by the air as they fall. The airflow under the drop is stronger than on top, so its bottom flattens. The top stays round, so the drop looks like the top of a hamburger bun.',
          },
        },
      },
      {
        focus: 'break',
        source: RAINDROP_USGS,
        text: {
          little: { zh: '太大的雨滴會裂開，變成幾顆小雨滴。', en: 'Very big raindrops break apart into smaller drops.' },
          middle: { zh: '雨滴越大，落得越快，被空氣壓得越扁。太大時，它就破掉，變成幾顆小雨滴。', en: 'The bigger a drop is, the faster it falls and the flatter it gets. When it gets too big, it bursts into smaller drops.' },
          big: {
            zh: '雨滴的形狀，是表面張力和空氣在拔河。雨滴半徑超過大約 4.5 毫米，就會很快變得像降落傘。接著它就破掉，變成幾顆比較小的雨滴。',
            en: "A raindrop's shape is a tug-of-war between surface tension and the air. When its radius grows past about 4.5 millimetres, it quickly turns into a shape like a parachute. Then it breaks up into smaller drops.",
          },
        },
      },
    ],
    deeper: {
      focus: 'bun',
      source: RAINDROP_GPM_FAQ,
      text: {
        zh: '雨滴被壓扁，雷達從側面照到它時，彈回來的訊號就會不一樣。所以看清楚雨滴的形狀，能幫科學家把雨量估得更準。',
        en: 'A flattened drop changes the signal that bounces back when a radar shines on it from the side. So knowing the real shape of raindrops helps scientists estimate rainfall better.',
      },
    },
    quiz: {
      question: { zh: '落下的雨滴，真正的形狀像什麼？', en: 'What does a falling raindrop really look like?' },
      answers: [
        { zh: '漢堡上面那片麵包', en: 'The top of a hamburger bun' },
        { zh: '一滴眼淚', en: 'A teardrop' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sky-color',
    category: 'weather',
    title: { zh: '天空的顏色', en: 'The colour of the sky' },
    scene: 'sky-color',
    facts: [
      {
        focus: 'white-light',
        source: SKY_SPACEPLACE,
        text: {
          little: { zh: '陽光看起來是白的，其實有彩虹的顏色。', en: 'Sunlight looks white, but it has every rainbow colour.' },
          middle: { zh: '陽光看起來是白的，其實混著彩虹的所有顏色。用三稜鏡把光分開，就看得到這些顏色。', en: 'Sunlight looks white, but it is a mix of all the colours of the rainbow. A prism splits the light so you can see them.' },
          big: {
            zh: '陽光看起來是白的，其實是彩虹所有顏色混在一起。光像波浪一樣前進，藍光的波比紅光短。光會走直線，除非被東西反射、折射或散射。',
            en: 'Sunlight looks white, but it is all the colours of the rainbow mixed together. Light travels in waves, and blue light has shorter waves than red light. Light goes in a straight line unless something reflects, bends or scatters it.',
          },
        },
      },
      {
        focus: 'blue',
        source: SKY_SPACEPLACE,
        text: {
          little: { zh: '空氣把藍光撒到各處，天空就是藍的。', en: 'Air spreads blue light everywhere, so the sky is blue.' },
          middle: { zh: '陽光碰到空氣，會被彈向四面八方。藍光被彈開最多，所以天空看起來是藍的。', en: 'When sunlight hits the air, it gets scattered in all directions. Blue light is scattered the most, so the sky looks blue.' },
          big: {
            zh: '陽光進入大氣，被空氣裡的氣體和微粒散射到四面八方。藍光的波又短又小，被散射得比其他顏色多。所以我們大部分時間看到的天空，都是藍的。',
            en: 'Sunlight entering the atmosphere is scattered in all directions by the gases and particles in the air. Blue light travels in shorter, smaller waves, so it is scattered more than other colours. That is why we see a blue sky most of the time.',
          },
        },
      },
      {
        focus: 'sunset',
        source: SKY_METOFFICE,
        text: {
          little: { zh: '太陽下山時，天空會變成紅色和橘色。', en: 'At sunset, the sky turns red and orange.' },
          middle: { zh: '日出和日落時，陽光要穿過更厚的空氣。藍光在路上被散射掉，剩下紅光和橘光。', en: 'At sunrise and sunset, sunlight passes through much more air. The blue is scattered away on the way, leaving red and orange.' },
          big: {
            zh: '日出和日落時，太陽很低，陽光要穿過更厚的大氣層。走得越遠，藍光被散射掉越多。剩下波長比較長的紅光和橘光，讓天空變得紅紅的。',
            en: 'At sunrise and sunset, the Sun is low, so its light passes through a thicker layer of atmosphere. The farther it travels, the more blue light is scattered away. The longer red and orange waves are left, and they colour the sky.',
          },
        },
      },
    ],
    deeper: {
      focus: 'blue',
      source: SKY_METOFFICE,
      text: {
        zh: '紫光被散射得比藍光還多。可是我們的眼睛對藍光比較敏感，陽光裡的紫光也比較少。所以天空看起來是藍的，不是紫的。',
        en: 'Violet light is scattered even more than blue. But our eyes are more sensitive to blue, and sunlight has less violet to begin with. So the sky looks blue, not purple.',
      },
    },
    quiz: {
      question: { zh: '為什麼白天的天空是藍的？', en: 'Why is the daytime sky blue?' },
      answers: [
        { zh: '空氣把藍光散射得最多', en: 'Air scatters blue light the most' },
        { zh: '天空映出藍色的大海', en: 'It reflects the blue sea' },
      ],
      correct: 0,
    },
  },
  {
    id: 'cloud-types',
    category: 'weather',
    title: { zh: '雲的種類', en: 'Cloud shapes' },
    scene: 'cloud-types',
    facts: [
      {
        focus: 'cumulus',
        source: CLOUD_TYPES,
        text: {
          little: { zh: '積雲白白蓬蓬的，像一團團棉花。', en: 'Cumulus clouds are white and fluffy, like cotton balls.' },
          middle: { zh: '積雲像一團團白色的棉花，邊緣很清楚。它們的底部通常是平的。', en: 'Cumulus clouds look like white cotton balls with sharp edges. Their bottoms are usually flat.' },
          big: {
            zh: '積雲像一團團白色的棉花，邊緣很清楚。它們是熱空氣往上升時形成的。空氣升到某個高度，水氣就凝結，所以雲的底部平平的。',
            en: 'Cumulus clouds look like white cotton balls with sharp edges. They show warm air rising. Their flat bottoms are at the height where water vapour in the rising air condenses.',
          },
        },
      },
      {
        focus: 'layers',
        source: CLOUD_TYPES,
        text: {
          little: { zh: '層雲像毯子，卷雲像細細的頭髮。', en: 'Stratus is like a blanket; cirrus is like thin hair.' },
          middle: { zh: '層雲又寬又平，像一條大毯子蓋住天空。卷雲在很高的地方，是冰做的細絲。', en: 'Stratus clouds are wide and flat, spread like a big blanket. Cirrus clouds are high, thin wisps made of ice.' },
          big: {
            zh: '層雲又寬又廣，像一條毯子，邊緣模模糊糊的。卷雲由冰晶組成，白白的，像一絲絲頭髮。卷雲常在暴風雨或颱風來之前先出現。',
            en: 'Stratus clouds are broad and spread like a blanket, with fuzzy edges. Cirrus clouds are made of ice crystals and look white, like strands of hair. Cirrus often appears first, before a storm or a typhoon arrives.',
          },
        },
      },
      {
        focus: 'cumulonimbus',
        source: CLOUD_LOW_MO,
        text: {
          little: { zh: '積雨雲又高又大，會打雷下大雨。', en: 'Cumulonimbus clouds are very tall and bring thunderstorms.' },
          middle: { zh: '積雨雲像一座高塔，頂端平平的。它會帶來大雨、打雷和閃電。', en: 'A cumulonimbus cloud is like a tall tower with a flat top. It brings heavy rain, thunder and lightning.' },
          big: {
            zh: '積雨雲又叫雷雨雲，像高塔一樣衝上天空。它的頂端是冰，形狀像鐵砧。它是唯一會帶來冰雹、雷和閃電的雲。',
            en: 'Cumulonimbus clouds, also called thunderclouds, rise high into the sky like towers. Their tops are icy and shaped like an anvil. They are the only clouds that can make hail, thunder and lightning.',
          },
        },
      },
    ],
    deeper: {
      focus: 'cumulonimbus',
      source: CLOUD_LOW_MO,
      text: {
        zh: '積雨雲常常是從小積雲，一路長大變成的。它可以一直長高，頂到對流層最上面。再要長，就只能往旁邊攤開，所以頂部變成平平的鐵砧形。',
        en: 'A cumulonimbus often grows from a small cumulus cloud. It can grow until it reaches the top of the troposphere. To grow any more, it must spread sideways, so its top becomes a flat anvil.',
      },
    },
    quiz: {
      question: { zh: '哪一種雲會帶來打雷和閃電？', en: 'Which cloud brings thunder and lightning?' },
      answers: [
        { zh: '積雨雲', en: 'Cumulonimbus' },
        { zh: '卷雲', en: 'Cirrus' },
      ],
      correct: 0,
    },
  },
]
