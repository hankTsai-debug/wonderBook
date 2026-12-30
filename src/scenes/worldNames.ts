// Short names for the things in each 3D shelf world: on their bubbles, and on their tiles below the
// world (see tileName). A topic inside another topic (太空睡覺 inside 太空站) is not in the world, but
// its short name is here too, for its tile on its parent's page. The topic page shows the full title. A category with an entry here gets a 3D world on its shelf page.
import type { CategoryId } from '../content/types.ts'

type Names = Record<string, [string, string]>
const names = (n: Names) => n

export const NAMES = {
  tech: names({
    'tap-water': ['自來水', 'Tap water'], toilet: ['馬桶', 'Toilet'],
    'traffic-light': ['紅綠燈', 'Traffic light'], 'garbage-truck': ['垃圾車', 'Garbage truck'], elevator: ['電梯', 'Elevator'],
    'phone-call': ['手機', 'Phone call'], escalator: ['手扶梯', 'Escalator'], easycard: ['悠遊卡', 'EasyCard'], airplane: ['飛機', 'Airplane'],
    'parking-tower': ['停車塔', 'Parking tower'], 'utility-pipes': ['地下管線', 'Pipes'], 'subway-tunnel': ['捷運隧道', 'Subway'],
    reservoir: ['水庫', 'Reservoir'], pump: ['抽水馬達', 'Pump'], 'p-trap': ['S形水管', 'S-bend'],
    'garbage-compactor': ['垃圾車車斗', 'Truck back'], railway: ['火車', 'Railway'], 'high-speed-rail': ['高鐵', 'High-speed rail'],
    'tall-building': ['大樓', 'Tall building'], bridge: ['橋', 'Bridge'],
    // Inside 橋, on its page only:
    'beam-bridge': ['樑橋', 'Beam bridge'], 'arch-bridge': ['拱橋', 'Arch bridge'], 'suspension-bridge': ['吊橋', 'Suspension bridge'], 'cable-stayed-bridge': ['斜張橋', 'Cable-stayed bridge'],
    'truss-bridge': ['桁架橋', 'Truss bridge'], 'cantilever-bridge': ['懸臂橋', 'Cantilever bridge'], 'movable-bridge': ['開合橋', 'Movable bridge'],
  }),
  space: names({
    'solar-system': ['太陽和行星', 'Sun and planets'], 'the-moon': ['月亮', 'Moon'], mars: ['火星', 'Mars'], stars: ['星星', 'Stars'],
    'space-station': ['太空站', 'Space station'], rocket: ['火箭', 'Rocket'], comets: ['彗星', 'Comet'], 'space-food': ['太空食物', 'Space food'],
    'saturn-rings': ['土星光環', "Saturn's rings"], 'solar-eclipse': ['日食', 'Eclipse'],
    'space-telescopes': ['太空望遠鏡', 'Space telescopes'],
    'alien-life': ['外星生命', 'Life out there'], 'round-earth': ['地球是圓的', 'Round Earth'],
    // Inside the space station, on its page only:
    'space-sleep': ['在太空睡覺', 'Sleeping'], 'space-toilet': ['太空廁所', 'Space toilet'], 'space-exercise': ['在太空運動', 'Exercise'],
    spacesuit: ['太空衣', 'Spacesuit'], 'space-clean': ['保持乾淨', 'Keeping clean'], 'space-writing': ['在太空寫字', 'Writing'],
    // Inside 火星 and inside 火箭, on those pages only:
    'mars-rover': ['火星車', 'Mars rovers'], 'reusable-rocket': ['回收火箭', 'Reusable rockets'], 'sound-on-mars': ['火星的聲音', 'Sound on Mars'],
  }),
  ocean: names({
    'coral-reef': ['珊瑚礁', 'Coral reef'], 'sea-turtle': ['海龜', 'Sea turtle'], shark: ['大白鯊', 'Shark'], octopus: ['章魚', 'Octopus'],
    'blue-whale': ['藍鯨', 'Blue whale'], jellyfish: ['水母', 'Jellyfish'], clownfish: ['小丑魚', 'Clownfish'], dolphin: ['海豚', 'Dolphin'],
    seahorse: ['海馬', 'Seahorse'], anglerfish: ['深海鮟鱇魚', 'Deep-sea anglerfish'],
    waves: ['海浪', 'Waves'],
    // In the Antarctic corner at the right end of the sea (moved from 動物, 2026-12-29):
    penguin: ['皇帝企鵝', 'Penguin'], 'weddell-seal': ['威德爾海豹', 'Seal'], krill: ['磷蝦', 'Krill'],
  }),
  dinosaurs: names({
    't-rex': ['暴龍', 'T-rex'], triceratops: ['三角龍', 'Triceratops'], fossils: ['化石', 'Fossil'], 'birds-are-dinosaurs': ['鳥是恐龍', 'Birds are dinosaurs'],
    'dinosaur-extinction': ['恐龍消失', 'Why they died out'], pterosaurs: ['翼龍', 'Pterosaurs'],
  }),
  earth: names({
    'north-pole': ['北極', 'North Pole'], 'south-pole': ['南極', 'South Pole'], 'oceans-continents': ['七大洲五大洋', 'Continents and oceans'],
    mountains: ['高山', 'Mountains'], volcano: ['火山', 'Volcano'], earthquake: ['地震', 'Earthquake'], rivers: ['河流', 'Rivers'],
    glaciers: ['冰河', 'Glaciers'], 'green-sahara': ['撒哈拉', 'Sahara'], rocks: ['岩石', 'Rocks'], 'inside-earth': ['地球內部', 'Inside the Earth'],
  }),
  weather: names({
    'water-cycle': ['雨', 'Rain'], lightning: ['閃電', 'Lightning'], rainbow: ['彩虹', 'Rainbow'], clouds: ['雲', 'Clouds'],
    typhoon: ['颱風', 'Typhoon'], tornado: ['龍捲風', 'Tornado'], seasons: ['四季', 'Seasons'], aurora: ['極光', 'Aurora'],
    snowflake: ['雪花', 'Snowflake'], wind: ['風', 'Wind'], hail: ['冰雹', 'Hail'], fog: ['霧', 'Fog'],
    'cold-air-mass': ['冷氣團', 'Cold air'], 'raindrop-shape': ['雨滴', 'Raindrop'], 'sky-color': ['天空', 'Sky colour'], 'cloud-types': ['雲的種類', 'Cloud shapes'],
  }),
  body: names({
    heart: ['心臟', 'Heart'], bones: ['骨頭', 'Bones'], teeth: ['牙齒', 'Teeth'], brain: ['大腦', 'Brain'], lungs: ['肺', 'Lungs'],
    sleep: ['睡覺', 'Sleep'], blinking: ['眨眼', 'Blinking'],
    stomach: ['胃', 'Stomach'], muscles: ['肌肉', 'Muscles'], ears: ['耳朵', 'Ears'], blood: ['血液', 'Blood'],
    skin: ['皮膚', 'Skin'], hair: ['頭髮', 'Hair'], 'skin-color': ['膚色', 'Skin colour'], stronger: ['變強壯', 'Get stronger'], nails: ['指甲', 'Nails'],
    eyes: ['眼睛', 'Eyes'], nose: ['鼻子', 'Nose'], tongue: ['舌頭', 'Tongue'], voice: ['聲音', 'Voice'], yawn: ['哈欠', 'Yawn'],
    germs: ['病菌', 'Germs'], immune: ['保衛隊', 'Fighters'], scab: ['結痂', 'Scab'], sneeze: ['噴嚏', 'Sneeze'], fart: ['放屁', 'Farts'],
    'water-body': ['身體的水', 'Water'], sweat: ['流汗', 'Sweat'], goosebumps: ['雞皮疙瘩', 'Goosebumps'], hiccups: ['打嗝', 'Hiccups'], kidneys: ['腎臟', 'Kidneys'],
    nerves: ['神經', 'Nerves'], joints: ['關節', 'Joints'], growing: ['長高', 'Growing'], fingerprints: ['指紋', 'Fingerprints'], 'belly-button': ['肚臍', 'Belly button'],
    numb: ['手腳麻', 'Pins and needles'], 'fruit-veg': ['吃蔬果', 'Fruit and veg'],
  }),
  animals: names({
    butterfly: ['蝴蝶', 'Butterfly'], honeybee: ['蜜蜂', 'Honeybee'], elephant: ['亞洲象', 'Elephant'],
    frog: ['青蛙', 'Frog'], 'fly-eyes': ['蒼蠅', 'Fly'],
    'black-bear': ['臺灣黑熊', 'Black bear'], 'leopard-cat': ['石虎', 'Leopard cat'], giraffe: ['長頸鹿', 'Giraffe'],
    'giant-panda': ['大貓熊', 'Giant panda'], 'red-kangaroo': ['紅袋鼠', 'Kangaroo'], koala: ['無尾熊', 'Koala'],
    'bird-flight': ['鳥會飛', 'Bird flight'], 'food-chain': ['食物鏈', 'Food chain'], camouflage: ['保護色', 'Camouflage'],
  }),
  plants: names({
    'seed-sprout': ['種子發芽', 'Seed sprouts'], photosynthesis: ['葉子做食物', 'Leaves make food'], 'roots-water': ['植物喝水', 'Plants drink'],
    'flowers-bees': ['花和蜜蜂', 'Flowers and bees'], 'seeds-travel': ['種子去旅行', 'Seeds travel'], 'touch-me-not': ['含羞草', 'Touch-me-not'],
    'leaf-color': ['葉子變色', 'Leaves change colour'], 'tree-rings': ['年輪', 'Tree rings'],
  }),
  physics: names({
    magnets: ['磁鐵', 'Magnets'], electricity: ['電', 'Electricity'], 'light-shadow': ['光和影子', 'Light and shadow'], sound: ['聲音', 'Sound'],
    gravity: ['重力', 'Gravity'], 'simple-machines': ['槓桿', 'Lever'],
    'float-sink': ['浮和沉', 'Float or sink'], 'water-pressure': ['水壓', 'Water pressure'], 'air-pressure': ['氣壓', 'Air pressure'], heat: ['熱', 'Heat'],
  }),
  construction: names({
    crane: ['起重機', 'Crane'],
    excavator: ['挖土機', 'Excavator'], 'dump-truck': ['砂石車', 'Dump truck'], 'concrete-mixer': ['水泥車', 'Mixer truck'], concrete: ['混凝土', 'Concrete'],
    'site-fence': ['圍籬', 'Site fence'], bulldozer: ['推土機', 'Bulldozer'], 'pile-driver': ['打樁機', 'Pile driver'], 'road-roller': ['壓路機', 'Road roller'],
  }),
  kitchen: names({
    fridge: ['冰箱', 'Fridge'], microwave: ['微波爐', 'Microwave'],
    'rice-cooker': ['電鍋', 'Rice cooker'], 'induction-stove': ['電磁爐', 'Induction stove'], thermos: ['保溫瓶', 'Thermos'],
    'pressure-cooker': ['壓力鍋', 'Pressure cooker'], 'air-fryer': ['氣炸鍋', 'Air fryer'], 'kitchen-knife': ['刀子', 'Knife'],
    dissolving: ['糖跑去哪', 'Sugar in water'],
  }),
} satisfies Partial<Record<CategoryId, Names>>

/** The categories whose shelf page opens on a 3D world. */
// The one character on a thing's edge dot (a thing off a phone's picture). It is the character that
// names the thing best, most often the last one (鯊 for 大白鯊, 樓 for 大樓), never one that would
// repeat another thing's in the same world. A name with no entry uses its first character.
const DOT: Record<string, string> = {
  microwave: '爐', 'tap-water': '水', toilet: '桶', 'traffic-light': '燈', elevator: '梯', escalator: '扶', easycard: '卡', 'parking-tower': '塔',
  'utility-pipes': '管', 'phone-call': '機', reservoir: '庫', 'garbage-compactor': '斗', railway: '車', 'high-speed-rail': '鐵', 'tall-building': '樓',
  'solar-system': '陽', 'space-station': '站', rocket: '箭', 'space-food': '食', 'saturn-rings': '環', 'space-telescopes': '鏡',
  'space-sleep': '睡', 'space-toilet': '廁', 'space-exercise': '運', spacesuit: '衣', 'space-clean': '淨', 'space-writing': '寫', 'mars-rover': '車', 'reusable-rocket': '回', 'sound-on-mars': '聲',
  excavator: '挖', 'dump-truck': '砂', 'concrete-mixer': '泥', concrete: '混', 'site-fence': '圍', bulldozer: '推', 'pile-driver': '樁', 'road-roller': '壓',
  'rice-cooker': '鍋', 'induction-stove': '磁', thermos: '瓶', 'pressure-cooker': '壓', 'air-fryer': '炸', 'kitchen-knife': '刀',
  'sea-turtle': '龜', shark: '鯊', 'blue-whale': '鯨', clownfish: '丑', dolphin: '豚', seahorse: '馬', waves: '浪', penguin: '企', 'weddell-seal': '豹', krill: '蝦',
  triceratops: '角', fossils: '石',
  'oceans-continents': '洲', mountains: '山', earthquake: '震',
  tornado: '捲', seasons: '季', 'raindrop-shape': '滴', 'cloud-types': '種',
  brain: '腦', hair: '髮', 'skin-color': '色', stronger: '壯', nails: '甲', scab: '痂', fart: '屁', 'water-body': '水', sweat: '汗',
  hiccups: '嗝', growing: '高', fingerprints: '紋', numb: '麻',
  elephant: '象', 'black-bear': '熊', 'leopard-cat': '虎', giraffe: '鹿', 'giant-panda': '貓', 'red-kangaroo': '袋', koala: '尾',
  'food-chain': '鏈', 'round-earth': '圓', 'fruit-veg': '蔬',
  'seed-sprout': '芽', photosynthesis: '食', 'roots-water': '喝', 'seeds-travel': '旅', 'touch-me-not': '羞', 'leaf-color': '變', 'tree-rings': '輪',
}
export const dotOf = (id: string, name: string) => DOT[id] ?? [...name][0]

/** The worlds a phone shows as a tour (see TourCamera in world3d.tsx); others are still free worlds. */
export const TOURS = new Set<string>(['tech', 'body'])

/**
 * The street's zones (生活科技, on a computer or a tablet): a zone button shows the names of only the
 * things in that zone, so the street is not covered with 23 names. Every tech topic is in exactly one
 * zone (content.test.ts checks).
 */
export const TECH_ZONES = [
  { id: 'home', name: ['家裡', 'Home'], ids: ['tap-water', 'p-trap', 'toilet'] },
  { id: 'street', name: ['街上', 'Street'], ids: ['traffic-light', 'garbage-truck', 'garbage-compactor', 'phone-call', 'easycard', 'escalator', 'elevator', 'pump'] },
  { id: 'under', name: ['地下與水', 'Underground'], ids: ['utility-pipes', 'subway-tunnel', 'reservoir'] },
  { id: 'move', name: ['交通與建築', 'Transport'], ids: ['railway', 'high-speed-rail', 'airplane', 'bridge', 'parking-tower', 'tall-building'] },
] as const

/**
 * The body world's zones, head to toe, and the topics in each: the order the split view steps
 * through (see Body3D.tsx). Every body topic is in exactly one zone (content.test.ts checks).
 */
export const BODY_ZONES = [
  { id: 'head', name: ['頭', 'Head'], ids: ['hair', 'brain', 'eyes', 'blinking', 'ears', 'nose', 'sneeze', 'sweat', 'teeth', 'tongue', 'yawn'] },
  { id: 'chest', name: ['胸口', 'Chest'], ids: ['voice', 'lungs', 'heart', 'hiccups', 'bones'] },
  { id: 'belly', name: ['肚子', 'Belly'], ids: ['stomach', 'kidneys', 'belly-button', 'fart'] },
  { id: 'arms', name: ['手', 'Arms'], ids: ['muscles', 'nerves', 'blood', 'immune', 'skin', 'goosebumps', 'germs', 'nails', 'fingerprints'] },
  { id: 'legs', name: ['腳', 'Legs'], ids: ['joints', 'scab', 'numb'] },
  { id: 'day', name: ['每天', 'Daily'], ids: ['growing', 'sleep', 'water-body', 'fruit-veg', 'stronger', 'skin-color'] },
] as const

export const hasWorld = (id: CategoryId): id is keyof typeof NAMES => id in NAMES

/**
 * The name on a topic's tile: the same short name as its bubble in the world (微波爐, not
 * 微波爐怎麼把飯變熱？), so one thing has one name and every tile fits on one or two lines.
 * The topic page keeps the full title as its heading.
 */
export const tileName = (topic: { id: string; category: CategoryId; title: { zh: string; en: string } }) => {
  const n = hasWorld(topic.category) ? (NAMES[topic.category] as Names)[topic.id] : undefined
  return n ? { zh: n[0], en: n[1] } : topic.title
}
