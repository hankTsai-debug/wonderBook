import type { Topic } from './types.ts'

const HEART = 'https://www.nemours.org/kidshealth/parents/articles/circulatory-system.html'
const BONES = 'https://www.nemours.org/kidshealth/parents/articles/bones-muscles-joints.html'
const SKELETON = 'https://training.seer.cancer.gov/anatomy/skeletal/divisions/'
const TEETH = 'https://www.nemours.org/kidshealth/parents/articles/mouth-teeth.html'
const BRAIN = 'https://www.nemours.org/kidshealth/parents/articles/nervous-system.html'
const LUNGS = 'https://www.nemours.org/kidshealth/parents/articles/respiratory-system.html'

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
          little: { zh: '牙齒外層的琺瑯質，是身體最硬的部分。', en: 'Tooth enamel is the hardest part of your body.' },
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
]
