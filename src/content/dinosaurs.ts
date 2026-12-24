import type { Topic } from './types.ts'

// In English text, write "Tyrannosaurus", not "T. rex": the reading test splits sentences at ". ".

const TREX = 'https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html'
const TRICERATOPS = 'https://www.nhm.ac.uk/discover/dino-directory/triceratops.html'
const FOSSILS = 'https://www.nhm.ac.uk/discover/how-are-fossils-formed.html'
const BIRDS = 'https://www.nhm.ac.uk/discover/how-dinosaurs-evolved-into-birds.html'
const ASTEROID = 'https://www.nhm.ac.uk/discover/how-an-asteroid-caused-extinction-of-dinosaurs.html'
const PTEROSAURS_NHM = 'https://www.nhm.ac.uk/discover/the-truth-about-pterosaurs.html'

export const TOPICS: Topic[] = [
  {
    id: 't-rex',
    category: 'dinosaurs',
    title: { zh: '暴龍', en: 'Tyrannosaurus rex' },
    scene: 't-rex',
    facts: [
      {
        focus: 'size',
        source: TREX,
        text: {
          little: { zh: '暴龍大約有 12 公尺長！', en: 'Tyrannosaurus was about 12 metres long!' },
          middle: {
            zh: '暴龍大約有 12 公尺長。牠站著時，臀部有 3.5 到 4 公尺高。',
            en: 'Tyrannosaurus was about 12 metres long. Its hips were 3.5 to 4 metres off the ground.',
          },
          big: {
            zh: '暴龍通常大約 12 公尺長，臀部高 3.5 到 4 公尺。一般的暴龍大概重 5 到 7 公噸。已知最大的暴龍，將近 13 公尺長。',
            en: 'Tyrannosaurus was usually about 12 metres long and 3.5 to 4 metres tall at the hips. A typical one probably weighed 5 to 7 tonnes. The biggest known ones were almost 13 metres long.',
          },
        },
      },
      {
        focus: 'teeth',
        source: TREX,
        text: {
          little: { zh: '暴龍有 60 顆牙齒。', en: 'Tyrannosaurus had 60 teeth.' },
          middle: {
            zh: '暴龍有 60 顆尖尖的牙齒。最長的牙齒有 20 公分長。',
            en: 'Tyrannosaurus had 60 pointed teeth. The longest were up to 20 centimetres long.',
          },
          big: {
            zh: '暴龍有 60 顆牙齒，最長可到 20 公分。牠的咬力是已知陸地動物裡最強的。牠的咬力大約是獅子的 3 到 5 倍。',
            en: 'Tyrannosaurus had 60 teeth, some up to 20 centimetres long. It had the strongest bite of any known land animal. Its bite was three to five times stronger than a lion’s.',
          },
        },
      },
      {
        focus: 'arms',
        source: TREX,
        text: {
          little: { zh: '暴龍的手臂比身體小很多。', en: 'Tyrannosaurus had tiny arms for its big body.' },
          middle: {
            zh: '暴龍的手臂很短，但有強壯的肌肉。科學家還不確定牠怎麼用手臂。',
            en: 'Tyrannosaurus had short arms with strong muscles. Scientists are still not sure how it used them.',
          },
          big: {
            zh: '暴龍的手臂很短，卻連著強壯的肌肉。有些科學家認為，跌倒時手臂能幫牠站起來。也有科學家認為，手臂能幫忙吃東西。',
            en: 'Tyrannosaurus had short arms attached to strong muscles. Some scientists think the arms helped it get up after a fall. Others think they helped with eating.',
          },
        },
      },
    ],
    deeper: {
      focus: 'teeth',
      source: TREX,
      text: {
        zh: '暴龍的大腦有很大一部分，是用來處理氣味的。所以牠的嗅覺很好，能從很遠的地方找到食物。',
        en: 'A large part of the Tyrannosaurus brain worked on smells. So it had a great sense of smell and could find food from far away.',
      },
    },
    quiz: {
      question: { zh: '暴龍的手臂長得怎麼樣？', en: 'What were the arms of Tyrannosaurus like?' },
      answers: [
        { zh: '很短', en: 'Short' },
        { zh: '很長', en: 'Long' },
      ],
      correct: 0,
    },
  },
  {
    id: 'triceratops',
    category: 'dinosaurs',
    title: { zh: '三角龍', en: 'Triceratops' },
    scene: 'triceratops',
    facts: [
      {
        focus: 'horns',
        source: TRICERATOPS,
        text: {
          little: { zh: '三角龍的臉上有三根角。', en: 'Triceratops had three horns on its face.' },
          middle: {
            zh: '三角龍的名字意思是「有三根角的臉」。牠可能用角來保護自己。',
            en: 'Triceratops means “three-horned face”. It may have used its horns to protect itself.',
          },
          big: {
            zh: '三角龍的角，裡面是骨頭，外面包著角蛋白。角蛋白就是做成我們頭髮和指甲的材料。所以活著時，牠的角比化石更長、更尖。',
            en: 'Each horn had bone inside, covered with keratin. Keratin is what our hair and fingernails are made of. So the living horns were longer and sharper than the fossils.',
          },
        },
      },
      {
        focus: 'frill',
        source: TRICERATOPS,
        text: {
          little: { zh: '三角龍的頭後面有大頸盾。', en: 'Triceratops had a big frill behind its head.' },
          middle: {
            zh: '三角龍的頭後面有一大片頸盾。頸盾寬將近 1 公尺。',
            en: 'Triceratops had a large frill behind its head. It could be nearly 1 metre across.',
          },
          big: {
            zh: '三角龍的頸盾寬將近 1 公尺，也許能保護脖子。科學家也猜，頸盾能幫牠吸引伴侶。頸盾也可能幫同伴認出彼此。',
            en: 'The frill could be nearly 1 metre across and may have helped protect the neck. Scientists also think it may have helped attract mates. It may have helped Triceratops recognise each other too.',
          },
        },
      },
      {
        focus: 'beak',
        source: TRICERATOPS,
        text: {
          little: { zh: '三角龍吃植物。', en: 'Triceratops ate plants.' },
          middle: {
            zh: '三角龍是吃植物的恐龍。牠用尖尖的嘴喙咬下植物。',
            en: 'Triceratops was a plant eater. It snipped off plants with its sharp beak.',
          },
          big: {
            zh: '三角龍用尖嘴喙剪下植物，再用嘴巴後面的牙齒磨碎。牠大概多半吃長得低的植物。牠也能抬起頭，吃到高一點的植物。',
            en: 'Triceratops snipped plants with its sharp beak and ground them up with teeth at the back of its jaws. It probably ate mostly low-growing plants. It could also raise its head to reach a little higher.',
          },
        },
      },
    ],
    deeper: {
      focus: 'horns',
      source: TRICERATOPS,
      text: {
        zh: '科學家找到一塊三角龍化石，牠的角曾被咬斷，咬痕和暴龍的牙齒吻合。斷掉的地方，後來又長好了。可見有些三角龍被暴龍攻擊後，還活了下來。',
        en: 'Scientists found a Triceratops fossil with a horn bitten off, and the bite marks match Tyrannosaurus. The horn had healed afterwards. So at least some Triceratops survived these attacks.',
      },
    },
    quiz: {
      question: { zh: '三角龍吃什麼？', en: 'What did Triceratops eat?' },
      answers: [
        { zh: '植物', en: 'Plants' },
        { zh: '肉', en: 'Meat' },
      ],
      correct: 0,
    },
  },
  {
    id: 'fossils',
    category: 'dinosaurs',
    title: { zh: '化石', en: 'Fossils' },
    scene: 'fossils',
    facts: [
      {
        focus: 'bones',
        source: FOSSILS,
        text: {
          little: { zh: '化石告訴我們恐龍存在過。', en: 'Fossils tell us that dinosaurs really lived.' },
          middle: {
            zh: '化石是很久以前的生物留下的證據。恐龍的骨頭和牙齒能變成化石。',
            en: 'A fossil is evidence of a plant or animal from long ago. Dinosaur bones and teeth can become fossils.',
          },
          big: {
            zh: '化石是史前植物或動物留下的證據。骨頭、牙齒和爪子變成的化石，叫做實體化石。大多數生物死後會完全腐爛，所以化石很少見。',
            en: 'A fossil is evidence of a plant or animal from prehistoric times. Fossil bones, teeth and claws are called body fossils. Most living things rot away completely, so fossils are rare.',
          },
        },
      },
      {
        focus: 'layers',
        source: FOSSILS,
        text: {
          little: { zh: '埋在土裡的骨頭慢慢變成石頭。', en: 'Buried bones slowly turn into stone.' },
          middle: {
            zh: '恐龍死後，骨頭被泥沙蓋住。水把礦物留在骨頭裡，讓骨頭變成石頭。',
            en: 'After a dinosaur died, mud or sand buried its bones. Water left minerals in the bones and turned them to stone.',
          },
          big: {
            zh: '骨頭被泥、沙蓋住，上面又堆了很多層，慢慢壓成岩石。水滲進骨頭，留下礦物，讓骨頭變成石頭。這要花幾千年，甚至幾百萬年。',
            en: 'Mud or sand buried the bones, and more layers piled on top and slowly became rock. Water seeped into the bones and left minerals, turning them to stone. This can take thousands or even millions of years.',
          },
        },
      },
      {
        focus: 'footprints',
        source: FOSSILS,
        text: {
          little: { zh: '恐龍的腳印也能變成化石！', en: 'Dinosaur footprints can become fossils too!' },
          middle: {
            zh: '腳印、皮膚印痕和便便也能變成化石。這些叫做「痕跡化石」。',
            en: 'Footprints, skin prints and even poo can become fossils. These are called trace fossils.',
          },
          big: {
            zh: '恐龍留下的痕跡變成的化石，叫做痕跡化石。例如腳印、皮膚或羽毛的印痕，還有便便化石。腳印像一個模子，被泥沙填滿後，就成了化石。',
            en: 'Fossil signs that a dinosaur left behind are called trace fossils. They include footprints, prints of skin or feathers, and fossil poo. A footprint is like a mould that fills with sediment and becomes a fossil.',
          },
        },
      },
    ],
    deeper: {
      focus: 'bones',
      source: FOSSILS,
      text: {
        zh: '我們找到的化石，大約 99% 來自海裡的動物，像貝類和鯊魚。因為在海裡，沙和泥能很快把牠們埋起來。大多數恐龍化石，也來自住在湖邊或河邊的恐龍。',
        en: 'Around 99% of the fossils we find come from sea animals, like shellfish and sharks. In the sea, sand and mud could bury their remains quickly. Most dinosaur fossils also come from animals that lived near a lake or river.',
      },
    },
    quiz: {
      question: { zh: '骨頭怎麼變成石頭？', en: 'How do bones turn to stone?' },
      answers: [
        { zh: '水留下礦物', en: 'Water leaves minerals' },
        { zh: '太陽曬乾', en: 'The Sun dries them' },
      ],
      correct: 0,
    },
  },
  {
    id: 'birds-are-dinosaurs',
    category: 'dinosaurs',
    title: { zh: '鳥是恐龍', en: 'Birds are dinosaurs' },
    scene: 'birds-are-dinosaurs',
    facts: [
      {
        focus: 'family',
        source: BIRDS,
        text: {
          little: { zh: '鳥是現在還活著的恐龍！', en: 'Birds are dinosaurs that are still alive!' },
          middle: {
            zh: '鴿子和暴龍來自同一群恐龍。鳥就是活著的恐龍。',
            en: 'Pigeons come from the same dinosaur group as Tyrannosaurus. Birds are living dinosaurs.',
          },
          big: {
            zh: '鳥類來自獸腳類恐龍，這群恐龍用兩條腿走路、吃肉。暴龍也是獸腳類。所以鴿子是暴龍的遠房親戚。',
            en: 'Birds come from theropods, dinosaurs that walked on two legs and ate meat. Tyrannosaurus was a theropod too. So a pigeon is a distant relative of Tyrannosaurus.',
          },
        },
      },
      {
        focus: 'feathers',
        source: BIRDS,
        text: {
          little: { zh: '有些恐龍身上有羽毛。', en: 'Some dinosaurs had feathers.' },
          middle: {
            zh: '科學家發現，有些恐龍長著羽毛。第一隻有羽毛的恐龍在 1996 年公布。',
            en: 'Scientists found that some dinosaurs had feathers. The first feathered dinosaur was announced in 1996.',
          },
          big: {
            zh: '1996 年，科學家公布第一隻有羽毛的恐龍，後來又找到很多。恐爪龍以前被畫成滿身鱗片，其實牠有羽毛。以前人們以為恐龍像大蜥蜴，現在看法很不一樣了。',
            en: 'In 1996 scientists announced the first feathered dinosaur, and many more were found later. Deinonychus was once drawn with scales, but it really had feathers. People once thought dinosaurs were like giant lizards, but now they see them very differently.',
          },
        },
      },
      {
        focus: 'smaller',
        source: BIRDS,
        text: {
          little: { zh: '有些恐龍越變越小，變成了鳥。', en: 'Some dinosaurs got smaller and became birds.' },
          middle: {
            zh: '大約 1 億 6000 萬年前，有些小恐龍可能開始改變。科學家認為，牠們慢慢變成了鳥。',
            en: 'About 160 million years ago, some small dinosaurs probably began to change. Scientists think they slowly became birds.',
          },
          big: {
            zh: '有些獸腳類恐龍的身體慢慢變小，骨骼也跟著改變，最後出現了鳥。這個改變大概從 1 億 6000 萬年前開始。也許是有些小恐龍爬上樹，去找食物或躲起來。',
            en: 'Over a long time, some theropods got smaller and their skeletons changed, until birds appeared. This probably started about 160 million years ago. Perhaps some small theropods moved into trees to find food or stay safe.',
          },
        },
      },
    ],
    deeper: {
      focus: 'family',
      source: BIRDS,
      text: {
        zh: '始祖鳥是侏羅紀晚期的化石，有時被叫做「最早的鳥」。但是科學家發現，恐龍在始祖鳥出現以前很久，就已經有很多像鳥的特徵了。',
        en: 'Archaeopteryx, a fossil from the Late Jurassic, is sometimes called the earliest bird. But scientists now know dinosaurs had bird-like features long before Archaeopteryx appeared.',
      },
    },
    quiz: {
      question: { zh: '哪一種動物是活著的恐龍？', en: 'Which animal is a living dinosaur?' },
      answers: [
        { zh: '鴿子', en: 'A pigeon' },
        { zh: '青蛙', en: 'A frog' },
      ],
      correct: 0,
    },
  },
  {
    id: 'dinosaur-extinction',
    category: 'dinosaurs',
    title: { zh: '恐龍為什麼消失了', en: 'Why the dinosaurs disappeared' },
    scene: 'dinosaur-extinction',
    facts: [
      {
        focus: 'asteroid',
        source: ASTEROID,
        text: {
          little: { zh: '很久以前，一顆小行星撞上地球。', en: 'Long ago, an asteroid hit the Earth.' },
          middle: {
            zh: '6600 萬年前，一顆很大的小行星撞上地球。科學家在墨西哥找到了撞擊坑。',
            en: '66 million years ago, a big asteroid hit Earth. Scientists found its crater in Mexico.',
          },
          big: {
            zh: '科學家認為，這顆小行星大約 10 到 15 公里寬。它撞出的坑寬 150 公里，在墨西哥。這個坑和恐龍消失的時間一樣久。',
            en: 'Scientists think the asteroid was 10 to 15 kilometres wide. It made a crater 150 kilometres across, in Mexico. The crater is exactly as old as the dinosaur extinction.',
          },
        },
      },
      {
        focus: 'sky',
        source: ASTEROID,
        text: {
          little: { zh: '照到地上的陽光變少了。', en: 'Less sunlight reached the ground.' },
          middle: {
            zh: '撞擊把煤灰送上天空。陽光變少了，植物就長不好。',
            en: 'The crash threw soot high into the sky. Less sunlight got through, so plants grew less.',
          },
          big: {
            zh: '煤灰飄到全世界，陽光變少，植物長得不好。吃植物的恐龍沒有足夠的食物，吃肉的恐龍也跟著缺少食物。除了鳥類，恐龍都消失了。',
            en: 'Soot spread around the world and less sunlight reached plants, so they grew less. Plant-eating dinosaurs had less food, and then meat-eaters did too. All dinosaurs except birds died out.',
          },
        },
      },
      {
        focus: 'survivors',
        source: ASTEROID,
        text: {
          little: { zh: '鳥活了下來，牠們也是恐龍！', en: 'Birds survived, and birds are dinosaurs!' },
          middle: {
            zh: '有些動物和植物活了下來。鳥類就是活下來的恐龍。',
            en: 'Some animals and plants survived. Birds are the dinosaurs that made it.',
          },
          big: {
            zh: '植物的種子和花粉能撐過艱難的日子，所以植物受的影響比動物小。一開始，活下來的動物都很小。恐龍以鳥類的樣子活了下來。',
            en: 'Plant seeds and pollen can last through hard times, so plants suffered less than animals. At first, the animals that survived were small. Dinosaurs lived on as birds.',
          },
        },
      },
    ],
    deeper: {
      focus: 'asteroid',
      source: ASTEROID,
      text: {
        zh: '世界各地的岩石裡，都有一層和恐龍滅絕同時的黏土。這層黏土有很多「銥」，一種地球上很少、隕石裡比較多的金屬。這是小行星撞上地球的線索。',
        en: 'Rocks around the world hold a layer of clay from the time the dinosaurs died out. It is rich in iridium, a metal rare on Earth but more common in meteorites. That is a clue that an asteroid hit Earth.',
      },
    },
    quiz: {
      question: { zh: '哪一種恐龍活到了今天？', en: 'Which dinosaurs are still alive today?' },
      answers: [
        { zh: '鳥類', en: 'Birds' },
        { zh: '暴龍', en: 'Tyrannosaurus' },
      ],
      correct: 0,
    },
  },
  {
    id: 'pterosaurs',
    category: 'dinosaurs',
    title: { zh: '翼龍不是恐龍！', en: 'Pterosaurs: flying reptiles, not dinosaurs' },
    scene: 'pterosaurs',
    facts: [
      {
        focus: 'not-dino',
        source: PTEROSAURS_NHM,
        text: {
          little: { zh: '翼龍會飛，但牠不是恐龍。', en: 'Pterosaurs could fly, but they were not dinosaurs.' },
          middle: {
            zh: '翼龍是會飛的爬行動物。牠們和恐龍活在同一個時代，但不是恐龍。',
            en: 'Pterosaurs were flying reptiles. They lived at the same time as dinosaurs, but they were not dinosaurs.',
          },
          big: {
            zh: '恐龍在陸地上生活時，天空中飛著另一群爬行動物：翼龍。翼龍和恐龍是親戚，但恐龍沒有變成翼龍。翼龍也沒有變成恐龍，牠們是自己的一群。',
            en: 'While dinosaurs lived on land, another group of reptiles filled the skies: the pterosaurs. Pterosaurs and dinosaurs were related, but neither one turned into the other. Pterosaurs were their own kind of winged reptile.',
          },
        },
      },
      {
        focus: 'big',
        source: PTEROSAURS_NHM,
        text: {
          little: { zh: '風神翼龍的翅膀超級大！', en: 'Quetzalcoatlus had huge wings!' },
          middle: {
            zh: '風神翼龍張開翅膀，大約 11 公尺寬。這跟一架小飛機差不多寬。',
            en: 'Quetzalcoatlus had wings about 11 metres wide. That is as wide as a small aeroplane.',
          },
          big: {
            zh: '風神翼龍的翅膀張開大約 11 公尺寬，像一架小飛機。牠站在地上時，差不多跟長頸鹿一樣高。牠的骨頭裡有空氣，所以最重大約只有 250 公斤。',
            en: 'Quetzalcoatlus had wings about 11 metres across, like a small aeroplane. Standing on the ground, it was nearly as tall as a giraffe. Its bones were filled with air, so it weighed only up to about 250 kilograms.',
          },
        },
      },
      {
        focus: 'first',
        source: PTEROSAURS_NHM,
        text: {
          little: { zh: '翼龍的翅膀是一層皮。', en: 'A pterosaur’s wings were made of skin.' },
          middle: {
            zh: '翼龍的翅膀是薄薄的皮，用一根超長的手指撐開。牠們比鳥更早飛上天空。',
            en: 'Pterosaur wings were thin skin held open by one very long finger. They flew long before birds did.',
          },
          big: {
            zh: '有脊椎骨的動物裡，翼龍是最早會拍翅膀飛的。牠們的翅膀是一層薄皮，從手臂連到腳踝。撐住翅膀的手指超長，可能比前臂還長。',
            en: 'Pterosaurs were the first animals with backbones to fly by flapping their wings. Each wing was a thin sheet of skin from the arm to the ankle. One very long finger held the wing up, and it could be longer than the lower arm.',
          },
        },
      },
    ],
    deeper: {
      focus: 'first',
      source: PTEROSAURS_NHM,
      text: {
        zh: '最早的翼龍，大約在 2 億 1,500 萬年前出現。始祖鳥這些像鳥的恐龍，生活在 1 億 6,500 萬到 1 億 5,000 萬年前。所以翼龍飛上天空，比牠們早了 5,000 萬年以上。',
        en: 'The first pterosaurs appeared about 215 million years ago. Bird-like dinosaurs, such as Archaeopteryx, came much later, between 165 and 150 million years ago. So pterosaurs were flying at least 50 million years earlier.',
      },
    },
    quiz: {
      question: { zh: '翼龍是恐龍嗎？', en: 'Were pterosaurs dinosaurs?' },
      answers: [
        { zh: '不是，是會飛的爬行動物', en: 'No, they were flying reptiles' },
        { zh: '是', en: 'Yes' },
      ],
      correct: 0,
    },
  },
]
