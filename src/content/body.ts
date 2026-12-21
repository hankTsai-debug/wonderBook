import type { Topic } from './types.ts'

const HEART = 'https://www.nemours.org/kidshealth/parents/articles/circulatory-system.html'
const BONES = 'https://www.nemours.org/kidshealth/parents/articles/bones-muscles-joints.html'
const SKELETON = 'https://training.seer.cancer.gov/anatomy/skeletal/divisions/'
const TEETH = 'https://www.nemours.org/kidshealth/parents/articles/mouth-teeth.html'
const BRAIN = 'https://www.nemours.org/kidshealth/parents/articles/nervous-system.html'
const LUNGS = 'https://www.nemours.org/kidshealth/parents/articles/respiratory-system.html'
const SLEEP_NHLBI_HOURS = 'https://www.nhlbi.nih.gov/health/sleep/how-much-sleep'
const SLEEP_NHLBI_WHY = 'https://www.nhlbi.nih.gov/health/sleep/why-sleep-important'
const SLEEP_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/sleep.html'
const BLINKING_AAO_TEARS = 'https://www.aao.org/eye-health/tips-prevention/facts-about-tears'
const BLINKING_AAO_SCREENS = 'https://www.aao.org/eye-health/tips-prevention/computer-usage'
const BLINKING_NEMOURS = 'https://www.nemours.org/kidshealth/parents/articles/eyes.html'
const DIGESTION = 'https://www.nemours.org/kidshealth/parents/articles/digestive-system.html'
const MUSCLES = BONES
const EARS = 'https://www.nemours.org/kidshealth/parents/articles/ears.html'
const HEARING_NIDCD = 'https://www.nidcd.nih.gov/health/how-do-we-hear'
const BLOOD = 'https://www.nemours.org/kidshealth/parents/articles/blood.html'
const SKIN = 'https://www.nemours.org/kidshealth/parents/articles/skin.html'
const HAIR_SKIN_NAILS = 'https://www.nemours.org/kidshealth/parents/articles/skin-hair-nails.html'
const SUN_SAFETY = 'https://www.nemours.org/kidshealth/parents/articles/sun-safety.html'
const EXERCISE = 'https://www.nemours.org/kidshealth/parents/articles/exercise.html'
const HEALTHY_EATING = 'https://www.nemours.org/kidshealth/parents/articles/habits.html'
// InformedHealth.org (Germany's IQWiG) "Structure of the nails": the matrix under the cuticle keeps making keratin
// that pushes the nail forward; the pale half-moon is the lunula; fingernails grow about 3 mm a month, toenails slower.
const NAIL_GROWTH = 'https://www.informedhealth.org/structure-of-the-nails.html'
// KidsHealth "Hand Washing": scrub "under the nails where germs like to hang out", lather for about 20 seconds.
const HAND_WASHING = 'https://www.nemours.org/kidshealth/parents/articles/hand-washing.html'

export const TOPICS: Topic[] = [
  {
    id: 'heart',
    category: 'body',
    title: { zh: '心臟', en: 'The heart' },
    scene: 'heart',
    facts: [
      {
        focus: 'beat',
        source: HEART,
        text: {
          little: { zh: '心臟像幫浦，把血送到全身。', en: 'Your heart pumps blood all around your body.' },
          middle: {
            zh: '心臟每跳一下，就把血送到全身。血裡帶著氧氣，送給每個細胞。',
            en: 'With every beat, your heart sends blood all through your body. The blood carries oxygen to every cell.',
          },
          big: {
            zh: '心臟像一個幫浦，通常每分鐘跳大約 60 到 100 下。每跳一下，就把帶著氧氣的血送到全身的細胞。',
            en: 'The heart is a pump that usually beats about 60 to 100 times a minute. Each beat sends blood with oxygen to cells all over the body.',
          },
        },
      },
      {
        focus: 'chambers',
        source: HEART,
        text: {
          little: { zh: '心臟裡有四個腔室。', en: 'Your heart has four parts called chambers.' },
          middle: { zh: '心臟有四個腔室，上面兩個，下面兩個。', en: 'The heart has four chambers: two on top and two on the bottom.' },
          big: {
            zh: '心臟有四個腔室，上面兩個叫心房，下面兩個叫心室。心室會收縮，把血推出心臟。',
            en: 'The heart has four chambers. The two on top are the atria, and the two on the bottom are the ventricles. The ventricles pump blood out of the heart.',
          },
        },
      },
      {
        focus: 'exercise',
        source: HEART,
        text: {
          little: { zh: '跑跑跳跳時，心臟跳得更快。', en: 'When you run, your heart beats faster.' },
          middle: {
            zh: '運動的時候，心臟會跳得更快，讓肌肉得到更多氧氣。',
            en: 'When you exercise, your heart pumps faster. Then your muscles get more oxygen.',
          },
          big: {
            zh: '睡覺時，身體需要的氧氣比較少，心臟只送剛好夠的血。運動時，心臟跳得更快，肌肉就有更多氧氣可以用力。',
            en: 'When you sleep, your body needs less oxygen, so the heart pumps just enough blood. When you exercise, it pumps faster so your muscles get more oxygen.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '運動的時候，心臟會怎樣？', en: 'What does your heart do when you exercise?' },
      answers: [
        { zh: '跳得更快', en: 'It beats faster' },
        { zh: '跳得更慢', en: 'It beats slower' },
      ],
      correct: 0,
    },
  },
  {
    id: 'bones',
    category: 'body',
    title: { zh: '骨頭', en: 'Bones' },
    scene: 'skeleton',
    facts: [
      {
        focus: 'count',
        source: SKELETON,
        text: {
          little: { zh: '大人通常有 206 塊骨頭。', en: 'Grown-ups usually have 206 bones.' },
          middle: { zh: '大人的骨架通常有 206 塊有名字的骨頭。', en: 'An adult skeleton usually has 206 bones, and each one has a name.' },
          big: {
            zh: '大人的骨架通常有 206 塊有名字的骨頭。頭、脊椎、肋骨和胸骨共 80 塊；手腳和連接它們的骨頭共 126 塊。',
            en: 'An adult skeleton usually has 206 named bones. The head, backbone, ribs and breastbone have 80. The arms, legs and the bones that join them to the body have 126.',
          },
        },
      },
      {
        focus: 'protect',
        source: BONES,
        text: {
          little: { zh: '肋骨保護心臟和肺。', en: 'Your ribs keep your heart and lungs safe.' },
          middle: {
            zh: '骨頭會保護身體裡的器官。頭骨保護大腦，肋骨保護心臟和肺。',
            en: 'Bones protect the organs inside you. The skull protects the brain, and the ribs protect the heart and lungs.',
          },
          big: {
            zh: '骨頭撐起身體的形狀，也保護器官。頭骨保護大腦；肋骨像籠子，圍住心臟和肺；脊椎保護脊髓。',
            en: 'Bones give your body its shape and protect your organs. The skull guards the brain, the ribs form a cage around the heart and lungs, and the backbone protects the spinal cord.',
          },
        },
      },
      {
        focus: 'marrow',
        source: BONES,
        text: {
          little: { zh: '骨頭裡面會製造血球。', en: 'Your bones make blood cells inside.' },
          middle: {
            zh: '很多骨頭裡有軟軟的骨髓。身體大部分的血球，都是骨髓做出來的。',
            en: "Many bones have soft marrow inside. Bone marrow makes most of the body's blood cells.",
          },
          big: {
            zh: '很多骨頭裡有柔軟的骨髓。骨髓會做出身體大部分的紅血球、白血球和血小板。紅血球送氧氣，白血球幫身體對抗感染。',
            en: "Many bones have soft marrow inside. Marrow makes most of the body's red blood cells, white blood cells and platelets. Red cells carry oxygen, and white cells help fight infection.",
          },
        },
      },
    ],
    quiz: {
      question: { zh: '大人通常有幾塊骨頭？', en: 'How many bones does a grown-up usually have?' },
      answers: [
        { zh: '26 塊', en: '26' },
        { zh: '206 塊', en: '206' },
      ],
      correct: 1,
    },
  },
  {
    id: 'teeth',
    category: 'body',
    title: { zh: '牙齒', en: 'Teeth' },
    scene: 'teeth',
    facts: [
      {
        focus: 'baby-teeth',
        source: TEETH,
        text: {
          little: { zh: '小朋友先長 20 顆乳牙。', en: 'Kids first grow 20 baby teeth.' },
          middle: { zh: '我們先長 20 顆乳牙。乳牙換掉以後，會長出 32 顆恆牙。', en: 'First we get 20 baby teeth. Later, 32 adult teeth take their place.' },
          big: {
            zh: '人的第一組牙齒是 20 顆乳牙。之後，它們會換成 32 顆恆牙。最後面的第三大臼齒，就是智齒。',
            en: 'Our first set of teeth is 20 baby teeth. Later, 32 permanent teeth replace them. The third molars at the very back are called wisdom teeth.',
          },
        },
      },
      {
        focus: 'enamel',
        source: TEETH,
        text: {
          little: { zh: '牙齒最外面那層，是身體最硬的地方。', en: "A tooth's outside is the hardest part of you." },
          middle: {
            zh: '牙齒外層叫琺瑯質，是身體最硬的組織。它讓牙齒能用力咬東西。',
            en: 'The outer layer of a tooth is enamel, the hardest tissue in the body. It helps teeth handle strong chewing.',
          },
          big: {
            zh: '琺瑯質是身體最硬的組織，包在牙齒最外層。它讓牙齒承受咀嚼的力量，也擋住細菌和冷熱的變化。',
            en: 'Enamel, the hardest tissue in the body, covers the outside of each tooth. It lets teeth stand the pressure of chewing and protects them from germs and from hot and cold foods.',
          },
        },
      },
      {
        focus: 'brushing',
        source: TEETH,
        text: {
          little: { zh: '每天刷牙兩次喔！', en: 'Brush your teeth twice a day!' },
          middle: { zh: '每天刷牙兩次，每次刷兩分鐘。', en: 'Brush your teeth twice a day, for two minutes each time.' },
          big: {
            zh: '每天刷牙兩次，每次大約兩分鐘。每天也要用牙線清一次牙縫。',
            en: 'Brush your teeth twice a day for two minutes each time. Floss between your teeth once a day, too.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '小朋友一開始會長幾顆乳牙？', en: 'How many baby teeth do kids grow first?' },
      answers: [
        { zh: '20 顆', en: '20' },
        { zh: '32 顆', en: '32' },
      ],
      correct: 0,
    },
  },
  {
    id: 'brain',
    category: 'body',
    title: { zh: '大腦', en: 'The brain' },
    scene: 'brain',
    facts: [
      {
        focus: 'messages',
        source: BRAIN,
        text: {
          little: { zh: '大腦是身體的老大。', en: 'Your brain is the boss of your body.' },
          middle: {
            zh: '大腦像電腦，控制整個身體。神經把訊息在大腦和身體之間傳來傳去。',
            en: 'Your brain is like a computer that runs your whole body. Nerves carry messages between the brain and the body.',
          },
          big: {
            zh: '大腦像中央電腦，控制身體的各種工作。訊息經過脊髓和神經，在大腦和身體各處來回傳送。大腦裡有數十億個神經元。',
            en: 'The brain is like a central computer that controls the body. Messages travel between the brain and the body through the spinal cord and nerves. The brain has billions of nerve cells called neurons.',
          },
        },
      },
      {
        focus: 'cerebellum',
        source: BRAIN,
        text: {
          little: { zh: '小腦幫你保持平衡。', en: 'Your cerebellum helps you keep your balance.' },
          middle: { zh: '小腦在腦的後下方，它管平衡和動作。', en: 'The cerebellum sits low at the back of the brain. It helps with balance and movement.' },
          big: {
            zh: '小腦在腦的後下方，看起來像小一號的大腦。它負責平衡、動作和協調。',
            en: 'The cerebellum sits low at the back of the brain and looks like a small copy of the cerebrum. It is in charge of balance, movement and coordination.',
          },
        },
      },
      {
        focus: 'skull',
        source: BRAIN,
        text: {
          little: { zh: '硬硬的頭骨保護著大腦。', en: 'Your hard skull keeps your brain safe.' },
          middle: { zh: '頭骨保護大腦。大腦四周有一種液體，像軟軟的墊子。', en: 'Your skull protects your brain. A special fluid around it works like a soft cushion.' },
          big: {
            zh: '大腦有頭骨保護，脊髓有一節一節的脊椎骨保護。它們還有幾層膜和腦脊髓液當軟墊，液體也幫神經保持健康。',
            en: 'The skull protects the brain, and ring-shaped bones called vertebrae protect the spinal cord. Layers of membranes and a special fluid cushion them, and the fluid helps keep nerve tissue healthy.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '哪個部分幫你保持平衡？', en: 'Which part helps you keep your balance?' },
      answers: [
        { zh: '小腦', en: 'The cerebellum' },
        { zh: '肺', en: 'The lungs' },
      ],
      correct: 0,
    },
  },
  {
    id: 'lungs',
    category: 'body',
    title: { zh: '肺和呼吸', en: 'Lungs and breathing' },
    scene: 'lungs',
    facts: [
      {
        focus: 'oxygen',
        source: LUNGS,
        text: {
          little: { zh: '我們吸進氧氣，吐出二氧化碳。', en: 'We breathe in oxygen and breathe out carbon dioxide.' },
          middle: {
            zh: '我們吸氣時吸進氧氣，呼氣時送出二氧化碳。身體的細胞需要氧氣。',
            en: 'When we breathe, we take in oxygen and let out carbon dioxide. The cells in our body need oxygen.',
          },
          big: {
            zh: '吸氣時，空氣從鼻子或嘴巴，經過氣管進到肺。氧氣進到血液，再送到全身的細胞。細胞工作時產生的二氧化碳，會在呼氣時排出去。',
            en: 'When you breathe in, air goes through your nose or mouth and down the windpipe into your lungs. Oxygen moves into your blood and travels to your cells. The carbon dioxide your cells make leaves when you breathe out.',
          },
        },
      },
      {
        focus: 'diaphragm',
        source: LUNGS,
        text: {
          little: { zh: '肺下面有一塊幫忙呼吸的肌肉。', en: 'A muscle under your lungs helps you breathe.' },
          middle: {
            zh: '肺下面的肌肉叫橫膈膜。吸氣時，它往下移，空氣就跑進肺裡。',
            en: 'The muscle under your lungs is the diaphragm. When you breathe in, it moves down and air comes into your lungs.',
          },
          big: {
            zh: '吸氣時，橫膈膜往下移，肋骨往上、往外拉，胸腔變大，空氣就被吸進肺。呼氣時，橫膈膜往上移，胸腔變小，空氣被推出去。',
            en: 'When you breathe in, the diaphragm moves down and the ribs move up and out. The chest gets bigger and pulls air in. When you breathe out, the diaphragm moves up and air is pushed out.',
          },
        },
      },
      {
        focus: 'alveoli',
        source: LUNGS,
        text: {
          little: { zh: '肺裡有很多很多小氣囊。', en: 'Your lungs have lots of tiny air sacs.' },
          middle: {
            zh: '肺裡的小管子越分越細，像樹枝一樣。最末端是很小的氣囊，叫肺泡。',
            en: 'The tubes in your lungs branch like a tree. At the very ends are tiny air sacs called alveoli.',
          },
          big: {
            zh: '每個人的肺裡有好幾億個肺泡。肺泡周圍有很細的血管，氧氣在這裡進入血液，二氧化碳在這裡離開血液。',
            en: 'Each person has hundreds of millions of alveoli. Tiny blood vessels wrap around them. There, oxygen goes into the blood and carbon dioxide comes out.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '身體的細胞需要哪一種氣體？', en: 'Which gas do the cells in your body need?' },
      answers: [
        { zh: '氧氣', en: 'Oxygen' },
        { zh: '二氧化碳', en: 'Carbon dioxide' },
      ],
      correct: 0,
    },
  },
  {
    id: 'sleep',
    category: 'body',
    title: { zh: '我們為什麼要睡覺？', en: 'Why do we need sleep?' },
    scene: 'sleep',
    facts: [
      {
        focus: 'hours',
        source: SLEEP_NHLBI_HOURS,
        text: {
          little: { zh: '小朋友要睡得比大人更久。', en: 'Kids need more sleep than grown-ups do.' },
          middle: {
            zh: '6 到 12 歲的小朋友，每天要睡 9 到 12 小時。',
            en: 'Children aged 6 to 12 should sleep 9 to 12 hours a day.',
          },
          big: {
            zh: '3 到 5 歲的小朋友，每天要睡 10 到 13 小時。6 到 12 歲要睡 9 到 12 小時，大人要睡 7 到 9 小時。小小孩的時間包括午睡。',
            en: 'Children aged 3 to 5 should sleep 10 to 13 hours a day, including naps. Children aged 6 to 12 need 9 to 12 hours. Adults need 7 to 9 hours.',
          },
        },
      },
      {
        focus: 'memory',
        source: SLEEP_NHLBI_WHY,
        text: {
          little: { zh: '睡覺幫你記住學過的東西。', en: 'Sleep helps you remember what you learned.' },
          middle: {
            zh: '睡覺時，身體還在幫大腦工作。睡眠幫你把學過的東西記牢。',
            en: 'While you sleep, your body keeps working for your brain. Sleep helps you hold on to what you learned.',
          },
          big: {
            zh: '睡覺的時候，身體還在努力工作，幫大腦保持健康。睡眠也幫助你學習，形成長久的記憶。',
            en: 'During sleep, your body works to keep your brain healthy. Sleep also helps you learn and form long-term memories.',
          },
        },
      },
      {
        focus: 'grow',
        source: SLEEP_NEMOURS,
        text: {
          little: { zh: '睡得很熟時，身體會幫你長大。', en: 'Deep sleep helps your body grow.' },
          middle: {
            zh: '睡得很熟的時候，叫做深層睡眠。這時身體會放出幫你長大的荷爾蒙。',
            en: 'The part of sleep when you sleep most soundly is deep sleep. Then your body releases hormones that help you grow.',
          },
          big: {
            zh: '一個晚上的睡眠會經過好幾個階段。深層睡眠最能讓人恢復精神，也最難被叫醒。這時身體會放出生長和發育需要的荷爾蒙。',
            en: 'Each night, sleep goes through several stages. Deep sleep is the most refreshing stage, and it is the hardest to wake up from. During it, your body releases hormones needed for growth.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '睡眠怎麼幫助大腦？', en: 'How does sleep help your brain?' },
      answers: [
        { zh: '幫你記住學過的東西', en: 'It helps you remember what you learned' },
        { zh: '讓你忘掉所有東西', en: 'It makes you forget everything' },
      ],
      correct: 0,
    },
  },
  {
    id: 'blinking',
    category: 'body',
    title: { zh: '我們為什麼會眨眼？', en: 'Why do we blink?' },
    scene: 'blinking',
    facts: [
      {
        focus: 'tears',
        source: BLINKING_AAO_TEARS,
        text: {
          little: { zh: '眨眼會把眼淚抹在眼睛上。', en: 'Each blink spreads tears over your eye.' },
          middle: {
            zh: '每次眨眼，眼淚就鋪滿眼睛表面。眼淚讓眼睛保持濕潤，也擋住灰塵。',
            en: 'Each time you blink, tears spread across your eye. Tears keep your eye wet and keep dirt away.',
          },
          big: {
            zh: '眼睛上方的淚腺一直在做眼淚。每次眨眼，眼淚就鋪滿眼睛表面，保持濕潤、擋住灰塵。然後，眼淚從眼皮角落的小洞流走，最後流進鼻子。',
            en: 'Glands above each eye make tears all the time. Each blink spreads them across the eye to keep it wet and keep dirt away. Then the tears drain through tiny holes in the corners of your eyelids into your nose.',
          },
        },
      },
      {
        focus: 'count',
        source: BLINKING_AAO_SCREENS,
        text: {
          little: { zh: '我們每分鐘大約眨眼 15 次。', en: 'We blink about 15 times every minute.' },
          middle: {
            zh: '人通常每分鐘眨眼大約 15 次。每眨一次，眼睛就得到需要的水分。',
            en: 'People usually blink about 15 times a minute. Blinking gives the eye the moisture it needs.',
          },
          big: {
            zh: '人通常每分鐘眨眼大約 15 次，讓眼睛表面得到水分。看電腦或平板時，我們每分鐘只眨大約 5 到 7 次。所以看螢幕時，記得常常眨眼。',
            en: "People usually blink about 15 times a minute to keep the eye's surface moist. When we look at a computer or tablet, we blink only about 5 to 7 times a minute. So remember to blink often when you use a screen.",
          },
        },
      },
      {
        focus: 'auto',
        source: BLINKING_NEMOURS,
        text: {
          little: { zh: '不用想，眼睛就會自己眨。', en: 'Your eyes blink without you even thinking.' },
          middle: {
            zh: '眨眼不用想就會發生。不過，你也可以故意眨眼。',
            en: 'Blinking happens without you thinking about it. But you can also blink whenever you want.',
          },
          big: {
            zh: '眨眼可以自己發生，也可以故意做。眼皮也有反射動作，會自動保護眼睛。走到很亮的地方，眼皮會緊緊閉起來，等眼睛適應光線。',
            en: 'Blinking can happen by itself, or you can do it on purpose. Your eyelids also have reflexes that protect your eyes automatically. In bright light, they squeeze shut until your eyes adjust.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '人通常每分鐘眨眼大約幾次？', en: 'About how many times a minute do people usually blink?' },
      answers: [
        { zh: '大約 15 次', en: 'About 15' },
        { zh: '大約 1 次', en: 'About 1' },
      ],
      correct: 0,
    },
  },
  {
    id: 'stomach',
    category: 'body',
    title: { zh: '胃和消化', en: 'Your stomach and digestion' },
    scene: 'stomach',
    facts: [
      {
        focus: 'chew',
        source: DIGESTION,
        text: {
          little: { zh: '吃東西時，消化從嘴巴開始。', en: 'Digestion starts in your mouth.' },
          middle: {
            zh: '牙齒把食物切碎咬小。口水讓食物變濕，比較好吞。',
            en: 'Your teeth chop food into small bits. Spit makes the food wet, so it is easy to swallow.',
          },
          big: {
            zh: '聞到或想到好吃的東西，嘴巴就開始做口水。牙齒把食物切碎，口水讓它變濕好吞。口水裡的酵素，還會先分解一些澱粉。',
            en: 'Just smelling or thinking about tasty food makes your mouth make spit. Your teeth chop the food, and spit wets it for swallowing. Spit also starts to break down some starches.',
          },
        },
      },
      {
        focus: 'churn',
        source: DIGESTION,
        text: {
          little: { zh: '胃會擠一擠，把食物攪碎。', en: 'Your stomach squeezes and mixes your food.' },
          middle: {
            zh: '胃的肌肉一直攪動，把食物和胃液混在一起。食物會變成小小的碎塊。',
            en: 'Stomach muscles churn the food and mix it with digestive juices. This breaks it into much smaller pieces.',
          },
          big: {
            zh: '食物通過食道，進到胃裡。胃的肌肉攪動食物，和含有酸的胃液混在一起。食物離開胃時，已經變成濃濃的糊狀。',
            en: 'Food slides down a tube called the esophagus into the stomach. Stomach muscles churn it with acidic digestive juices. By the time it leaves, the food is a thick liquid.',
          },
        },
      },
      {
        focus: 'gut',
        source: DIGESTION,
        text: {
          little: { zh: '長長的腸子，把養分送進血裡。', en: 'Your long gut sends food goodness into your blood.' },
          middle: {
            zh: '糊狀的食物進到小腸。小腸把養分吸收到血液裡，送去全身。',
            en: 'The mushy food moves into the small intestine. There, the body takes the nutrients into the blood.',
          },
          big: {
            zh: '小腸叫「小」，是因為它很細，不是因為它短。其實小腸比大腸長很多。大人整條消化道，大約有 9 公尺長。',
            en: 'The small intestine is called small because it is thin, not short. It is actually much longer than the large intestine. In an adult, the whole digestive tract is about 9 metres long.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '消化是從哪裡開始的？', en: 'Where does digestion start?' },
      answers: [
        { zh: '嘴巴', en: 'In your mouth' },
        { zh: '腳', en: 'In your feet' },
      ],
      correct: 0,
    },
  },
  {
    id: 'muscles',
    category: 'body',
    title: { zh: '肌肉', en: 'Muscles' },
    scene: 'muscles',
    facts: [
      {
        focus: 'pull',
        source: MUSCLES,
        text: {
          little: { zh: '肌肉只會拉，不會推。', en: 'Muscles can pull, but they cannot push.' },
          middle: {
            zh: '肌肉縮短變緊，就能拉動骨頭。可是肌肉不能把骨頭推回去。',
            en: 'A muscle gets shorter and tighter to pull a bone. But it cannot push the bone back.',
          },
          big: {
            zh: '肌肉會收縮，拉動骨頭，然後放鬆。它不能把骨頭推回原位，所以肌肉兩個兩個一起合作。彎手臂時前面的二頭肌收縮，伸直時後面的三頭肌收縮。',
            en: 'Muscles contract to pull bones, then relax. They cannot push bones back, so muscles work in pairs. The biceps bends your elbow, and the triceps straightens it.',
          },
        },
      },
      {
        focus: 'tendon',
        source: MUSCLES,
        text: {
          little: { zh: '肌肉讓你跑、跳，還有笑。', en: 'Muscles help you run, jump, and smile.' },
          middle: {
            zh: '手、腳和臉上的肌肉，用肌腱連在骨頭上。你想動，它們就動。',
            en: 'Muscles in your arms, legs, and face are tied to bones by tendons. They move when you want.',
          },
          big: {
            zh: '骨骼肌用像繩子一樣的肌腱，連在骨頭上。你可以控制它們，所以叫隨意肌。它們能很快、很用力地收縮，但是比較容易累。',
            en: 'Skeletal muscles are tied to bones by cord-like tendons. You control them, so they are called voluntary muscles. They can tighten fast and hard, but they tire easily.',
          },
        },
      },
      {
        focus: 'kinds',
        source: MUSCLES,
        text: {
          little: { zh: '心臟也是肌肉，會自己跳。', en: 'Your heart is a muscle that works by itself.' },
          middle: {
            zh: '人有三種肌肉。胃和心臟的肌肉，不用你想就會自己工作。',
            en: 'People have three kinds of muscle. Muscles in your stomach and heart work without you thinking.',
          },
          big: {
            zh: '人有三種肌肉：骨骼肌、平滑肌和心肌。胃、腸和血管壁上的平滑肌，會自動工作。心肌組成心臟，有節奏地用力收縮，把血推出去。',
            en: 'People have three kinds of muscle: skeletal, smooth, and cardiac. Smooth muscle in the stomach, gut, and blood vessels works by itself. Cardiac muscle makes up the heart and squeezes blood out with each beat.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '肌肉怎麼讓骨頭動？', en: 'How do muscles move bones?' },
      answers: [
        { zh: '用拉的', en: 'They pull' },
        { zh: '用推的', en: 'They push' },
      ],
      correct: 0,
    },
  },
  {
    id: 'ears',
    category: 'body',
    title: { zh: '耳朵和聽', en: 'Ears and hearing' },
    scene: 'ears',
    facts: [
      {
        focus: 'drum',
        source: EARS,
        text: {
          little: { zh: '聲音進到耳朵，讓耳膜動。', en: 'Sound goes into your ear and moves your eardrum.' },
          middle: {
            zh: '外耳把聲音送進耳道。聲音打到耳膜，耳膜就會振動。',
            en: 'Your outer ear sends sound down the ear canal. The sound hits the eardrum and makes it move.',
          },
          big: {
            zh: '外耳的形狀，像漏斗一樣把聲音收進耳道。耳道盡頭有一片薄薄的耳膜，繃得緊緊的。聲音打到耳膜，耳膜就跟著振動。',
            en: 'Your outer ear is shaped to send sound into the ear canal. At the end is the eardrum, a thin piece of tissue stretched tight. Sounds hit the eardrum and make it move.',
          },
        },
      },
      {
        focus: 'bones',
        source: EARS,
        text: {
          little: { zh: '耳朵裡有三塊小小的骨頭。', en: 'Your ear has three tiny bones inside.' },
          middle: {
            zh: '耳膜振動，會讓三塊小骨頭跟著動。最小的那塊叫鐙骨。',
            en: 'The eardrum shakes three tiny bones. The smallest one is called the stirrup.',
          },
          big: {
            zh: '中耳有三塊小骨頭：錘骨、砧骨和鐙骨。耳膜振動，三塊骨頭就一個推一個地動。鐙骨是全身最小的骨頭。',
            en: 'The middle ear has three tiny bones: the hammer, the anvil, and the stirrup. When the eardrum moves, they shake one after another. The stirrup is the smallest bone in your body.',
          },
        },
      },
      {
        focus: 'cochlea',
        source: HEARING_NIDCD,
        text: {
          little: { zh: '像蝸牛的耳蝸，把聲音告訴大腦。', en: 'A snail-shaped part tells your brain about sounds.' },
          middle: {
            zh: '耳朵深處有一個像蝸牛殼的耳蝸。它把振動變成訊號，送到大腦。',
            en: 'Deep inside is a snail-shaped part called the cochlea. It turns shakes into signals for the brain.',
          },
          big: {
            zh: '耳蝸像蝸牛殼，裡面裝滿液體。振動讓液體起波浪，上面的毛細胞跟著上下動。毛細胞把動作變成電訊號，經過聽神經送到大腦。',
            en: 'The cochlea is shaped like a snail shell and filled with fluid. Vibrations make waves in the fluid, and tiny hair cells ride them. The hair cells turn this into signals that travel to the brain.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '全身最小的骨頭在哪裡？', en: 'Where is the smallest bone in your body?' },
      answers: [
        { zh: '耳朵裡', en: 'Inside your ear' },
        { zh: '腳趾裡', en: 'Inside your toe' },
      ],
      correct: 0,
    },
  },
  {
    id: 'blood',
    category: 'body',
    title: { zh: '血液', en: 'Blood' },
    scene: 'blood',
    facts: [
      {
        focus: 'red',
        source: BLOOD,
        text: {
          little: { zh: '紅血球把氧氣送到全身。', en: 'Red blood cells carry oxygen all around you.' },
          middle: {
            zh: '紅血球在肺裡接到氧氣。然後，它們把氧氣送給身體每個地方。',
            en: 'Red blood cells pick up oxygen in your lungs. Then they bring it to every part of your body.',
          },
          big: {
            zh: '紅血球像扁扁的小圓盤，裡面有一種會抓住氧氣的蛋白質。每個紅血球大約活四個月。骨頭裡的骨髓，每天都在做新的紅血球。',
            en: 'Red blood cells are flat disks with a protein that holds oxygen. Each one lives for about four months. Every day, the bone marrow inside your bones makes new ones.',
          },
        },
      },
      {
        focus: 'white',
        source: BLOOD,
        text: {
          little: { zh: '白血球會打敗細菌和病毒。', en: 'White blood cells fight germs.' },
          middle: {
            zh: '白血球是身體的守衛。它們會找到細菌和病毒，把它們打敗。',
            en: 'White blood cells guard your body. They find germs like bacteria and viruses and fight them.',
          },
          big: {
            zh: '白血球是免疫系統很重要的一部分。不同種的白血球，用不同的方法對付細菌和病毒。生病的時候，身體會做出更多白血球來幫忙。',
            en: 'White blood cells are a key part of your immune system. Different kinds fight germs like bacteria and viruses in different ways. When you are sick, your body makes more of them.',
          },
        },
      },
      {
        focus: 'platelets',
        source: BLOOD,
        text: {
          little: { zh: '血小板幫忙把小傷口補好。', en: 'Platelets help close up a small cut.' },
          middle: {
            zh: '血管破了一個小洞，血小板就會聚過來。它們一起把洞補起來。',
            en: 'When a blood vessel gets a small hole, platelets gather there. Together they seal up the leak.',
          },
          big: {
            zh: '血液裡有血球，也有淡黃色的血漿。血小板是很小的細胞，血管破了，它們就聚到那裡。它們和凝血蛋白一起合作，把破洞補起來。',
            en: 'Blood is made of cells and a yellowish liquid called plasma. Platelets are tiny cells that gather where a blood vessel breaks. They work with clotting proteins to seal the leak.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '哪一種血球會打敗細菌？', en: 'Which blood cells fight germs?' },
      answers: [
        { zh: '白血球', en: 'White blood cells' },
        { zh: '紅血球', en: 'Red blood cells' },
      ],
      correct: 0,
    },
  },
  {
    id: 'skin',
    category: 'body',
    title: { zh: '皮膚', en: 'Skin' },
    scene: 'skin',
    facts: [
      {
        focus: 'shield',
        source: SKIN,
        text: {
          little: { zh: '皮膚是身體最大的器官。', en: 'Skin is your body\'s biggest organ.' },
          middle: {
            zh: '皮膚包住整個身體。它像一面盾牌，把細菌擋在外面。',
            en: 'Skin covers your whole body. It works like a shield and keeps germs out.',
          },
          big: {
            zh: '皮膚是身體最大的器官，保護身體裡面的一切。它擋住細菌和有害的東西。它也把水留在身體裡，洗澡時也不會像海綿一樣吸水。',
            en: 'Skin is your body\'s biggest organ, and it protects everything inside. It keeps germs and harmful things out. It also keeps water in, so you don\'t soak up bath water like a sponge.',
          },
        },
      },
      {
        focus: 'layers',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '皮膚有三層。', en: 'Skin has three layers.' },
          middle: {
            zh: '最外面一層一直在做新的細胞，舊的會慢慢掉下來。這一層也有黑色素，讓皮膚有顏色。',
            en: 'The outer layer keeps making new cells as old ones flake off. It also holds melanin, which gives skin its colour.',
          },
          big: {
            zh: '最外層叫表皮，大約每 28 天全部換新，也有讓皮膚有顏色的黑色素。中間的真皮有血管、神經和毛囊。最下面一層存著脂肪，幫身體保暖。',
            en: 'The outer layer, the epidermis, is replaced about every 28 days and holds melanin, which gives skin its colour. The middle layer, the dermis, has blood vessels, nerves and hair roots. The bottom layer stores fat and keeps you warm.',
          },
        },
      },
      {
        focus: 'sweat',
        source: SKIN,
        text: {
          little: { zh: '流汗會讓身體涼下來。', en: 'Sweat helps your body cool down.' },
          middle: {
            zh: '皮膚裡有很多汗腺。身體太熱的時候，汗腺就會做出汗水。',
            en: 'Your skin has lots of sweat glands. When you get too hot, they make sweat.',
          },
          big: {
            zh: '汗腺在真皮裡，熱的時候做出汗，幫身體降溫。冷的時候，皮膚幫忙把熱留在身體裡。皮膚裡的神經，讓你感覺到冷、熱和痛。',
            en: 'Sweat glands in the dermis make sweat to cool you when you are hot. When you are cold, skin helps keep heat in. Nerves in your skin let you feel cold, heat and pain.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '皮膚會幫身體做什麼？', en: 'What does your skin do?' },
      answers: [
        { zh: '把細菌擋在外面', en: 'Keeps germs out' },
        { zh: '幫你消化食物', en: 'Digests your food' },
      ],
      correct: 0,
    },
  },
  {
    id: 'hair',
    category: 'body',
    title: { zh: '頭髮', en: 'Hair' },
    scene: 'hair',
    facts: [
      {
        focus: 'root',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '頭髮從皮膚裡的毛囊長出來。', en: 'Hair grows from tiny pits in your skin.' },
          middle: {
            zh: '每根頭髮都從毛囊長出來。毛囊底部的細胞一直做新的頭髮。',
            en: 'Each hair grows from a pit called a follicle. Cells at the bottom keep making new hair.',
          },
          big: {
            zh: '毛囊是皮膚裡像小袋子的洞。最底部有血管送養分，新的細胞在那裡一直長出來。毛囊的形狀，決定頭髮是捲的還是直的。',
            en: 'A follicle is a small pit in your skin. At its bottom, a blood vessel feeds the cells that make new hair. The shape of the follicle makes hair curly or straight.',
          },
        },
      },
      {
        focus: 'cut',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '剪頭髮不會痛。', en: 'A haircut doesn\'t hurt.' },
          middle: {
            zh: '頭髮沒有神經，也沒有血管。所以剪頭髮的時候不會痛。',
            en: 'Hair has no nerves and no blood. That\'s why cutting it doesn\'t hurt.',
          },
          big: {
            zh: '頭髮主要是一種很硬的蛋白質，叫角蛋白，指甲裡也有。細胞往上推的時候，會變成角蛋白，然後死掉。我們看到的頭髮，已經不是活的了。',
            en: 'Hair is made mostly of a hard protein called keratin, like your nails. As hair cells move up, they turn into keratin and die. The hair you can see is not alive.',
          },
        },
      },
      {
        focus: 'guard',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '眉毛和睫毛保護眼睛。', en: 'Eyebrows and eyelashes protect your eyes.' },
          middle: {
            zh: '睫毛和眉毛擋住灰塵和強光。鼻子裡的毛也會擋住灰塵。',
            en: 'Eyelashes and eyebrows block dust and bright light. Hairs in your nose catch dust too.',
          },
          big: {
            zh: '頭上的頭髮擋太陽，也幫頭保暖。身體上細細的毛也能保暖。頭髮在夏天長得比冬天快。',
            en: 'Hair on your head blocks the sun and keeps your head warm. Fine hair on your body keeps you warm too. Hair grows faster in summer than in winter.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '剪頭髮為什麼不會痛？', en: 'Why doesn\'t a haircut hurt?' },
      answers: [
        { zh: '頭髮沒有神經', en: 'Hair has no nerves' },
        { zh: '頭髮很軟', en: 'Hair is soft' },
      ],
      correct: 0,
    },
  },
  {
    id: 'nails',
    category: 'body',
    title: { zh: '指甲', en: 'Nails' },
    scene: 'nails',
    facts: [
      {
        focus: 'plate',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '指甲保護手指尖。', en: 'Nails protect the tips of your fingers.' },
          middle: {
            zh: '指甲是很硬的角蛋白做的，跟頭髮一樣。它保護敏感的手指尖。',
            en: 'Nails are made of a hard protein called keratin, like hair. They protect your soft fingertips.',
          },
          big: {
            zh: '指甲主要是角蛋白，一層一層緊緊疊在一起，所以很硬。它保護手指尖和腳趾尖。指甲也幫我們撿起小東西。',
            en: 'Nails are mostly keratin, packed tightly in layers, so they are tough. They protect the tips of your fingers and toes. Nails also help you pick up small things.',
          },
        },
      },
      {
        focus: 'grow',
        source: NAIL_GROWTH,
        text: {
          little: { zh: '指甲一直慢慢地長。', en: 'Your nails keep growing, slowly.' },
          middle: {
            zh: '指甲的根藏在皮膚下面，一直做出新的指甲。新的指甲把舊的往前推。',
            en: 'The nail root hides under your skin and keeps making new nail. The new nail pushes the old nail forward.',
          },
          big: {
            zh: '指甲根部有一塊白白的半月形，叫甲半月。根部一直做出新的角蛋白，把指甲往前推。手指甲一個月大約長 3 毫米，腳趾甲長得慢一點。',
            en: 'The pale half-moon at the base of a nail is called the lunula. The root keeps making new keratin that pushes the nail forward. Fingernails grow about 3 mm a month, and toenails a little slower.',
          },
        },
      },
      {
        focus: 'care',
        source: HAND_WASHING,
        text: {
          little: { zh: '洗手時，也要洗指甲下面。', en: 'Wash under your nails when you wash your hands.' },
          middle: {
            zh: '細菌喜歡躲在指甲下面。洗手時，用肥皂刷一刷指甲縫。',
            en: 'Germs like to hide under your nails. Scrub under them with soap when you wash.',
          },
          big: {
            zh: '細菌喜歡躲在手指縫和指甲下面。用肥皂搓大約 20 秒，連指甲下面也要洗到。把手洗乾淨，比較不容易生病。',
            en: 'Germs like to hide between your fingers and under your nails. Lather with soap for about 20 seconds, and clean under your nails too. Clean hands help keep you from getting sick.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '指甲是從哪裡長出來的？', en: 'Where does a nail grow from?' },
      answers: [
        { zh: '皮膚下面的指甲根', en: 'The root under the skin' },
        { zh: '指甲的尖端', en: 'The tip of the nail' },
      ],
      correct: 0,
    },
  },
  {
    id: 'skin-color',
    category: 'body',
    title: { zh: '膚色', en: 'Skin colour' },
    scene: 'skin-color',
    facts: [
      {
        focus: 'melanin',
        source: SKIN,
        text: {
          little: { zh: '黑色素讓皮膚有顏色。', en: 'Melanin gives skin its colour.' },
          middle: {
            zh: '皮膚裡有細胞會做黑色素。黑色素多，皮膚就深；黑色素少，皮膚就淺。',
            en: 'Some skin cells make melanin. More melanin makes darker skin, and less makes lighter skin.',
          },
          big: {
            zh: '表皮裡的黑色素細胞會做出黑色素。黑色素越多，皮膚顏色越深。頭髮的顏色，也是黑色素給的。',
            en: 'Cells called melanocytes in the outer skin make melanin. The more melanin they make, the darker the skin. Melanin gives hair its colour too.',
          },
        },
      },
      {
        focus: 'same',
        source: HAIR_SKIN_NAILS,
        text: {
          little: { zh: '每個人都有做黑色素的細胞。', en: 'Everyone has cells that make melanin.' },
          middle: {
            zh: '每個人的黑色素細胞差不多一樣多。不一樣的是，它們做了多少黑色素。',
            en: 'Everyone has about the same number of melanin cells. The difference is how much melanin they make.',
          },
          big: {
            zh: '每個人的黑色素細胞，數量差不多一樣。有些人的細胞做比較多黑色素，有些人做比較少。所以世界上有好多好多種膚色。',
            en: 'All people have about the same number of melanin cells. Some make more melanin, and some make less. That is why people have so many different skin colours.',
          },
        },
      },
      {
        focus: 'sun',
        source: SUN_SAFETY,
        text: {
          little: { zh: '每種膚色都要防曬。', en: 'Every skin colour needs sun protection.' },
          middle: {
            zh: '膚色越深，黑色素越多，能吸收一些紫外線。可是每種膚色都要防曬。',
            en: 'Darker skin has more melanin, which soaks up some UV rays. But every skin colour needs sun protection.',
          },
          big: {
            zh: '黑色素越多，能吸收的紫外線越多。可是曬黑代表皮膚已經受傷了。不管什麼膚色，出門都要擦防曬、戴帽子。',
            en: 'More melanin can soak up more UV rays. But a tan means the skin is already hurt. Every child, with any skin colour, needs sunscreen and a hat.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '皮膚的顏色是哪一種東西給的？', en: 'What gives skin its colour?' },
      answers: [
        { zh: '黑色素', en: 'Melanin' },
        { zh: '血液', en: 'Blood' },
      ],
      correct: 0,
    },
  },
  {
    id: 'stronger',
    category: 'body',
    title: { zh: '怎樣讓身體變強壯', en: 'How to grow strong' },
    scene: 'stronger',
    facts: [
      {
        focus: 'play',
        source: EXERCISE,
        text: {
          little: { zh: '每天跑跑跳跳，身體會變強壯。', en: 'Play hard every day to grow strong.' },
          middle: {
            zh: '小朋友每天最好動一個小時以上。跑步、跳躍、爬攀爬架都算。',
            en: 'Kids should move for at least an hour a day. Running, jumping and climbing all count.',
          },
          big: {
            zh: '攀爬、倒立和伏地挺身讓肌肉變強壯。跑、跳和單腳跳讓骨頭變強壯。變強壯不一定要舉重，玩耍就是很好的運動。',
            en: 'Climbing, handstands and push-ups make muscles stronger. Running, jumping and hopping build strong bones. Getting strong doesn\'t have to mean lifting weights, because play counts.',
          },
        },
      },
      {
        focus: 'food',
        source: HEALTHY_EATING,
        text: {
          little: { zh: '吃很多種食物，身體才會強壯。', en: 'Eat lots of different foods to grow strong.' },
          middle: {
            zh: '每一餐都吃一些水果或蔬菜。吃很多種不同的食物最好。',
            en: 'Eat some fruit or vegetables at every meal. A mix of many foods is best.',
          },
          big: {
            zh: '蛋、魚、豆子和堅果都有蛋白質。每一餐都吃水果或蔬菜，一天至少五份。少喝汽水和含糖飲料。',
            en: 'Eggs, fish, beans and nuts give you protein. Eat fruit or vegetables at every meal, at least five servings a day. Drink fewer sodas and sugary drinks.',
          },
        },
      },
      {
        focus: 'rest',
        source: SLEEP_NHLBI_WHY,
        text: {
          little: { zh: '睡飽覺，身體才會長大。', en: 'A good sleep helps your body grow.' },
          middle: {
            zh: '睡覺的時候，身體還在努力工作。它幫你長大，也讓你保持健康。',
            en: 'While you sleep, your body keeps working. It helps you grow and stay healthy.',
          },
          big: {
            zh: '小朋友睡覺時，身體會幫忙長大和發育。睡覺時，大腦和身體也在保持健康。運動、吃得好、睡得飽，三件事一起做，身體就會越來越強壯。',
            en: 'In children, sleep helps the body grow and develop. During sleep, your brain and body keep themselves healthy. Play, good food and good sleep together make you stronger.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '哪一種方法能讓骨頭變強壯？', en: 'Which helps build strong bones?' },
      answers: [
        { zh: '跑跑跳跳', en: 'Running and jumping' },
        { zh: '一直坐著看電視', en: 'Sitting and watching TV' },
      ],
      correct: 0,
    },
  },
]
