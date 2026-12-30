// Topics that belong together, shown as "也看看 See also" under the quiz. Each pair links both ways.
// Hank chose these on 2026-12-21 from a list of 100; he removed 9. 指甲 got two links when it was added; 大樓, 橋 and 起重機 got six. The 20 body topics of 2026-12-23 got 27, for Hank to check in the review page.
import { findTopic, type Topic } from './index.ts'

export const RELATED: [string, string][] = [
  ['solar-system', 'seasons'], // 地球繞太陽轉，才有四季 Earth going round the Sun gives seasons
  ['solar-system', 'the-moon'], // 月亮繞著地球轉 The Moon goes round Earth
  ['solar-system', 'mars'], // 火星是一顆行星 Mars is one of the planets
  ['solar-system', 'stars'], // 太陽也是一顆星星 The Sun is a star
  ['the-moon', 'solar-eclipse'], // 月亮擋住太陽 The Moon blocks the Sun
  ['the-moon', 'gravity'], // 月亮被重力拉著 Gravity holds the Moon
  ['rocket', 'space-station'], // 火箭把人送上太空站 Rockets carry people to the station
  ['rocket', 'airplane'], // 都會飛，方法不一樣 Both fly, in different ways
  ['space-station', 'gravity'], // 太空人為什麼會飄 Why astronauts float
  ['space-sleep', 'sleep'], // 睡覺 Sleep
  ['space-toilet', 'toilet'], // 地球上的馬桶和太空廁所 A toilet on Earth and one in space
  ['space-toilet', 'water-body'], // 身體的水，回收再喝 The body's water, recycled
  ['space-exercise', 'bones'], // 沒有重力骨頭變弱 Bones weaken without gravity
  ['space-exercise', 'muscles'], // 運動讓肌肉變強 Exercise keeps muscles strong
  ['space-exercise', 'gravity'], // 重力讓身體用力 Gravity makes the body work
  ['spacesuit', 'rocket'], // 太空沒有空氣，都自己帶氧氣 Space has no air: both bring their own oxygen
  ['space-clean', 'teeth'], // 在太空怎麼刷牙 Brushing teeth in space
  ['space-clean', 'hair'], // 不用沖水的洗頭 Washing hair with no rinsing
  ['space-writing', 'gravity'], // 沒有重力，墨水不會往下流 Without gravity, ink does not flow down
  ['space-writing', 'air-pressure'], // 加壓的氣體把墨水推出來 Squeezed gas pushes the ink out
  ['mars-rover', 'sound-on-mars'], // 毅力號上的麥克風 The microphones on Perseverance
  ['comets', 'dinosaur-extinction'], // 太空岩石撞地球 A space rock hit Earth
  ['space-telescopes', 'stars'], // 望遠鏡看星星 Telescopes look at stars
  ['space-telescopes', 'saturn-rings'], // 望遠鏡看得到土星光環 A telescope shows Saturn's rings
  ['solar-eclipse', 'light-shadow'], // 日食是一個大影子 An eclipse is a big shadow
  ['waves', 'sound'], // 聲音也是一種波 Sound travels in waves too
  ['waves', 'oceans-continents'], // 海浪跑過大洋 Swells cross the oceans
  ['blue-whale', 'krill'], // 藍鯨吃磷蝦 Blue whales eat krill
  ['coral-reef', 'sea-turtle'], // 海龜住在珊瑚礁 Turtles visit reefs
  ['coral-reef', 'octopus'], // 章魚躲在礁石裡 Octopuses hide in reefs
  ['shark', 'sea-turtle'], // 都在海裡游很遠 Both swim far across the sea
  ['clownfish', 'coral-reef'], // 小丑魚住在珊瑚礁的海葵裡 Clownfish live in anemones on reefs
  ['dolphin', 'blue-whale'], // 都是用肺呼吸的哺乳動物 Both are mammals that breathe air
  ['blue-whale', 'oceans-continents'], // 藍鯨游遍五大洋 Blue whales swim every ocean
  ['butterfly', 'honeybee'], // 都是會採花的昆蟲 Both are insects that visit flowers
  ['butterfly', 'frog'], // 長大會變身 Both change shape as they grow
  ['honeybee', 'fly-eyes'], // 昆蟲的眼睛 Insect eyes
  ['penguin', 'south-pole'], // 企鵝住在南極 Penguins live in Antarctica
  ['penguin', 'weddell-seal'], // 在南極當鄰居 Neighbours in Antarctica
  ['penguin', 'krill'], // 企鵝吃磷蝦 Penguins eat krill
  ['weddell-seal', 'krill'], // 南極的海 The Antarctic sea
  ['weddell-seal', 'south-pole'], // 住得最南邊的哺乳動物 The mammal that lives farthest south
  ['elephant', 'giraffe'], // 大型草食動物 Big plant-eaters
  ['black-bear', 'leopard-cat'], // 臺灣的野生動物 Taiwan's wild animals
  ['koala', 'red-kangaroo'], // 都是有袋動物 Both are marsupials
  ['giant-panda', 'black-bear'], // 都是熊 Both are bears
  ['fly-eyes', 'blinking'], // 眼睛 Eyes
  ['water-cycle', 'clouds'], // 雲是水滴做的 Clouds are made of water drops
  ['water-cycle', 'rivers'], // 雨水流進河裡 Rain runs into rivers
  ['water-cycle', 'reservoir'], // 水庫把雨水存起來 A reservoir stores rain
  ['lightning', 'electricity'], // 閃電是電 Lightning is electricity
  ['lightning', 'hail'], // 都來自雷雨雲 Both come from thunderstorms
  ['rainbow', 'light-shadow'], // 光 Light
  ['clouds', 'fog'], // 霧是貼著地面的雲 Fog is a cloud on the ground
  ['typhoon', 'tornado'], // 都是轉圈的風 Both are spinning winds
  ['typhoon', 'air-pressure'], // 颱風中心氣壓很低 Low pressure in the middle
  ['tornado', 'hail'], // 都來自雷雨雲 Both come from thunderstorms
  ['wind', 'air-pressure'], // 風從高氣壓吹向低氣壓 Wind blows from high to low pressure
  ['aurora', 'north-pole'], // 在靠近兩極的夜空 Seen near the poles
  ['aurora', 'magnets'], // 地球像一塊大磁鐵 Earth is like a big magnet
  ['snowflake', 'glaciers'], // 雪堆積成冰河 Snow piles up into glaciers
  ['snowflake', 'hail'], // 都是雲裡的冰 Both are ice from clouds
  ['cold-air-mass', 'snowflake'], // 冷氣團讓高山下雪 Cold air brings snow to the high mountains
  ['cold-air-mass', 'wind'], // 東北季風也是風 The northeast monsoon is a wind
  ['raindrop-shape', 'water-cycle'], // 雨滴從雲裡落下 Raindrops fall from clouds
  ['raindrop-shape', 'rainbow'], // 陽光照進雨滴變彩虹 Sunlight in raindrops makes rainbows
  ['sky-color', 'rainbow'], // 陽光裡有彩虹的顏色 Sunlight holds the rainbow's colours
  ['sky-color', 'clouds'], // 天空是藍的，雲是白的 Why the sky is blue and clouds are white
  ['cloud-types', 'clouds'], // 雲是什麼做的，雲有哪些種類 What clouds are made of, and their kinds
  ['cloud-types', 'lightning'], // 積雨雲帶來閃電 Cumulonimbus clouds bring lightning
  ['t-rex', 'triceratops'], // 同一個時代 They lived at the same time
  ['fossils', 'rocks'], // 化石藏在岩石裡 Fossils are found in rock
  ['dinosaur-extinction', 'fossils'], // 化石告訴我們恐龍的故事 Fossils tell the dinosaurs' story
  ['pterosaurs', 'birds-are-dinosaurs'], // 會飛的不一定是恐龍 Not every flyer was a dinosaur
  ['heart', 'blood'], // 心臟推動血液 The heart pumps blood
  ['heart', 'lungs'], // 心和肺一起工作 Heart and lungs work together
  ['lungs', 'blood'], // 血液帶走氧氣 Blood carries oxygen
  ['bones', 'muscles'], // 肌肉拉骨頭 Muscles pull bones
  ['bones', 'teeth'], // 都很硬 Both are hard
  ['brain', 'sleep'], // 睡覺時大腦在整理 The brain sorts things while you sleep
  ['brain', 'ears'], // 聲音送到大腦 Sound goes to the brain
  ['stomach', 'teeth'], // 先咬碎再消化 Chew first, then digest
  ['stomach', 'stronger'], // 吃得好 Eating well
  ['muscles', 'stronger'], // 動一動讓肌肉變強 Moving makes muscles strong
  ['sleep', 'stronger'], // 睡飽才長得好 Sleep helps you grow
  ['ears', 'sound'], // 耳朵聽聲音 Ears hear sound
  ['skin', 'skin-color'], // 皮膚的顏色 The colour of skin
  ['skin', 'hair'], // 頭髮從皮膚長出來 Hair grows from skin
  ['hair', 'skin-color'], // 黑色素也決定髮色 Melanin colours hair too
  ['nails', 'hair'], // 都是角蛋白做的 Both are made of keratin
  ['nails', 'skin'], // 指甲從皮膚長出來 Nails grow from skin
  ['skin', 'heat'], // 流汗讓身體涼下來 Sweat cools you down
  ['eyes', 'blinking'], // 眨眼保護眼睛 Blinking keeps eyes safe
  ['eyes', 'brain'], // 眼睛把看到的送到大腦 Eyes send what they see to the brain
  ['nose', 'tongue'], // 聞和嘗一起合作 Smell and taste work together
  ['nose', 'sneeze'], // 鼻涕和噴嚏 Snot and sneezes
  ['tongue', 'teeth'], // 舌頭和牙齒一起吃東西 Tongue and teeth eat together
  ['voice', 'lungs'], // 肺送出空氣，聲帶才會抖 Air from the lungs makes the folds buzz
  ['voice', 'sound'], // 聲音是震動 Sound is a buzz in the air
  ['yawn', 'sleep'], // 想睡就打哈欠 Sleepy yawns
  ['germs', 'nails'], // 細菌躲在指甲下 Germs hide under nails
  ['germs', 'immune'], // 身體怎麼打細菌 How the body fights germs
  ['germs', 'sneeze'], // 噴嚏會散播細菌 Sneezes spread germs
  ['immune', 'blood'], // 白血球在血液裡 White cells live in blood
  ['scab', 'blood'], // 血小板做成痂 Platelets make the scab
  ['fart', 'stomach'], // 消化時做出氣體 Digestion makes gas
  ['water-body', 'sweat'], // 流汗會失去水 Sweat uses up water
  ['water-body', 'kidneys'], // 腎臟管身體的水 Kidneys look after the body's water
  ['sweat', 'skin'], // 汗從皮膚出來 Sweat comes out of skin
  ['goosebumps', 'hair'], // 小肌肉把毛拉起來 Tiny muscles pull hairs up
  ['hiccups', 'lungs'], // 肺下面的橫膈膜 The diaphragm under the lungs
  ['kidneys', 'blood'], // 腎臟清潔血液 Kidneys clean the blood
  ['nerves', 'brain'], // 神經把訊息送到大腦 Nerves carry messages to the brain
  ['joints', 'bones'], // 骨頭在關節相接 Bones meet at joints
  ['joints', 'muscles'], // 肌肉拉動關節 Muscles move joints
  ['growing', 'bones'], // 骨頭的生長板 Growth plates in bones
  ['growing', 'sleep'], // 睡覺時長高 Growing while you sleep
  ['fingerprints', 'nails'], // 都在手指尖 Both are on your fingertips
  ['numb', 'nerves'], // 腳麻是神經被壓住 A numb foot is a squashed nerve
  ['sound', 'sound-on-mars'], // 聲音怎麼傳 How sound travels
  ['float-sink', 'water-pressure'], // 水會往上推 Water pushes up
  ['simple-machines', 'elevator'], // 電梯用滑輪 A lift uses pulleys
  ['heat', 'fridge'], // 冰箱把熱搬走 A fridge moves heat out
  ['heat', 'microwave'], // 微波爐讓食物變熱 A microwave heats food
  ['air-pressure', 'airplane'], // 機翼上下的氣壓 Air pressure on the wings
  ['water-pressure', 'pump'], // 馬達對水加壓 A pump pushes water
  ['volcano', 'earthquake'], // 地底下的力量 Forces under the ground
  ['volcano', 'inside-earth'], // 岩漿從地底來 Magma comes from deep inside
  ['volcano', 'rocks'], // 岩漿冷了變岩石 Lava cools into rock
  ['earthquake', 'inside-earth'], // 地殼的板塊 The plates of the crust
  ['rocks', 'mountains'], // 山是岩石做的 Mountains are made of rock
  ['mountains', 'glaciers'], // 高山上的冰河 Glaciers on high mountains
  ['rivers', 'reservoir'], // 水庫擋住河水 A dam holds back a river
  ['north-pole', 'south-pole'], // 地球的兩端 The two ends of Earth
  ['green-sahara', 'seasons'], // 地球繞太陽的方式慢慢改變 Earth's path round the Sun slowly changes
  ['reservoir', 'tap-water'], // 自來水從水庫來 Tap water comes from reservoirs
  ['tap-water', 'pump'], // 把水送上樓 Sending water upstairs
  ['tap-water', 'utility-pipes'], // 水管在馬路下 Water pipes under the road
  ['p-trap', 'toilet'], // 馬桶下的水管 The pipe under the toilet
  ['toilet', 'utility-pipes'], // 汙水管在馬路下 Sewers under the road
  ['garbage-truck', 'garbage-compactor'], // 垃圾車 The garbage truck
  ['parking-tower', 'elevator'], // 都把東西往上送 Both lift things up
  ['elevator', 'escalator'], // 上下樓 Going up and down
  ['subway-tunnel', 'railway'], // 都在軌道上跑 Both run on rails
  ['subway-tunnel', 'utility-pipes'], // 馬路下面的世界 The world under the road
  ['railway', 'high-speed-rail'], // 火車和高鐵 Trains and high-speed trains
  ['tall-building', 'elevator'], // 高樓靠電梯上下 Tall buildings need lifts
  ['tall-building', 'earthquake'], // 大樓要能撐過地震 Buildings must ride out earthquakes
  ['tall-building', 'crane'], // 起重機幫忙蓋大樓 Cranes help build them
  ['bridge', 'rivers'], // 橋跨過河 Bridges cross rivers
  ['bridge', 'railway'], // 火車也要過橋 Trains cross bridges too
  ['crane', 'simple-machines'], // 配重就像槓桿 The counterweight works like a lever
  // 各種各樣的橋 Kinds of bridges (2026-12-27)
  ['beam-bridge', 'high-speed-rail'], // 高鐵的橋就是一長串樑橋 The high-speed line rides on a long beam bridge
  ['beam-bridge', 'earthquake'], // 高架橋要撐過地震 The viaduct must ride out earthquakes
  ['beam-bridge', 'railway'], // 火車也要過橋 Trains cross bridges too
  ['arch-bridge', 'rivers'], // 拱橋跨過淡水河 Guandu Bridge crosses the Tamsui River
  ['arch-bridge', 'gravity'], // 重力把拱往下壓 Gravity presses the arch down
  ['arch-bridge', 'rocks'], // 石拱是用石頭蓋的 Stone arches are built of rock
  ['suspension-bridge', 'rivers'], // 碧潭吊橋跨過新店溪 Bitan Bridge crosses the Xindian River
  ['cable-stayed-bridge', 'crane'], // 起重機幫忙一段段蓋橋 Cranes help build it piece by piece
  ['truss-bridge', 'railway'], // 很多鐵路橋是桁架橋 Many railway bridges are trusses
  ['cantilever-bridge', 'crane'], // 起重機的長臂也是懸臂，要靠配重平衡 A crane’s jib is a cantilever, balanced by counterweights
  ['cantilever-bridge', 'simple-machines'], // 兩邊平衡像槓桿 Balancing like a lever
  ['movable-bridge', 'simple-machines'], // 配重和槓桿 Counterweights and levers
  ['movable-bridge', 'crane'], // 起重機也用配重 Cranes use counterweights too
  ['movable-bridge', 'float-sink'], // 船浮在水上 Ships float
  // 蓋房子 Building things (2026-12-27)
  ['excavator', 'dump-truck'], // 挖土機把土裝上砂石車 The excavator loads the dump truck
  ['excavator', 'bulldozer'], // 都在工地挖土推土 Both move dirt on a site
  ['excavator', 'water-pressure'], // 油壓和水壓 Oil pressure and water pressure
  ['excavator', 'garbage-compactor'], // 都靠油壓出力 Both get their push from oil
  ['dump-truck', 'garbage-truck'], // 車斗都會翹起來倒東西 Both tip their load out
  ['dump-truck', 'concrete-mixer'], // 都把材料送到工地 Both bring materials to the site
  ['concrete-mixer', 'concrete'], // 水泥車送來混凝土 The mixer brings the concrete
  ['concrete', 'bridge'], // 橋也用鋼筋混凝土 Bridges use reinforced concrete
  ['concrete', 'rocks'], // 混凝土裡有小石頭 Concrete is full of little stones
  ['concrete', 'tall-building'], // 大樓用鋼筋混凝土 Tall buildings use reinforced concrete
  ['site-fence', 'traffic-light'], // 走路的安全 Staying safe on foot
  ['pile-driver', 'tall-building'], // 樁撐住大樓 Piles hold up tall buildings
  ['pile-driver', 'sound'], // 「碰、碰」的聲音 The bang, bang sound
  ['bulldozer', 'road-roller'], // 都在整平地面 Both make the ground flat
  ['road-roller', 'utility-pipes'], // 馬路上面和下面 On top of and under the road
  // 廚房 Kitchen (2026-12-27)
  ['heat', 'rice-cooker'], // 水滾的時候停在 100°C Boiling water stays at 100 °C
  ['heat', 'thermos'], // 保溫瓶擋住熱 A thermos stops heat moving
  ['fridge', 'thermos'], // 都讓東西保持冰涼 Both keep things cold
  ['magnets', 'induction-stove'], // 只有磁鐵吸得住的鍋子會熱 Only pots a magnet sticks to get hot
  ['electricity', 'induction-stove'], // 電流在鍋底變成熱 Currents in the pot turn into heat
  ['air-pressure', 'pressure-cooker'], // 壓力越大，水越燙才滾 More pressure, hotter boiling water
  ['rice-cooker', 'pressure-cooker'], // 都用蒸氣煮 Both cook with steam
  ['microwave', 'air-fryer'], // 兩種不同的加熱方法 Two different ways to heat food
  ['simple-machines', 'kitchen-knife'], // 刀刃是楔子 A blade is a wedge
  // 2026-12-29: the top-10 list and the 植物 shelf.
  ['seed-sprout', 'roots-water'], // 根先長出來，再用根喝水 The root comes first, then it drinks
  ['seed-sprout', 'seeds-travel'], // 種子旅行完，就發芽 After its trip, a seed sprouts
  ['flowers-bees', 'seeds-travel'], // 花變成果實和種子 Flowers turn into fruit and seeds
  ['flowers-bees', 'honeybee'], // 蜜蜂幫花傳花粉 Bees carry pollen
  ['photosynthesis', 'roots-water'], // 葉子做食物要用水 Leaves need water to make food
  ['photosynthesis', 'leaf-color'], // 綠色的葉綠素 Green chlorophyll
  ['photosynthesis', 'food-chain'], // 食物鏈從植物開始 Food chains start with plants
  ['touch-me-not', 'roots-water'], // 水在植物裡移動 Water moving inside a plant
  ['leaf-color', 'seasons'], // 秋天葉子變色 Leaves change in autumn
  ['tree-rings', 'seasons'], // 一年長一圈 One ring a year
  ['bird-flight', 'birds-are-dinosaurs'], // 鳥是恐龍的後代 Birds are dinosaurs
  ['bird-flight', 'airplane'], // 翅膀把空氣往下推 Wings push air down
  ['food-chain', 'krill'], // 磷蝦在海洋食物鏈裡 Krill in the ocean food chain
  ['camouflage', 'octopus'], // 章魚會變色躲起來 Octopuses change colour to hide
  ['alien-life', 'mars'], // 在火星找生命的痕跡 Looking for signs of life on Mars
  ['alien-life', 'space-telescopes'], // 望遠鏡看遠方的行星 Telescopes look at faraway planets
  ['round-earth', 'solar-system'], // 地球是繞著太陽的一顆行星 Earth is a planet going round the Sun
  ['fruit-veg', 'stomach'], // 纖維幫食物往下走 Fibre helps food move along
  ['fruit-veg', 'immune'], // 蔬果幫身體對抗病菌 Fruit and veg help fight germs
]

/** The topics linked to `id`, in the order they are listed above. */
export function relatedTo(id: string): Topic[] {
  return RELATED.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []))
    .map((x) => findTopic(x))
    .filter((t): t is Topic => t !== undefined)
}
