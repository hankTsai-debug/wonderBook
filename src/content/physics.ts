import type { Topic } from './types.ts'

const MAGNETS_BNL = 'https://www.bnl.gov/education/docs/athome/Marvelous-Magnets.pdf'
const EIA_SCIENCE = 'https://www.eia.gov/kids/energy-sources/electricity/science-of-electricity.php'
const EARTH_MAGNET_JAXA = 'https://iss.jaxa.jp/kids/en/space/502.html'
const LIGHT_SHADOWS = 'https://www.sciencelearn.org.nz/resources/2771-light-and-shadows'
const WHAT_IS_SOUND = 'https://tethys.pnnl.gov/publications/what-sound'
const SOUND_IN_SPACE = 'https://howthingsfly.si.edu/ask-an-explainer/how-does-sound-travel-through-space'
const GRAVITY = 'https://spaceplace.nasa.gov/what-is-gravity/en/'
const MOON_FACTS = 'https://science.nasa.gov/moon/facts/'
const CLAY_BOATS = 'https://www.teachengineering.org/activities/view/cub_clayboats'
const SALT_WATER = 'https://nauticalcharts.noaa.gov/learn/docs/educational-activities/please-pass-the-salt.pdf'
const ELECTRIC_SAFETY = 'https://www.mariettaga.gov/800/Safety-Tips-for-Kids'
const SIMPLE_MACHINES_NASA = 'https://www.grc.nasa.gov/WWW/k-12/Summer_Training/KaeAvenueES/Resource_Chart.html'
const PULLEYS = 'https://www.teachengineering.org/lessons/view/cub_simple_lesson05'
const INCLINED_PLANE = 'https://www.teachengineering.org/lessons/view/cub_simple_lesson04'
const HEAT_APS = 'https://aps.org/learning-resources/getting-warmer-colder'
const AIR_PRESSURE_JETSTREAM = 'https://www.noaa.gov/jetstream/atmosphere/air-pressure'
const MOUNTAIN_AIR_CSIRO = 'https://blog.doublehelix.csiro.au/mountain-air-pressure'
const TYPHOON_LOW_CWA = 'https://pweb.cwa.gov.tw/PopularScience/wt/wt_14.html'
const OCEAN_PRESSURE = 'https://oceanservice.noaa.gov/facts/pressure.html'
const DEEP_SEA_PRESSURE = 'https://oceanexplorer.noaa.gov/facts/animal-pressure.html'
const SOUND_ON_MARS_NASA = 'https://science.nasa.gov/mission/mars-2020-perseverance/sounds-of-mars/'

export const TOPICS: Topic[] = [
  {
    id: 'magnets',
    category: 'physics',
    title: { zh: '磁鐵', en: 'Magnets' },
    scene: 'magnets',
    facts: [
      {
        focus: 'iron',
        source: MAGNETS_BNL,
        text: {
          little: { zh: '磁鐵會吸住鐵做的東西。', en: 'A magnet pulls things made of iron.' },
          middle: { zh: '磁鐵會吸住含有鐵的東西。鋼裡面有鐵，所以也會被吸住。', en: 'A magnet pulls things that contain iron. Steel has iron in it, so steel is pulled too.' },
          big: {
            zh: '磁鐵會吸住含有鐵、鎳或鈷的東西。不是每一種金屬都會被吸住。拿冰箱磁鐵試試看，哪些東西會被吸住？',
            en: 'Magnets pull things that contain iron, nickel or cobalt. Not every metal is pulled. Test things around you with a fridge magnet to see which ones stick.',
          },
        },
      },
      {
        focus: 'poles',
        source: EIA_SCIENCE,
        text: {
          little: { zh: '兩塊磁鐵會相吸，也會互推。', en: 'Two magnets can pull together or push apart.' },
          middle: { zh: '磁鐵的兩端叫作北極和南極。一樣的極靠近，會互相推開。', en: 'A magnet has a north pole and a south pole. Two poles that are the same push apart.' },
          big: {
            zh: '每塊磁鐵都有北極和南極。兩個北極或兩個南極靠近，會互相推開。北極和南極靠近，就會立刻吸在一起。',
            en: 'Every magnet has a north pole and a south pole. Two north poles or two south poles push each other away. A north pole and a south pole snap together.',
          },
        },
      },
      {
        focus: 'compass',
        source: EARTH_MAGNET_JAXA,
        text: {
          little: { zh: '地球就像一塊超大的磁鐵。', en: 'Earth is like a giant magnet.' },
          middle: { zh: '地球就像一塊超大的磁鐵。所以指南針的 N 端會指向北方。', en: 'Earth is like a giant magnet. That is why the N end of a compass points north.' },
          big: {
            zh: '地球本身就像一塊巨大的磁鐵。地球的北極附近，就像磁鐵的南極。所以指南針的 N 端，總是被拉向北方。',
            en: 'Earth itself is like a huge magnet. Near the North Pole, Earth acts like the south end of a magnet. So the N end of a compass needle is always pulled north.',
          },
        },
      },
    ],
    deeper: {
      focus: 'poles',
      source: EARTH_MAGNET_JAXA,
      text: {
        zh: '把磁鐵放進鐵砂裡，鐵砂會被吸到兩個磁極。鐵砂排出的線條，讓我們看見磁鐵四周看不見的磁場。',
        en: 'Put a magnet into iron sand, and the sand is pulled to both poles. The lines the sand makes show the invisible magnetic field around the magnet.',
      },
    },
    quiz: {
      question: { zh: '兩塊磁鐵的北極靠在一起，會怎樣？', en: 'What happens when two north poles meet?' },
      answers: [
        { zh: '互相推開', en: 'They push apart' },
        { zh: '吸在一起', en: 'They snap together' },
      ],
      correct: 0,
    },
  },
  {
    id: 'light-shadow',
    category: 'physics',
    title: { zh: '光和影子', en: 'Light and shadows' },
    scene: 'light-shadow',
    facts: [
      {
        focus: 'straight',
        source: LIGHT_SHADOWS,
        text: {
          little: { zh: '光都是走直線的。', en: 'Light travels in straight lines.' },
          middle: { zh: '太陽和電燈的光都走直線。光會一直走，直到碰到東西。', en: 'Light from the Sun or a lamp travels in a straight line. It keeps going until it hits something.' },
          big: {
            zh: '太陽、燈泡和螢幕都會發光。這些光都走直線，直到碰到東西為止。太陽的光只要 8 分多鐘就能到地球。',
            en: 'The Sun, light bulbs and screens all give off light. This light travels in straight lines until it hits something. Sunlight reaches Earth in just over 8 minutes.',
          },
        },
      },
      {
        focus: 'block',
        source: LIGHT_SHADOWS,
        text: {
          little: { zh: '東西擋住光，就有影子。', en: 'When something blocks light, it makes a shadow.' },
          middle: { zh: '有些東西會擋住光，讓光過不去。後面照不到光的地方，就是影子。', en: 'Some things stop light from passing through. The spot behind them gets less light, and that is a shadow.' },
          big: {
            zh: '光碰到不透光的東西，就穿不過去。東西後面的地面或牆壁比較暗，就形成影子。用手電筒照手，牆上就會出現手的影子。',
            en: 'Light cannot pass through an opaque object. The ground or wall behind it gets less light, so a shadow forms. Shine a torch on your hand to see its shadow on a wall.',
          },
        },
      },
      {
        focus: 'length',
        source: LIGHT_SHADOWS,
        text: {
          little: { zh: '早上影子長，中午影子短。', en: 'Shadows are long in the morning and short at noon.' },
          middle: { zh: '太陽低低的時候，影子很長。太陽高高的時候，影子很短。', en: 'When the Sun is low, shadows are long. When the Sun is high, shadows are short.' },
          big: {
            zh: '早上太陽剛升起，位置很低，影子拉得很長。中午太陽最高，影子最短。其實不是太陽在動，是地球在自轉。',
            en: 'In the morning the Sun is low, so shadows are long. Around noon the Sun is highest, and shadows are shortest. The Sun is not really moving; Earth is spinning.',
          },
        },
      },
    ],
    deeper: {
      focus: 'block',
      source: LIGHT_SHADOWS,
      text: {
        zh: '光源的大小，會讓影子變清楚或變模糊。手機手電筒這種小光源，照出的影子比天花板的大燈更清楚。影子落在白牆上，也比較容易看見。',
        en: 'The size of a light source can make a shadow sharp or blurry. A small light like a phone torch makes a clearer shadow than a big ceiling light. Shadows are also easier to see on a white wall.',
      },
    },
    quiz: {
      question: { zh: '一天裡，什麼時候影子最短？', en: 'When in the day are shadows shortest?' },
      answers: [
        { zh: '中午', en: 'Around noon' },
        { zh: '早上', en: 'In the morning' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sound',
    category: 'physics',
    title: { zh: '聲音', en: 'Sound' },
    scene: 'sound',
    facts: [
      {
        focus: 'vibration',
        source: WHAT_IS_SOUND,
        text: {
          little: { zh: '東西震動，就會發出聲音。', en: 'Sound is made when something shakes fast.' },
          middle: { zh: '東西快速來回震動，就會發出聲音。聲音會像波浪一樣傳出去。', en: 'When something shakes back and forth quickly, it makes a sound. The sound travels out as a wave.' },
          big: {
            zh: '聲音是由震動的東西產生的。震動會推擠旁邊的空氣或水。這股推擠一波一波傳出去，就是聲波。',
            en: 'Sound is made by something that vibrates. The vibration pushes on the air or water around it. That push travels on as a sound wave.',
          },
        },
      },
      {
        focus: 'travel',
        source: WHAT_IS_SOUND,
        text: {
          little: { zh: '聲音能在空氣和水裡傳。', en: 'Sound can travel through air and through water.' },
          middle: { zh: '聲音不只能在空氣裡傳。它也能穿過水，還有海底這樣的固體。', en: 'Sound does not only travel through air. It can also travel through water and through solids like the seafloor.' },
          big: {
            zh: '聲音要靠東西才能傳，像是氣體、液體或固體。空氣是氣體，水是液體，海底是固體。這三種都能傳聲音。',
            en: 'Sound needs something to travel through, such as a gas, a liquid or a solid. Air is a gas, water is a liquid, and the seafloor is a solid. Sound travels through all three.',
          },
        },
      },
      {
        focus: 'space',
        source: SOUND_IN_SPACE,
        text: {
          little: { zh: '在太空裡，聲音傳不過去。', en: 'Sound cannot travel across space.' },
          middle: { zh: '聲音要靠空氣或水才能傳。太空裡沒有空氣，所以聲音傳不過去。', en: 'Sound needs air or water to travel through. Space has no air, so sound cannot travel there.' },
          big: {
            zh: '聲音要靠空氣或水這類東西才能傳。太空幾乎是空的，叫作真空。所以聲音在太空裡傳不過去。',
            en: 'Sound needs something like air or water to travel through. Space is almost empty, and we call that a vacuum. So sound cannot travel across space.',
          },
        },
      },
    ],
    deeper: {
      focus: 'space',
      source: SOUND_IN_SPACE,
      text: {
        zh: '太空其實不是完全空的，有些地方有大片的氣體和塵埃。它們也能傳聲波。可是粒子離得太遠，聲音太低沉，人的耳朵聽不到。',
        en: 'Space is not completely empty: some areas have huge clouds of gas and dust. These can carry sound waves. But the bits are so spread out that the sounds are far too low for human ears.',
      },
    },
    quiz: {
      question: { zh: '聲音在哪裡傳不過去？', en: 'Where can sound not travel?' },
      answers: [
        { zh: '太空', en: 'Across space' },
        { zh: '水裡', en: 'Through water' },
      ],
      correct: 0,
    },
  },
  {
    id: 'gravity',
    category: 'physics',
    title: { zh: '重力', en: 'Gravity' },
    scene: 'gravity',
    facts: [
      {
        focus: 'fall',
        source: GRAVITY,
        text: {
          little: { zh: '重力把東西往地上拉。', en: 'Gravity pulls things down to the ground.' },
          middle: { zh: '你跳起來後會落回地面，這是重力在拉你。東西會掉下來，也是因為重力。', en: 'When you jump, gravity pulls you back down. Gravity also makes dropped things fall.' },
          big: {
            zh: '重力是一種看不見的力，會把東西互相拉近。地球的重力讓你站在地上，也讓丟出去的球落下。重力還抓住了我們呼吸的空氣。',
            en: 'Gravity is an invisible force that pulls things toward each other. Earth\'s gravity keeps you on the ground and makes a thrown ball fall. It also holds down the air we breathe.',
          },
        },
      },
      {
        focus: 'mass',
        source: GRAVITY,
        text: {
          little: { zh: '每樣東西都有重力，連你也有。', en: 'Everything has gravity, even you.' },
          middle: { zh: '每樣有質量的東西都有重力，連你也有！質量越大，重力就越強。', en: 'Everything with mass has gravity, even you! More mass means stronger gravity.' },
          big: {
            zh: '你也會用重力拉地球，只是地球的質量比你大太多了。所以你拉不動地球，地球卻能把你拉在地面上。',
            en: 'You pull on Earth with gravity too, but Earth has far more mass than you. So your pull hardly changes Earth, while Earth\'s pull keeps you on the ground.',
          },
        },
      },
      {
        focus: 'moon',
        source: MOON_FACTS,
        text: {
          little: { zh: '月球的重力比地球小。', en: 'The Moon\'s gravity is weaker than Earth\'s.' },
          middle: { zh: '月球的重力只有地球的六分之一。太空人在月球上走路，好像在彈跳。', en: 'Gravity on the Moon is one-sixth of Earth\'s. Astronauts there seem to bounce as they walk.' },
          big: {
            zh: '月球表面的重力，只有地球的六分之一。看太空人在月球上走路的影片，他們好像一蹦一蹦地跳著前進。',
            en: 'Gravity on the Moon\'s surface is one-sixth of Earth\'s. In videos of moonwalks, astronauts seem to bounce across the ground.',
          },
        },
      },
    ],
    deeper: {
      focus: 'moon',
      source: GRAVITY,
      text: {
        zh: '月球繞著地球轉，是因為地球的重力拉著它。月球的重力也會把海水拉向它，造成漲潮和退潮，叫做潮汐。',
        en: 'Earth\'s gravity keeps the Moon going around Earth. The Moon\'s gravity pulls on the seas too, making the tides rise and fall.',
      },
    },
    quiz: {
      question: { zh: '哪裡的重力比較小？', en: 'Where is gravity weaker?' },
      answers: [
        { zh: '月球', en: 'On the Moon' },
        { zh: '地球', en: 'On Earth' },
      ],
      correct: 0,
    },
  },
  {
    id: 'float-sink',
    category: 'physics',
    title: { zh: '浮和沉', en: 'Float or sink' },
    scene: 'float-sink',
    facts: [
      {
        focus: 'float',
        source: CLAY_BOATS,
        text: {
          little: { zh: '有的東西會浮，有的會沉。', en: 'Some things float, and some things sink.' },
          middle: { zh: '一樣大小時，比水輕的東西會浮。比水重的東西會沉下去。', en: 'Things lighter than the same amount of water float. Things heavier than it sink.' },
          big: {
            zh: '東西會浮還是會沉，要看它的密度。密度比水小的東西會浮，比水大的會沉。密度就是同樣大小時，東西有多重。',
            en: 'Whether something floats or sinks depends on its density. Things less dense than water float, and denser things sink. Density means how heavy something is for its size.',
          },
        },
      },
      {
        focus: 'shape',
        source: CLAY_BOATS,
        text: {
          little: { zh: '黏土球會沉，黏土船會浮。', en: 'A clay ball sinks, but a clay boat floats.' },
          middle: { zh: '一團黏土放進水裡會沉下去。同樣的黏土捏成小船，就能浮起來。', en: 'A lump of clay sinks in water. The same clay shaped into a little boat floats.' },
          big: {
            zh: '黏土的密度比水大，所以一團黏土會沉。捏成船的形狀後，它能推開更多的水。推開的水夠多，黏土船就浮起來了。',
            en: 'Clay is denser than water, so a lump of clay sinks. Shaped like a boat, it pushes aside more water. When it pushes aside enough water, it floats.',
          },
        },
      },
      {
        focus: 'salt',
        source: SALT_WATER,
        text: {
          little: { zh: '東西在鹽水裡比較容易浮。', en: 'Things float more easily in salt water.' },
          middle: { zh: '一杯鹽水比一杯淡水重。所以東西在鹽水裡比較容易浮起來。', en: 'A cup of salt water weighs more than a cup of fresh water. So things float more easily in salt water.' },
          big: {
            zh: '一杯鹽水比一杯淡水還要重。鹽水往上推的力比較大，所以東西更容易浮起來。淡水甚至能浮在鹽水上面。',
            en: 'A cup of salt water weighs more than a cup of fresh water. Salt water pushes up harder, so things float more easily in it. Fresh water can even float on salt water.',
          },
        },
      },
    ],
    deeper: {
      focus: 'shape',
      source: SALT_WATER,
      text: {
        zh: '水會把東西往上推，推的力就等於東西推開的那些水的重量。這叫做阿基米德原理。所以一艘船推開的水要跟船一樣重或更重，才浮得起來。',
        en: 'Water pushes up on an object with a force equal to the weight of the water it pushes aside. This is called Archimedes\' principle. So a boat floats only if the water it pushes aside weighs as much as the boat, or more.',
      },
    },
    quiz: {
      question: { zh: '同一團黏土，怎樣比較容易浮起來？', en: 'How can the same clay float?' },
      answers: [
        { zh: '捏成小船', en: 'Shape it into a boat' },
        { zh: '揉成圓球', en: 'Roll it into a ball' },
      ],
      correct: 0,
    },
  },
  {
    id: 'electricity',
    category: 'physics',
    title: { zh: '電', en: 'Electricity' },
    scene: 'electricity',
    facts: [
      {
        focus: 'safety',
        source: ELECTRIC_SAFETY,
        text: {
          little: { zh: '不要碰插座和電線。', en: 'Never touch sockets or wires.' },
          middle: { zh: '不要把手指或東西伸進插座。手濕濕的時候，不要碰電器。', en: 'Never put fingers or things into a socket. Do not touch anything electric when your hands are wet.' },
          big: {
            zh: '不要把手指或東西伸進插座，也不要碰破掉的電線。身體濕的時候，不要碰電器。看到掉下來的電線，要離遠一點，告訴大人。',
            en: 'Never put fingers or things into a socket, and never touch a broken cord. Do not touch anything electric when you are wet. If you see a fallen power line, stay away and tell an adult.',
          },
        },
      },
      {
        focus: 'circuit',
        source: EIA_SCIENCE,
        text: {
          little: { zh: '電要繞一整圈才能流動。', en: 'Electricity flows only around a complete loop.' },
          middle: { zh: '電要有一條完整的路才能流動，這條路叫作電路。打開電燈開關，電路就接通了。', en: 'Electricity needs a complete path, called a circuit, to flow. Turning on a light switch closes the circuit.' },
          big: {
            zh: '電要有一條完整、沒有斷掉的路才能流，這叫作電路。打開開關，電路接通，電流過燈泡，燈就亮了。關掉開關，電路斷開，電就停了。',
            en: 'Electricity needs a complete path, called a circuit, to flow. Turning a switch on closes the circuit, so electricity flows through the bulb. Turning it off opens the circuit and stops the flow.',
          },
        },
      },
      {
        focus: 'power-plant',
        source: EIA_SCIENCE,
        text: {
          little: { zh: '電從發電廠沿著電線來到家裡。', en: 'Electricity comes to homes from power plants through wires.' },
          middle: { zh: '發電廠會產生電。電沿著高高的電線，一路送到家裡和公司。', en: 'Power plants make electricity. It travels along tall power lines to homes and businesses.' },
          big: {
            zh: '發電廠的發電機，會把其他的能量變成電。掛在高大鐵塔之間的電線，把電送到很遠的地方。變壓器會降低電壓，讓家裡用電比較安全。',
            en: 'Generators at power plants turn other kinds of energy into electricity. Lines hanging between tall metal towers carry it far away. Transformers lower the voltage so electricity is safer to use at home.',
          },
        },
      },
    ],
    deeper: {
      focus: 'circuit',
      source: EIA_SCIENCE,
      text: {
        zh: '電其實是很小很小的電子，從一個原子跑到另一個原子。銅和鋁這類金屬的電子抓得比較鬆，很容易被推動。閃電也是電，是電子從一朵雲跳到另一朵雲或地面。',
        en: 'Electricity is really tiny particles called electrons moving from one atom to another. Metals like copper and aluminium hold their electrons loosely, so they are easy to push along. Lightning is electricity too: electrons jumping between clouds or to the ground.',
      },
    },
    quiz: {
      question: { zh: '電要有什麼才能流動？', en: 'What does electricity need to flow?' },
      answers: [
        { zh: '完整的一圈', en: 'A complete loop' },
        { zh: '斷開的一圈', en: 'A broken loop' },
      ],
      correct: 0,
    },
  },
  {
    id: 'simple-machines',
    category: 'physics',
    title: { zh: '槓桿和滑輪', en: 'Levers and pulleys' },
    scene: 'simple-machines',
    facts: [
      {
        focus: 'lever',
        source: SIMPLE_MACHINES_NASA,
        text: {
          little: { zh: '蹺蹺板是一種槓桿。', en: 'A seesaw is a kind of lever.' },
          middle: { zh: '槓桿是一根架在支點上的硬棒子。它能幫我們抬起或移動東西。', en: 'A lever is a stiff bar resting on a support called a fulcrum. It helps us lift or move loads.' },
          big: {
            zh: '槓桿是一根硬棒子，架在叫作支點的地方。它能幫忙抬起或移動東西。蹺蹺板、鏟子和開瓶器，都是槓桿。',
            en: 'A lever is a stiff bar that rests on a support called a fulcrum. It helps lift or move loads. A seesaw, a shovel and a bottle opener are all levers.',
          },
        },
      },
      {
        focus: 'pulley',
        source: PULLEYS,
        text: {
          little: { zh: '往下拉繩子，旗子就升上去。', en: 'Pull the rope down, and the flag goes up.' },
          middle: { zh: '旗桿上裝了滑輪。往下拉繩子，旗子就會往上升。', en: 'A flagpole has a pulley on it. Pull down on the rope, and the flag rises.' },
          big: {
            zh: '滑輪是一個輪子，繩子繞在上面。旗桿上有滑輪，所以往下拉繩子，旗子就往上升。起重機和一些電梯也用滑輪。',
            en: 'A pulley is a wheel with a rope wrapped around it. A flagpole has one, so pulling the rope down makes the flag go up. Cranes and some elevators use pulleys too.',
          },
        },
      },
      {
        focus: 'ramp',
        source: INCLINED_PLANE,
        text: {
          little: { zh: '用斜坡把東西往上推，比較輕鬆。', en: 'A ramp makes it easier to move things up.' },
          middle: { zh: '走斜坡的路比較長，但比較省力。坐輪椅的人可以走斜坡，不用爬樓梯。', en: 'The path up a ramp is longer, but it takes less effort. People in wheelchairs can use a ramp instead of stairs.' },
          big: {
            zh: '斜坡也是一種簡單機械，叫作斜面。把重物搬上斜坡，比搬上樓梯或梯子更輕鬆。路雖然變長了，用的力氣卻比較小。',
            en: 'A ramp is a simple machine called an inclined plane. Carrying something heavy up a smooth ramp is easier than up stairs or a ladder. The path is longer, but it takes less effort.',
          },
        },
      },
    ],
    deeper: {
      focus: 'pulley',
      source: PULLEYS,
      text: {
        zh: '動滑輪是跟著東西一起移動的滑輪，用它拉起東西只要一半的力氣。把四個滑輪組合起來，只要四分之一的力氣。不過要拉的繩子，也會變成四倍長。',
        en: 'A movable pulley rises with the load, and it halves the pull you need. Four pulleys working together cut it to a quarter. But you must pull four times as much rope.',
      },
    },
    quiz: {
      question: { zh: '升旗時，旗桿用了哪一種機械？', en: 'Which machine helps raise a flag?' },
      answers: [
        { zh: '滑輪', en: 'A pulley' },
        { zh: '斜坡', en: 'A ramp' },
      ],
      correct: 0,
    },
  },
  {
    id: 'heat',
    category: 'physics',
    title: { zh: '熱', en: 'Heat' },
    scene: 'heat',
    facts: [
      {
        focus: 'flow',
        source: HEAT_APS,
        text: {
          little: { zh: '熱會從暖的東西跑到冷的東西。', en: 'Heat moves from warm things to cooler things.' },
          middle: { zh: '兩樣東西碰在一起時，熱會從比較暖的跑到比較冷的。兩邊一樣溫度時，才會停。', en: 'When two things touch, heat flows from the warmer one to the cooler one. It stops when they are the same temperature.' },
          big: {
            zh: '東西碰在一起時，熱總是從比較暖的流向比較冷的。你的手通常比房間裡的東西暖，所以熱會從手流出去。熱一直流，直到兩邊溫度一樣。',
            en: 'When things touch, heat always flows from the warmer one to the cooler one. Your hand is usually warmer than things in a room, so heat flows out of it. It flows until both are the same temperature.',
          },
        },
      },
      {
        focus: 'metal',
        source: HEAT_APS,
        text: {
          little: { zh: '金屬摸起來比木頭冰。', en: 'Metal feels colder than wood.' },
          middle: { zh: '房間裡的金屬和木頭，其實一樣溫度。金屬會很快帶走手的熱，所以摸起來比較冰。', en: 'Metal and wood in a room are really the same temperature. Metal takes heat from your hand faster, so it feels colder.' },
          big: {
            zh: '用溫度計量，房間裡的金屬和木頭都大約是 24°C。熱在金屬裡跑得比在木頭裡快。所以手的熱很快被金屬帶走，摸起來就比較冰。',
            en: 'Measured with a thermometer, metal and wood in a room are both about 24°C. Heat moves through metal faster than through wood. So metal takes heat from your hand quickly and feels colder.',
          },
        },
      },
      {
        focus: 'ice',
        source: HEAT_APS,
        text: {
          little: { zh: '冰塊變暖，就會融化成水。', en: 'When ice warms up, it melts into water.' },
          middle: { zh: '熱跑進冰塊裡，冰就會融化。冰塊放在金屬上，比放在木頭上融化得快。', en: 'When heat flows into ice, the ice melts. Ice melts faster on metal than on wood.' },
          big: {
            zh: '冰塊放在金屬盤上，會比放在木板上融化得更快。因為金屬能讓熱更快傳到冰塊。你可以拿兩塊冰塊，自己比比看。',
            en: 'An ice cube melts faster on a metal plate than on a wooden board. Metal lets heat reach the ice faster. Try it with two ice cubes and see!',
          },
        },
      },
    ],
    deeper: {
      focus: 'metal',
      source: HEAT_APS,
      text: {
        zh: '你的皮膚大約是 34°C，比房間暖大約 10 度。把金屬湯匙和塑膠湯匙放進熱飲裡，金屬湯匙會熱得快很多。最後，兩支湯匙都會變得和熱飲一樣燙。',
        en: 'Your skin is about 34°C, around 10 degrees warmer than the room. Put a metal spoon and a plastic spoon in a hot drink, and the metal one heats up much faster. In the end, both spoons reach the drink\'s temperature.',
      },
    },
    quiz: {
      question: { zh: '金屬為什麼摸起來比木頭冰？', en: 'Why does metal feel colder than wood?' },
      answers: [
        { zh: '它很快帶走手的熱', en: 'It takes heat from your hand fast' },
        { zh: '它本來就比較冷', en: 'It is always colder' },
      ],
      correct: 0,
    },
  },
  {
    id: 'air-pressure',
    category: 'physics',
    title: { zh: '氣壓', en: 'Air pressure' },
    scene: 'air-pressure',
    facts: [
      {
        focus: 'push',
        source: AIR_PRESSURE_JETSTREAM,
        text: {
          little: { zh: '空氣從四面八方推著我們。', en: 'Air pushes on us from every side.' },
          middle: { zh: '空氣是由看不見的小粒子組成的。它們不停撞來撞去，從四面八方推著東西。', en: 'Air is made of tiny bits too small to see. They keep bumping into things and push from every side.' },
          big: {
            zh: '空氣裡有數不清的小分子，一直往各個方向亂跑。它們撞到東西，就推一下，這就是氣壓。所以連東西的下面，也會被空氣往上推。',
            en: 'Air is full of tiny molecules that zoom around in every direction. When they hit something, they push on it, and we call that air pressure. They even push upward from underneath.',
          },
        },
      },
      {
        focus: 'mountain',
        source: MOUNTAIN_AIR_CSIRO,
        text: {
          little: { zh: '在高山上，空氣的推力比較小。', en: 'High on a mountain, air pushes less.' },
          middle: { zh: '爬上玉山這樣的高山時，頭頂上的空氣變少了。所以空氣往下推的力量也變小。', en: 'On a tall mountain like Yushan, there is less air above you. So the air pushes down less.' },
          big: {
            zh: '爬高山或坐飛機時，頭頂上的空氣變少，氣壓就變小。在山腳把空瓶的蓋子蓋緊，再帶到山頂。瓶子裡的空氣會撐大一點，捏一捏就感覺得到。',
            en: 'On a mountain or in a plane, there is less air above you, so air pressure is lower. Close an empty bottle at the bottom of a mountain and carry it up. At the top, the air inside spreads out, and you can feel it when you squeeze.',
          },
        },
      },
      {
        focus: 'typhoon',
        source: TYPHOON_LOW_CWA,
        text: {
          little: { zh: '颱風的中間，氣壓非常低。', en: 'A typhoon has very low air pressure in its middle.' },
          middle: { zh: '颱風是一個中心氣壓很低的大漩渦。它還沒變成颱風時，叫作熱帶性低氣壓。', en: 'A typhoon is a giant swirl of air with very low pressure in the middle. Before it grows into a typhoon, it is called a tropical depression.' },
          big: {
            zh: '颱風是中心氣壓很低的巨大空氣漩渦。還沒變成颱風時，它叫作熱帶性低氣壓。太平洋上的高氣壓，常會帶著颱風走。',
            en: 'A typhoon is a giant swirl of air with very low pressure at its centre. Before it becomes a typhoon, it is called a tropical depression. A big area of high pressure over the Pacific often steers where it goes.',
          },
        },
      },
    ],
    deeper: {
      focus: 'push',
      source: MOUNTAIN_AIR_CSIRO,
      text: {
        zh: '空氣是有重量的。在地上畫一個 1 平方公尺的格子，上面的空氣大約重 1 萬公斤。這差不多是兩頭大象那麼重！',
        en: 'Air has weight. Above a 1-metre square on the ground sits about 10,000 kilograms of air. That is about as heavy as two elephants!',
      },
    },
    quiz: {
      question: { zh: '爬到高山上，氣壓會變得怎樣？', en: 'What happens to air pressure high on a mountain?' },
      answers: [
        { zh: '變小', en: 'It gets lower' },
        { zh: '變大', en: 'It gets higher' },
      ],
      correct: 0,
    },
  },
  {
    id: 'water-pressure',
    category: 'physics',
    title: { zh: '水壓', en: 'Water pressure' },
    scene: 'water-pressure',
    facts: [
      {
        focus: 'deeper',
        source: OCEAN_PRESSURE,
        text: {
          little: { zh: '水越深，推得越用力。', en: 'The deeper the water, the harder it pushes.' },
          middle: { zh: '水也會推東西。在水裡越往下，水推你的力量就越大。', en: 'Water pushes on things too. The deeper you go, the harder the water pushes on you.' },
          big: {
            zh: '水推在東西上的力，叫作水壓。在海裡越往下，水推你的力量就越大。深海的水壓非常大，科學家要坐特製的潛水器去看。',
            en: 'The push of water on things is called water pressure. The deeper you go in the sea, the harder the water pushes. The deep sea has huge pressure, so scientists visit it in special submersibles.',
          },
        },
      },
      {
        focus: 'ears',
        source: OCEAN_PRESSURE,
        text: {
          little: { zh: '在水裡，耳朵感覺得到水在推。', en: 'Under water, your ears can feel the water push.' },
          middle: { zh: '只要在水面下一點點，耳朵就會感覺到推力。這是水在推你的耳朵。', en: 'Even a little way under water, your ears can feel a push. That is the water pushing on them.' },
          big: {
            zh: '空氣一直推著我們，可是我們感覺不到。因為身體裡的液體，也用一樣的力往外推。可是在水面下一點點，耳朵就會感覺到水在推。',
            en: 'Air pushes on us all the time, but we do not feel it. That is because the fluids in our body push back out just as hard. Yet even a little way under water, your ears can feel the water push.',
          },
        },
      },
      {
        focus: 'deep-sea',
        source: DEEP_SEA_PRESSURE,
        text: {
          little: { zh: '深海的動物，不怕很大的水壓。', en: 'Deep-sea animals are fine under huge water pressure.' },
          middle: { zh: '海裡每往下大約 10 公尺，水壓就多一個大氣壓。很多深海動物沒有肺，所以不怕水壓。', en: 'In the sea, pressure goes up about one atmosphere for every 10 metres down. Many deep-sea animals have no lungs, so they live there without trouble.' },
          big: {
            zh: '海裡每往下大約 10 公尺，水壓就增加一個大氣壓。在 100 公尺深，水壓大約是海平面的 10 倍。很多深海動物沒有肺，身體大多是水，所以不怕水壓。',
            en: 'In the sea, pressure goes up about one atmosphere for every 10 metres down. At 100 metres deep, it is about 10 times the pressure at sea level. Many deep-sea animals have no lungs and are mostly water, so they live there without trouble.',
          },
        },
      },
    ],
    deeper: {
      focus: 'deep-sea',
      source: OCEAN_PRESSURE,
      text: {
        zh: '鯨魚的肋骨連著可以彎的軟骨，所以肋骨架在深海被壓扁也不會斷。牠的肺也能安全的被壓扁。所以抹香鯨能潛到 2000 多公尺深，去抓大王魷魚。',
        en: 'A whale\'s ribs are joined by bendable cartilage, so its rib cage can fold under pressure that would break our bones. Its lungs can safely fold too. That lets sperm whales hunt giant squid more than 2,000 metres down.',
      },
    },
    quiz: {
      question: { zh: '在水裡越往下，水壓會怎樣？', en: 'What happens to water pressure as you go deeper?' },
      answers: [
        { zh: '越來越大', en: 'It gets bigger' },
        { zh: '越來越小', en: 'It gets smaller' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sound-on-mars',
    category: 'physics',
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
]
