import type { Topic } from './types.ts'

// 生活科技 How things work: how everyday machines work (Hank's new shelf, 2026-12-17).

const OTIS_LIFT = 'https://www.otis.com/en/uk/w/the-basic-workings-of-a-lift'
// Supports the elevator quiz: "Take the stairs if there is a fire in the building."
export const FIRE_STAIRS_EESF = 'https://eesf.squarespace.com/s/ASafeRide-Workbook.pdf'
// Supports the 台北101 sign in the elevator scene: 5F to 89F in 37 seconds, 1010 m a minute.
export const TAIPEI_101 = 'https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=7927'

export const TOPICS: Topic[] = [
  {
    id: 'elevator',
    category: 'tech',
    title: { zh: '電梯怎麼上上下下', en: 'How an elevator goes up and down' },
    scene: 'elevator',
    facts: [
      {
        focus: 'motor',
        source: OTIS_LIFT,
        text: {
          little: { zh: '馬達轉動輪子，把電梯拉上去。', en: 'A motor turns a wheel to pull the elevator up.' },
          middle: { zh: '電梯車廂用纜繩吊著，纜繩繞過頂上的大輪子。馬達轉動輪子，車廂就上下移動。', en: 'The elevator car hangs from ropes that go over a big wheel at the top. A motor turns the wheel to move the car.' },
          big: {
            zh: '電梯車廂用纜繩吊著，纜繩繞過一個叫曳引輪的大輪子。馬達轉動曳引輪，就能把車廂拉上去或放下來。很多電梯的馬達和曳引輪，放在電梯井正上方的機房裡。',
            en: 'The car hangs from ropes that run over a big wheel called a sheave. A motor turns the sheave to pull the car up or let it down. In many elevators, the motor and sheave sit in a machine room above the shaft.',
          },
        },
      },
      {
        focus: 'counterweight',
        source: OTIS_LIFT,
        text: {
          little: { zh: '電梯上去時，配重就下來。', en: 'When the elevator goes up, a heavy weight goes down.' },
          middle: { zh: '纜繩的另一頭，吊著很重的配重。車廂往上，配重就往下，就像蹺蹺板。', en: 'The other end of the ropes holds a heavy counterweight. When the car goes up, the counterweight goes down, like a seesaw.' },
          big: {
            zh: '車廂和配重，吊在同一組纜繩的兩頭。車廂往上，配重就往下，像蹺蹺板一樣。這樣一來，馬達不用那麼費力，也比較省電。',
            en: 'The car and the counterweight hang on opposite ends of the same ropes. When the car goes up, the counterweight goes down, like a seesaw. This means the motor needs less energy to move the car.',
          },
        },
      },
      {
        focus: 'safety',
        source: OTIS_LIFT,
        text: {
          little: { zh: '電梯有安全煞車保護大家。', en: 'Elevators have a safety brake to keep riders safe.' },
          middle: { zh: '電梯車廂沿著軌道走。電梯跑得太快時，安全煞車會夾住軌道。', en: 'An elevator car runs along rails. If the car goes too fast, a safety brake grips the rails.' },
          big: {
            zh: '電梯有一個叫限速器的裝置，一直注意電梯跑多快。速度太快時，它會讓安全煞車夾住軌道。所有的門都關好了，電梯才會開始動。',
            en: 'An elevator has a part called a governor that checks how fast the car goes. If the car goes too fast, the governor makes a safety brake grip the rails. The elevator cannot move unless all its doors are closed.',
          },
        },
      },
    ],
    // The answer comes from FIRE_STAIRS_EESF.
    quiz: {
      question: { zh: '大樓失火時，要怎麼下樓？', en: 'How should you go down if there is a fire?' },
      answers: [
        { zh: '走樓梯', en: 'Take the stairs' },
        { zh: '搭電梯', en: 'Take the elevator' },
      ],
      correct: 0,
    },
  },
]
