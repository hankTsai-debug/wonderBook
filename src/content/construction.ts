import type { Topic } from './types.ts'

// 蓋房子 Building things (Hank, 2026-12-27): the machines, materials and safety of a building site.
// 起重機 moved here from 生活科技, unchanged. Safety: one topic (site-fence) teaches "stay outside the
// fence and watch from the sidewalk"; three machine topics end with a safety question (tip). No fact
// suggests a child goes into a site or touches a machine.
const TOWER_CRANE_ABC = 'https://www.scienceabc.com/innovation/how-do-tower-cranes-work.html'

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
]
