import type { Topic } from './types.ts'

// 蓋房子 Building things (Hank, 2026-12-27): the machines, materials and safety of a building site.
// 起重機 moved here from 生活科技, unchanged. Safety: one topic (site-fence) teaches "stay outside the
// fence and watch from the sidewalk"; three machine topics end with a safety question (tip). No fact
// suggests a child goes into a site or touches a machine.
const TOWER_CRANE_ABC = 'https://www.scienceabc.com/innovation/how-do-tower-cranes-work.html'

// 2026-12-27: the 蓋房子 topics Hank approved (安全帽 and 鷹架 wait for a children's video).
// Volvo CE, excavator hydraulics: an engine-powered pump pressurises fluid, sent through valves and hoses to cylinders and
// motors; they extend the boom, rotate the cab or drive the machine; control valves regulate the flow; digging,
// swinging and raising the boom can happen at the same time.
const EXCAVATOR_VOLVO = 'https://www.volvoce.com/canada/en-ca/resources/blog/2025/understanding-excavator-hydraulics-part-1/'
// NASA Glenn, Pascal's principle: hydraulics use an incompressible fluid such as oil; 1 pound on a 1 square inch piston
// lifts 10 pounds on a 10 square inch piston; the small piston moves 10 inches, the big one 1 inch.
const HYDRAULICS_NASA = 'https://www.grc.nasa.gov/www/k-12/WindTunnel/Activities/Pascals_principle.html'
// UK HSE, Protecting the public: some children are drawn to sites as exciting places to play; cover pits, remove
// ladders, lock up vehicles and plant, stack materials so they cannot topple or roll; in populated areas a 2-metre
// fence or hoarding; pedestrians must not be struck by vehicles entering or leaving the site.
// Supports the excavator, mixer and site-fence safety tips.
const SITE_PUBLIC_HSE = 'https://www.hse.gov.uk/construction/safetytopics/publicprotection.htm'
// NIOSH, construction equipment visibility: "Blind areas refer to spaces of limited visibility around construction
// vehicles and equipment"; diagrams for dump trucks, dozers, hydraulic excavators, rollers and more.
// Supports the dump-truck safety tip.
export const BLIND_AREAS_NIOSH = 'https://www.cdc.gov/niosh/motor-vehicle/constructionequipmentvisibilitydiagram/index.html'
// Wikipedia, Dump truck: carries dirt, gravel or demolition waste; an open-box bed hinged at the rear, with hydraulic
// rams that lift the front so the load is dumped behind the truck; as of late 2013 the largest haul truck is the
// 450-tonne BelAZ 75710, followed by trucks such as the Cat 797F at 363 tonnes.
const DUMP_TRUCK_WP = 'https://en.wikipedia.org/wiki/Dump_truck'
// Caterpillar 797F specs: body hoists are twin, two-stage hydraulic cylinders; body raise time 25 s; overall height
// with the body raised 15,701 mm.
const DUMP_797F_CAT = 'https://www.cat.com/en_US/products/new/equipment/off-highway-trucks/mining-trucks/18093014.html'
// Wikipedia, Concrete mixer: in-transit mixers can be charged with dry materials and water and mix on the way, or carry
// central-mixed concrete; turning the drum keeps it liquid; a spiral blade pushes the concrete deeper one way and,
// turned the other way, forces it out like an Archimedes' screw, onto chutes, a pump or a conveyor; the concrete
// begins to set as soon as it is in the truck, many contractors want it placed within 90 minutes; hardened
// concrete may have to be broken out with jackhammers, so mixers rarely travel far from their plant.
const MIXER_WP = 'https://en.wikipedia.org/wiki/Concrete_mixer'
// PBS Building Big, Materials Lab: concrete is cement, water and small stones; cheap, fireproof, weatherproof, moulds
// to any shape, strong in compression, weak in tension; reinforced concrete hides steel bars and is strong both ways;
// used for bridges, dams and skyscrapers.
const CONCRETE_PBS = 'https://www.pbs.org/wgbh/buildingbig/lab/materials_text.html'
// Penn State CE 584, Curing: cement acts as a glue; strength comes from hydration, started by water; it continues for
// many years while water is present; concrete left to dry in air gains only 50% of the strength of moist-cured
// concrete; curing by spraying or plastic sheeting.
const CONCRETE_CURING_PSU = 'https://www.engr.psu.edu/ce/courses/ce584/concrete/library/construction/curing/curing.html'
// 營造安全衛生設施標準: §8 fixed fence all round a site, warning signs in plain view, movable fences or warning tape for
// big civil works; §11 gate shut when not needed, sign forbidding unauthorised entry, a traffic guide when the gate
// must stay open for trucks; §11-1 hard hats for everyone working on a site, worn correctly; §20 guardrails at least
// 90 cm; §43 bamboo at least 4 cm across at the thin end, no cracks or rot; §45 scaffolds tied to the building at
// most 5.5 m apart vertically and 7.5 m horizontally; §48 platforms on scaffolds 2 m or higher at least 40 cm wide,
// gaps no more than 3 cm; §52 sloping screens and nets below scaffolds next to buildings or over walkways.
const SITE_LAW_TW = 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060014'
// US Army FM 5-434, ch. 2 Dozers (a mirror copy; the army copy did not load): bolted-on hardened-steel cutting edges and
// side bits wear out fast; tilt and pitch; tracks run the full length, low ground-bearing pressure; downhill dozing
// increases production; rippers, first gear, packed soil, shale, asphalt; never turn with the rippers in the ground.
const DOZER_FM = 'https://wiki.opensourceecology.org/images/d/d0/FM5-434.pdf'
// Caltrans Foundation Manual, ch. 7 Driven piles: timber piles first, concrete piles from 1897 in Europe, steel piles
// cost more but carry greater loads; driving forces a pile in and displaces the soil; the drop hammer, invented
// centuries ago, still used, energy = weight x fall; the diesel hammer cycle; vibratory drivers use two eccentric
// weight sets turning opposite ways for an entirely vertical vibration, gentler on nearby structures.
const PILES_CALTRANS = 'https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/structureconstruction/foundation/sc-foundation-chapt7-a11y.pdf'
// Pavement Interactive, compaction equipment: steel drums 86-215 cm wide; rollers 0.9-18 tonnes; ballast with sand or
// water; water sprayed on drums and a bar wipes off asphalt, but the water cools it; vibration from a rotating
// eccentric weight, 1,600-3,600 vibrations a minute, helps stones settle; thin lifts are rolled without vibration.
const PAVE_ROLLERS = 'https://pavementinteractive.org/reference-desk/construction/compaction/compaction-equipment/'
// Pavement Interactive, importance of compaction: above 7% air voids, each extra 1% costs about 10% of pavement life
// (about 1 year); high air voids let water in; 3-8% air voids is the best compromise.
const PAVE_AIR = 'https://pavementinteractive.org/reference-desk/construction/compaction/compaction-importance/'

export const TOPICS: Topic[] = [
  {
    id: 'crane',
    category: 'construction',
    title: { zh: '起重機為什麼不會倒？', en: 'Why doesn\'t a crane tip over?' },
    scene: 'crane',
    facts: [
      {
        focus: 'balance',
        source: TOWER_CRANE_ABC,
        text: {
          little: { zh: '起重機的短手臂，掛著很重的配重。', en: 'A crane has heavy weights on its short arm.' },
          middle: {
            zh: '長手臂吊東西，短手臂掛著配重。兩邊平衡，起重機就不會倒。',
            en: 'The long arm lifts loads, and the short arm holds heavy weights. The two sides balance, so the crane does not tip.',
          },
          big: {
            zh: '塔式起重機有一長一短兩隻手臂。長手臂吊東西，短手臂掛著很重的配重。兩邊繞著中間的塔身互相平衡，就像蹺蹺板。',
            en: 'A tower crane has a long arm and a short arm. The long arm lifts loads, and the short arm carries heavy counterweights. The two sides balance around the tower, like a seesaw.',
          },
        },
      },
      {
        focus: 'hook',
        source: TOWER_CRANE_ABC,
        text: {
          little: { zh: '小車子帶著吊鉤，在手臂上跑。', en: 'A little trolley carries the hook along the arm.' },
          middle: {
            zh: '吊鉤掛在小車子上。小車子在手臂上前後跑，鋼索把吊鉤拉上拉下。',
            en: 'The hook hangs from a trolley that runs along the arm. Steel cables pull the hook up and down.',
          },
          big: {
            zh: '吊鉤掛在一台小車子上，小車子沿著手臂往前或往後跑。鋼索和滑輪把吊鉤拉上去或放下來。塔頂有轉盤，讓整隻手臂可以轉圈。',
            en: 'The hook hangs from a trolley that runs along the arm, toward or away from the tower. Steel cables and pulleys raise and lower the hook. A turning unit on top lets the arm swing round.',
          },
        },
      },
      {
        focus: 'cab',
        source: TOWER_CRANE_ABC,
        text: {
          little: { zh: '司機坐在高高的小房間裡。', en: 'The driver sits in a little room up high.' },
          middle: {
            zh: '司機爬梯子到塔頂的駕駛室。東西太重時，機器會發出警告。',
            en: 'The operator climbs ladders up to the cab at the top. If a load is too heavy, the crane warns the operator.',
          },
          big: {
            zh: '塔式起重機站在很大的水泥底座上。司機要爬塔身裡的梯子，才能到頂上的駕駛室。起重機能幫自己加高塔身，跟著大樓一起長高。',
            en: 'A tower crane stands on a huge concrete base. The operator climbs ladders inside the tower to reach the cab at the top. The crane can make itself taller by adding sections to its tower.',
          },
        },
      },
    ],
    deeper: {
      focus: 'balance',
      source: TOWER_CRANE_ABC,
      text: {
        zh: '吊的東西離塔身越遠，越容易把起重機拉倒。所以越重的東西，要吊在越靠近塔身的地方。例如有的起重機吊10公噸的東西，最遠只能離塔身30公尺。',
        en: 'The farther a load hangs from the tower, the harder it pulls the crane over. So heavier loads are lifted closer to the tower. One crane, for example, can hold a 10-tonne load no more than 30 metres out.',
      },
    },
    quiz: {
      question: { zh: '起重機短短的那隻手臂上，掛著什麼？', en: 'What hangs on the crane\'s short arm?' },
      answers: [
        { zh: '很重的配重', en: 'Heavy counterweights' },
        { zh: '吊鉤', en: 'The hook' },
      ],
      correct: 0,
    },
  },
  {
    id: 'excavator',
    category: 'construction',
    title: { zh: '挖土機的手臂為什麼那麼有力？', en: "Why is an excavator's arm so strong?" },
    scene: 'excavator',
    facts: [
      {
        focus: 'arm',
        source: EXCAVATOR_VOLVO,
        text: {
          little: { zh: '油推著挖土機的手臂動。', en: "Oil pushes the excavator's arm to make it move." },
          middle: {
            zh: '幫浦把油推進管子裡。油推動油壓缸，手臂就舉起來。',
            en: 'A pump pushes oil through hoses. The oil pushes on cylinders, and the arm lifts.',
          },
          big: {
            zh: '引擎帶動幫浦，把油加壓，再送進管子。油推動油壓缸裡的活塞，讓手臂伸出或收回。控制閥決定油往哪裡去。',
            en: 'The engine drives a pump that puts oil under pressure and sends it through hoses. The oil pushes pistons in the cylinders, so the arm reaches out or pulls back. Valves choose where the oil goes.',
          },
        },
      },
      {
        focus: 'oil',
        source: HYDRAULICS_NASA,
        text: {
          little: { zh: '小小一推，變成大大的力氣。', en: 'A small push becomes a big push.' },
          middle: {
            zh: '油很難被壓扁，會把推力傳到另一頭。推小活塞，大活塞就能舉起重東西。',
            en: 'Oil can hardly be squashed, so it passes a push along. Push a small piston, and a big piston lifts a heavy load.',
          },
          big: {
            zh: '油幾乎壓不扁，壓力會傳遍整個管子。在美國太空總署的例子裡，小活塞上放1磅，大活塞就能舉起10磅。大活塞的面積是小活塞的10倍。',
            en: "Oil can hardly be squashed, so pressure spreads through all of it. In a NASA example, 1 pound on a small piston lifts 10 pounds on a big one. The big piston's face is 10 times bigger.",
          },
        },
      },
      {
        focus: 'turn',
        source: EXCAVATOR_VOLVO,
        text: {
          little: { zh: '挖土機的上半身會轉。', en: 'The top of an excavator can turn round.' },
          middle: {
            zh: '油壓馬達讓上半身轉動，也讓履帶前進。司機可以一邊挖，一邊轉，一邊舉高手臂。',
            en: 'Oil motors turn the top and drive the tracks. The driver can dig, turn and lift the arm at the same time.',
          },
          big: {
            zh: '油壓缸讓大臂、小臂和挖斗動起來。油壓馬達讓駕駛室轉動，也讓整台機器前進。好的油路能讓挖土、轉身和舉臂同時進行。',
            en: 'Cylinders move the boom, the arm and the bucket. Oil motors turn the cab and drive the whole machine. Good oil circuits let it dig, swing and lift at the same time.',
          },
        },
      },
    ],
    deeper: {
      focus: 'oil',
      source: HYDRAULICS_NASA,
      text: {
        zh: '不過，力氣不是白來的。小活塞要往下推10英寸，大活塞才上升1英寸。用比較長的距離，換來比較大的力氣。',
        en: 'But the extra push is not free. The small piston must go down 10 inches to lift the big one just 1 inch. A longer push buys a bigger force.',
      },
    },
    // The answer comes from SITE_PUBLIC_HSE: some children are drawn to sites to play; vehicles and plant are locked up.
    quiz: {
      tip: true,
      question: { zh: '工地裡停著一台挖土機，可以爬上去玩嗎？', en: 'An excavator is parked on a building site. Can you climb on it?' },
      answers: [
        { zh: '不行，在圍籬外面看就好', en: 'No, watch from outside the fence' },
        { zh: '可以，爬上去坐坐看', en: 'Yes, climb up and sit in it' },
      ],
      correct: 0,
    },
  },
  {
    id: 'dump-truck',
    category: 'construction',
    title: { zh: '砂石車怎麼把沙子倒出來？', en: 'How does a dump truck tip out its load?' },
    scene: 'dump-truck',
    facts: [
      {
        focus: 'box',
        source: DUMP_TRUCK_WP,
        text: {
          little: { zh: '砂石車的車斗會翹起來。', en: 'The big box on a dump truck tips up.' },
          middle: {
            zh: '車斗的後面有轉軸。前面抬高，沙子就從後面滑出來。',
            en: 'The box is hinged at the back. When the front lifts, the sand slides out behind.',
          },
          big: {
            zh: '砂石車又叫傾卸卡車，載的是泥土和砂石。車斗的後端用轉軸固定，前端被抬高。車斗斜了，裡面的砂石就倒在車子後面。',
            en: 'A dump truck carries dirt, gravel or broken bits of buildings. Its box is hinged at the back, and the front lifts up. As the box tilts, the load pours out behind the truck.',
          },
        },
      },
      {
        focus: 'lift',
        source: DUMP_797F_CAT,
        text: {
          little: { zh: '油壓缸把車斗推高。', en: 'Oil cylinders push the box up.' },
          middle: {
            zh: '車斗下面有油壓缸。油推進去，缸就變長，把車斗頂起來。',
            en: 'Oil cylinders sit under the box. Oil pushes in, the cylinders grow longer, and the box rises.',
          },
          big: {
            zh: 'Cat 797F礦場卡車，用兩支油壓缸頂起車斗。每支油壓缸像望遠鏡一樣，可以分兩段伸長。車斗抬到最高，大約要25秒。',
            en: 'One giant mining truck, the Cat 797F, lifts its box with two oil cylinders. Each one slides out in two stages, like a telescope. Raising the box takes about 25 seconds.',
          },
        },
      },
      {
        focus: 'giant',
        source: DUMP_TRUCK_WP,
        text: {
          little: { zh: '最大的礦場卡車，能載450公噸。', en: 'The biggest mine truck carries 450 tonnes.' },
          middle: {
            zh: '礦場用的卡車特別大。最大的一台，一次能載450公噸的石頭。',
            en: 'Trucks in mines are extra big. The biggest one can carry 450 tonnes of rock in one load.',
          },
          big: {
            zh: '到2013年為止，最大的礦場卡車是BelAZ 75710。它一次能載450公噸。Cat 797F等卡車排在後面，能載363公噸。',
            en: 'As of 2013, the biggest haul truck ever built was the BelAZ 75710. It carries 450 tonnes in one load. Trucks like the Cat 797F come next, with 363 tonnes.',
          },
        },
      },
    ],
    deeper: {
      focus: 'lift',
      source: DUMP_797F_CAT,
      text: {
        zh: 'Cat 797F的車斗抬到最高時，整台車有15.7公尺高。差不多是5層樓的高度。',
        en: 'With its box raised all the way, the Cat 797F stands 15.7 metres tall. That is about as tall as a 5-storey building.',
      },
    },
    // The answer comes from BLIND_AREAS_NIOSH: big machines have blind areas the driver cannot see.
    quiz: {
      tip: true,
      question: { zh: '大卡車要倒車或轉彎時，你要站在哪裡？', en: 'A big truck is backing up or turning. Where should you stand?' },
      answers: [
        { zh: '離得遠遠的，讓司機看得到你', en: 'Far away, where the driver can see you' },
        { zh: '站在輪子旁邊看', en: 'Right next to its wheels' },
      ],
      correct: 0,
    },
  },
  {
    id: 'concrete-mixer',
    category: 'construction',
    title: { zh: '水泥車的大桶子為什麼一直轉？', en: "Why does a mixer truck's drum keep turning?" },
    scene: 'concrete-mixer',
    facts: [
      {
        focus: 'drum',
        source: MIXER_WP,
        text: {
          little: { zh: '攪拌筒慢慢轉，讓混凝土保持軟軟的。', en: 'The drum turns slowly to keep the concrete soft.' },
          middle: {
            zh: '水、砂、石頭和水泥倒進攪拌筒。卡車一路開，攪拌筒一路轉。',
            en: 'Water, sand, stones and cement go into the drum. The drum keeps turning all the way to the site.',
          },
          big: {
            zh: '攪拌車可以裝進乾的材料和水，在路上一邊開一邊拌。也可以裝已經拌好的混凝土。攪拌筒不停轉動，讓混凝土保持可以流動的樣子。',
            en: 'A mixer truck can be loaded with dry materials and water, and mix them on the way. Or it can carry concrete that is already mixed. Turning the drum keeps the concrete runny until it arrives.',
          },
        },
      },
      {
        focus: 'blade',
        source: MIXER_WP,
        text: {
          little: { zh: '攪拌筒裡有一圈圈螺旋葉片。', en: 'Inside the drum is a spiral blade.' },
          middle: {
            zh: '往一邊轉，葉片把混凝土推向裡面。往另一邊轉，混凝土就被推出來。',
            en: 'Turned one way, the spiral pushes the concrete deeper in. Turned the other way, it pushes the concrete out.',
          },
          big: {
            zh: '攪拌筒裡有螺旋形的葉片，像一根大螺絲。在路上，攪拌筒往一邊轉，把混凝土推到筒子深處。到了工地，攪拌筒反過來轉，葉片就把混凝土送出來。',
            en: 'A spiral blade inside the drum works like a giant screw. On the road, the drum turns one way and pushes the concrete deeper in. At the site, the drum turns the other way, and the blade carries the concrete out.',
          },
        },
      },
      {
        focus: 'chute',
        source: MIXER_WP,
        text: {
          little: { zh: '混凝土順著滑槽流出來。', en: 'The concrete slides down a chute.' },
          middle: {
            zh: '混凝土一裝上車，就開始慢慢變硬。所以要趕快送到，順著滑槽倒下去。',
            en: 'Concrete starts to set as soon as it is loaded. So it must get there fast and pour down the chute.',
          },
          big: {
            zh: '混凝土一裝上車，就開始凝固。很多工地要求，裝車後90分鐘內就要倒好。卡車開不近時，就用幫浦和長管子把混凝土送過去。',
            en: 'Concrete begins to set as soon as it is in the truck. Many builders want it in place within 90 minutes of loading. If the truck cannot get close, a pump and a long hose carry the concrete.',
          },
        },
      },
    ],
    deeper: {
      focus: 'drum',
      source: MIXER_WP,
      text: {
        zh: '如果混凝土在攪拌筒裡變硬了，就麻煩了。工人可能要拿大鑽子一點一點把它敲掉。所以攪拌車通常不會開離工廠太遠。',
        en: 'If the concrete hardens inside the drum, workers may have to break it out with jackhammers. That is one reason mixer trucks rarely travel far from the concrete plant.',
      },
    },
    // The answer comes from SITE_PUBLIC_HSE (people walking by must not be struck by vehicles entering or leaving the site) and SITE_LAW_TW §11 (a traffic guide at the gate).
    quiz: {
      tip: true,
      question: { zh: '水泥車正要開出工地大門，你要怎麼做？', en: 'A mixer truck is driving out of the site gate. What should you do?' },
      answers: [
        { zh: '停下來，在遠一點的地方等它開走', en: 'Stop and wait well back until it has gone' },
        { zh: '趕快從大門前面跑過去', en: 'Run past the gate in front of it' },
      ],
      correct: 0,
    },
  },
  {
    id: 'concrete',
    category: 'construction',
    title: { zh: '軟軟的混凝土，怎麼變得像石頭一樣硬？', en: 'How does soft, wet concrete turn as hard as rock?' },
    scene: 'concrete',
    facts: [
      {
        focus: 'mix',
        source: CONCRETE_PBS,
        text: {
          little: { zh: '混凝土是水泥、水和小石頭。', en: 'Concrete is cement, water and little stones.' },
          middle: {
            zh: '水泥、水和小石頭拌在一起，就是混凝土。它能倒進模子，做成各種形狀。',
            en: 'Mix cement, water and small stones, and you get concrete. It can be poured into a mould of any shape.',
          },
          big: {
            zh: '混凝土由水泥、水和小石頭做成。它便宜、不怕火，也不怕風吹雨打。剛拌好時軟軟的，能倒進模子，做成任何形狀。',
            en: 'Concrete is made of cement, water and small stones. It is cheap, it does not burn, and it stands up to the weather. When fresh, it can be poured into a mould of any shape.',
          },
        },
      },
      {
        focus: 'harden',
        source: CONCRETE_CURING_PSU,
        text: {
          little: { zh: '水泥加水，會變成黏住石頭的膠。', en: 'Cement and water make a glue that holds the stones.' },
          middle: {
            zh: '混凝土不是曬乾才變硬的。水和水泥起了變化，像膠水一樣把石頭黏住。',
            en: 'Concrete does not harden by drying out. Water and cement react and glue the stones together.',
          },
          big: {
            zh: '水泥碰到水，會起化學變化，叫做「水化」。水化讓水泥像膠水一樣，把石頭黏在一起。只要裡面還有水，它就會繼續變硬很多年。',
            en: 'When cement meets water, a chemical change called hydration begins. Hydration makes the cement act like glue that holds the stones together. As long as water is there, it keeps going for many years.',
          },
        },
      },
      {
        focus: 'rebar',
        source: CONCRETE_PBS,
        text: {
          little: { zh: '鋼筋藏在混凝土裡，讓它更堅固。', en: 'Steel bars hide inside to make concrete stronger.' },
          middle: {
            zh: '混凝土很耐壓，卻很怕被拉。裡面放鋼筋，壓和拉都不怕。',
            en: 'Concrete is strong when squeezed but weak when pulled. Steel bars inside make it strong both ways.',
          },
          big: {
            zh: '用力擠混凝土，它很難碎；用力拉，它很容易斷。鋼筋很耐拉，所以工人把鋼筋藏在混凝土裡。這種「鋼筋混凝土」能蓋橋、水壩和摩天大樓。',
            en: 'Squeeze concrete and it holds; pull it and it breaks easily. Steel is strong when pulled, so steel bars are hidden inside. This reinforced concrete builds bridges, dams and skyscrapers.',
          },
        },
      },
    ],
    deeper: {
      focus: 'harden',
      source: CONCRETE_CURING_PSU,
      text: {
        zh: '讓混凝土在空氣中乾掉，它只有一半的強度。一直保持濕濕的，才會最堅固。所以工人會灑水，或用塑膠布蓋住新的混凝土。',
        en: 'Concrete left to dry in the air gets only half as strong. Kept moist, it grows strongest. So builders spray new concrete with water or cover it with plastic sheets.',
      },
    },
    // The answer comes from CONCRETE_PBS.
    quiz: {
      question: { zh: '工人為什麼要把鋼筋放進混凝土裡？', en: 'Why do builders put steel bars inside concrete?' },
      answers: [
        { zh: '讓它被拉的時候也不會斷', en: 'So it does not break when pulled' },
        { zh: '讓它變得比較輕', en: 'To make it lighter' },
      ],
      correct: 0,
    },
  },
  {
    id: 'site-fence',
    category: 'construction',
    title: { zh: '工地外面為什麼圍著高高的牆？', en: 'Why is there a tall wall around a building site?' },
    scene: 'site-fence',
    facts: [
      {
        focus: 'fence',
        source: SITE_LAW_TW,
        text: {
          little: { zh: '工地四周，圍著一圈圍籬。', en: 'A fence goes all the way round a building site.' },
          middle: {
            zh: '法律規定，工地四周要有固定的圍籬。顯眼的地方，還要掛警告標示。',
            en: 'The law says a site needs a fixed fence all round. Warning signs must hang where people can see them.',
          },
          big: {
            zh: '臺灣的法律規定，工地四周要設固定式圍籬。明顯的位置要裝警告標示。很大的工程如果圍不起來，可以改用移動圍籬和警示帶。',
            en: 'In Taiwan, the law says a site must have a fixed fence all the way round. Warning signs must go where everyone can see them. Very big jobs that are hard to fence can use movable fences and warning tape.',
          },
        },
      },
      {
        focus: 'gate',
        source: SITE_LAW_TW,
        text: {
          little: { zh: '工地大門，平常都關著。', en: 'The site gate stays shut most of the time.' },
          middle: {
            zh: '不用進出的時候，大門要關起來。門上寫著：沒有事的人不能進去。',
            en: 'When no one needs to go in or out, the gate is shut. A sign says people with no work there must keep out.',
          },
          big: {
            zh: '工地大門平常要關好，並寫上「無關人員禁止進入」。如果卡車進出很頻繁，大門必須開著，就要派交通引導員。引導員會指揮車子安全進出。',
            en: 'The gate must be kept shut, with a sign saying "No entry for unauthorised people". If trucks come and go so often that it must stay open, a traffic guide is posted. The guide directs vehicles safely in and out.',
          },
        },
      },
      {
        focus: 'inside',
        source: SITE_PUBLIC_HSE,
        text: {
          little: { zh: '工地裡有深坑和大機器。', en: 'A site has deep holes and big machines.' },
          middle: {
            zh: '有些小朋友覺得工地很好玩。所以工人下班前，會蓋好坑洞、鎖好機器。',
            en: 'Some children think a site looks like fun to play in. So before going home, builders cover holes and lock up machines.',
          },
          big: {
            zh: '英國的安全指南說，有些孩子會被工地吸引，把它當成遊樂場。所以每天收工前，工人要圍住或蓋住坑洞，拿走梯子，鎖好機器。材料也要放好，不會倒下或滾走。',
            en: 'A UK safety guide says some children are drawn to building sites as places to play. So at the end of each day, builders cover pits, take away ladders and lock up machines. They stack materials so nothing can topple or roll.',
          },
        },
      },
    ],
    deeper: {
      focus: 'fence',
      source: SITE_PUBLIC_HSE,
      text: {
        zh: '英國的指南說，人多的地方，工地通常圍著兩公尺高的圍籬或圍牆。兩公尺，比大多數大人還高。',
        en: 'A UK guide says sites in busy places usually have a fence or solid wall 2 metres high. That is taller than most grown-ups.',
      },
    },
    // The answer comes from SITE_PUBLIC_HSE: builders must keep children out of the site and away from danger.
    quiz: {
      tip: true,
      question: { zh: '你的球滾進工地了，要怎麼辦？', en: 'Your ball rolls into a building site. What should you do?' },
      answers: [
        { zh: '請大人去告訴工人', en: 'Ask a grown-up to tell the workers' },
        { zh: '自己爬進去撿', en: 'Climb in and get it' },
      ],
      correct: 0,
    },
  },
  {
    id: 'bulldozer',
    category: 'construction',
    title: { zh: '推土機怎麼推得動一大堆土？', en: 'How does a bulldozer push a huge pile of dirt?' },
    scene: 'bulldozer',
    facts: [
      {
        focus: 'blade',
        source: DOZER_FM,
        text: {
          little: { zh: '推土機前面有一片大鏟刀。', en: 'A bulldozer has a big blade at the front.' },
          middle: {
            zh: '大鏟刀把土往前推。鏟刀底下的鋼刃磨得很快，所以用螺絲鎖著，方便換新。',
            en: 'The big blade pushes the dirt forward. Its steel edge wears out fast, so it is bolted on and easy to replace.',
          },
          big: {
            zh: '鏟刀的底部和兩側，裝著硬化鋼做的刀刃。刀刃一直刮地，磨損得很快，所以用螺栓鎖上，方便更換。司機還能讓鏟刀傾斜或前後仰。',
            en: 'The blade has cutting edges of hardened steel along its bottom and sides. They scrape the ground all day and wear out fast, so they are bolted on for easy replacing. The driver can also tilt the blade or tip it forward and back.',
          },
        },
      },
      {
        focus: 'tracks',
        source: DOZER_FM,
        text: {
          little: { zh: '長長的履帶，把重量分散開來。', en: 'Long tracks spread out its weight.' },
          middle: {
            zh: '履帶從車頭一直鋪到車尾。重量分散開來，壓在地上的壓力就變小了。',
            en: 'The tracks run the whole length of the bulldozer. The weight is spread out, so it presses lightly on each part of the ground.',
          },
          big: {
            zh: '推土機的引擎裝在底盤上，底盤架在兩條履帶上。履帶跟車身一樣長，讓它壓在地上的壓力很小。這讓推土機能在很多種地面上工作。',
            en: "A bulldozer's engine sits on an undercarriage that rides on two tracks. The tracks run its full length, so it presses only lightly on the ground. That lets it work on many kinds of ground.",
          },
        },
      },
      {
        focus: 'ripper',
        source: DOZER_FM,
        text: {
          little: { zh: '後面的大爪子，能把硬土弄鬆。', en: 'A claw at the back breaks up hard ground.' },
          middle: {
            zh: '後面的爪子叫「鬆土器」。它插進硬土裡往前拉，把土弄碎，再讓鏟刀推走。',
            en: 'The claw at the back is called a ripper. It digs into hard ground and breaks it up for the blade.',
          },
          big: {
            zh: '鬆土器的尖齒插進地裡，推土機慢慢往前開，就能把硬土、頁岩和柏油弄碎。尖齒插在土裡時，推土機只能直直走。轉彎會把機器弄壞。',
            en: "The ripper's teeth sink into the ground while the bulldozer drives slowly forward in first gear. This breaks up packed soil, shale and even asphalt. Turning with the teeth in the ground would damage the machine.",
          },
        },
      },
    ],
    deeper: {
      focus: 'blade',
      source: DOZER_FM,
      text: {
        zh: '推土機往下坡推土，效率最高。司機先在坡頂堆好幾堆土，再一次全部推下去。重力也在幫忙推。',
        en: 'Pushing downhill gets the most work done. The driver piles several loads at the top of the slope, then pushes them down in one go. Gravity helps with the push.',
      },
    },
    // The answer comes from DOZER_FM.
    quiz: {
      question: { zh: '推土機後面的大爪子是做什麼的？', en: 'What does the claw at the back of a bulldozer do?' },
      answers: [
        { zh: '把硬硬的地弄碎', en: 'Breaks up hard ground' },
        { zh: '把土裝進卡車', en: 'Loads dirt into trucks' },
      ],
      correct: 0,
    },
  },
  {
    id: 'pile-driver',
    category: 'construction',
    title: { zh: '工地裡「碰、碰」的聲音是什麼？', en: 'What makes that loud bang, bang at a building site?' },
    scene: 'pile-driver',
    facts: [
      {
        focus: 'hammer',
        source: PILES_CALTRANS,
        text: {
          little: { zh: '重重的鎚子掉下來，把樁打進地裡。', en: 'A heavy hammer drops and knocks a pile down.' },
          middle: {
            zh: '打樁機把重鎚吊高，再讓它掉下來。一下又一下，樁就越打越深。',
            en: 'The pile driver lifts a heavy weight and lets it drop. Bang after bang, the pile goes deeper.',
          },
          big: {
            zh: '最古老的打樁方法，是用繩子把重物吊高，再讓它自由落下，撞擊樁頭。這種「落鎚」幾百年前就發明了，現在還在用。鎚子越重、掉得越高，力量就越大。',
            en: 'The oldest way is to lift a heavy weight with a rope and let it fall onto the pile. This drop hammer was invented centuries ago and is still used today. The heavier the weight and the higher the drop, the more energy it has.',
          },
        },
      },
      {
        focus: 'pile',
        source: PILES_CALTRANS,
        text: {
          little: { zh: '樁是很長的柱子，打進地底下。', en: 'A pile is a long post driven into the ground.' },
          middle: {
            zh: '打樁就是把樁硬擠進地裡，把旁邊的土推開。樁撐住上面的建築。',
            en: 'Driving a pile forces it into the ground and pushes the soil aside. The piles hold up what is built on top.',
          },
          big: {
            zh: '以前的樁都用木頭做。1897年，歐洲開始用混凝土樁。現在還有鋼做的樁，雖然貴，卻能撐住更重的建築。',
            en: 'The first piles were made of wood. Concrete piles began in Europe in 1897. Steel piles are used today too: they cost more but can carry heavier loads.',
          },
        },
      },
      {
        focus: 'shake',
        source: PILES_CALTRANS,
        text: {
          little: { zh: '有的打樁機，把樁「抖」進地裡。', en: 'Some pile drivers shake the pile into the ground.' },
          middle: {
            zh: '震動打樁機裡有兩組會轉的重塊。它們一直上下抖，讓土鬆開，樁就滑下去。',
            en: 'A vibrating pile driver has two sets of spinning weights. They shake the pile up and down, the soil loosens, and the pile slides in.',
          },
          big: {
            zh: '震動打樁機裡有兩組偏心的重塊，朝相反方向轉。左右的晃動互相抵消，只剩下上下震動。這樣地面晃得比較小，旁邊的房子比較安全。',
            en: 'A vibrating pile driver has two sets of off-centre weights spinning in opposite directions. Their side-to-side shakes cancel out, leaving only up-and-down shaking. The ground shakes less, which is safer for buildings nearby.',
          },
        },
      },
    ],
    deeper: {
      focus: 'hammer',
      source: PILES_CALTRANS,
      text: {
        zh: '柴油打樁鎚掉下來時，會把空氣壓緊，再噴進柴油。鎚子一撞，柴油就爆炸，把樁往下推，也把鎚子彈回高處。所以會一直「碰、碰」地響。',
        en: 'In a diesel hammer, the falling weight squeezes the air and fuel is sprayed in. When it strikes, the fuel bursts into flame, pushing the pile down and throwing the weight back up. That is the bang, bang you hear.',
      },
    },
    // The answer comes from PILES_CALTRANS.
    quiz: {
      question: { zh: '打樁機把什麼打進地裡？', en: 'What does a pile driver knock into the ground?' },
      answers: [
        { zh: '長長的樁', en: 'Long posts called piles' },
        { zh: '大石頭', en: 'Big rocks' },
      ],
      correct: 0,
    },
  },
  {
    id: 'road-roller',
    category: 'construction',
    title: { zh: '壓路機為什麼那麼重？', en: 'Why is a road roller so heavy?' },
    scene: 'road-roller',
    facts: [
      {
        focus: 'drum',
        source: PAVE_ROLLERS,
        text: {
          little: { zh: '重重的大滾筒，把新馬路壓平。', en: 'A heavy steel drum presses the new road flat.' },
          middle: {
            zh: '壓路機用鋼做的滾筒，壓緊熱熱的柏油。它重1到18公噸。',
            en: 'A road roller uses steel drums to press down hot asphalt. It weighs about 1 to 18 tonnes.',
          },
          big: {
            zh: '壓路機用鋼做的滾筒，把熱熱的柏油壓緊。它通常重0.9到18公噸，滾筒可以寬到2公尺以上。有的還能裝進沙子或水，讓自己變得更重。',
            en: 'Steel drums press the hot asphalt down tight. Rollers usually weigh 0.9 to 18 tonnes, and a drum can be over 2 metres wide. Some can be filled with sand or water to make them heavier.',
          },
        },
      },
      {
        focus: 'shake',
        source: PAVE_ROLLERS,
        text: {
          little: { zh: '有的滾筒會一邊滾一邊抖。', en: 'Some drums shake as they roll.' },
          middle: {
            zh: '滾筒裡有一塊偏心的重塊在轉，讓滾筒一直抖。抖一抖，石子就擠進更緊的位置。',
            en: 'An off-centre weight spins inside the drum and makes it shake. The shaking helps the stones settle into tighter places.',
          },
          big: {
            zh: '震動滾筒裡有一塊偏心的重塊在轉，每分鐘可以抖1600到3600下。震動讓石子滑進最緊密的位置。不過路面太薄時，就不能開震動。',
            en: 'In a vibrating drum, an off-centre weight spins and shakes it 1,600 to 3,600 times a minute. The shaking lets stones slide into their tightest positions. On very thin layers, though, the shaking is switched off.',
          },
        },
      },
      {
        focus: 'air',
        source: PAVE_AIR,
        text: {
          little: { zh: '壓掉空氣，馬路才耐用。', en: 'Squeezing out air makes a road last longer.' },
          middle: {
            zh: '新鋪的柏油裡有很多小空隙。壓緊以後，空隙變少，馬路就比較不會壞。',
            en: 'New asphalt has lots of tiny air gaps. Pressing it tight closes the gaps, so the road lasts longer.',
          },
          big: {
            zh: '柏油裡的空隙如果超過7%，每多1%，馬路就少用大約一年。空隙太多，水也容易滲進去，讓路面壞掉。空隙也不能太少，3%到8%之間最好。',
            en: "Above 7% air, each extra 1% takes about a year off the road's life. Too many gaps also let water seep in and damage the road. But too few is bad too: about 3% to 8% works best.",
          },
        },
      },
    ],
    deeper: {
      focus: 'drum',
      source: PAVE_ROLLERS,
      text: {
        zh: '柏油會黏在鋼滾筒上。所以壓路機會在滾筒上噴水，還有一根橫桿把黏住的柏油刮掉。不過水會讓柏油變涼，壓的時間就變少了。',
        en: 'Hot asphalt sticks to steel. So rollers spray water on their drums, and a bar on each drum scrapes off any that sticks. But the water cools the asphalt, leaving less time to press it.',
      },
    },
    // The answer comes from PAVE_AIR.
    quiz: {
      question: { zh: '壓路機為什麼要把柏油壓緊？', en: 'Why does a road roller press the asphalt tight?' },
      answers: [
        { zh: '讓馬路更耐用', en: 'So the road lasts longer' },
        { zh: '讓馬路變軟', en: 'To make the road soft' },
      ],
      correct: 0,
    },
  },
]
