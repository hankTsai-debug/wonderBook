// One YouTube video per language for each topic, chosen 2026-12-17 from trusted children's channels.
// Each was checked with YouTube's public data (exists, family-safe, embeddable). Hank approved all of them.
// 2026-12-24 (Hank's V-B): 11 videos made for teens or adults were swapped for children's ones, 流汗 sweat got
// its first zh video, and the 23-minute zh elevator episode and the 10-minute zh aurora talk were dropped.
// Thumbnails are copied into public/video/<id>.jpg, so nothing loads from YouTube until a child taps Play.
import type { Lang } from '../voice/key.ts'

export type Video = { id: string; title: string; channel: string; seconds: number }

export const VIDEOS: Record<string, Partial<Record<Lang, Video>>> = {
  "solar-system": {
    en: { id: "joq-IUFNkrw", title: "Explore the Solar System: The Rocky Planets", channel: "SciShow Kids", seconds: 254 },
    zh: { id: "TzP8h9345TE", title: "101科學教室：太陽《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 295 },
  },
  "the-moon": {
    en: { id: "-Oyv3Qg4a8k", title: "Why Can I See the Moon During the Day?", channel: "SciShow Kids", seconds: 231 },
    zh: { id: "dPCOJS61-d8", title: "101科學教室：月球《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 180 },
  },
  "mars": {
    en: { id: "ujh-dtEvyIw", title: "Meet the Mars Rovers! | Let's Explore Mars! | SciShow Kids", channel: "SciShow Kids", seconds: 408 },
    zh: { id: "YTBgMUXJyLY", title: "101科學教室：紅色星球《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 215 },
  },
  "stars": {
    en: { id: "ZrS3Ye8p61Y", title: "What Are Stars?", channel: "SciShow Kids", seconds: 218 },
    zh: { id: "cD7d95_pbm8", title: "101科學教室：恆星《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 163 },
  },
  "space-station": {
    en: { id: "IagxIpCvMl4", title: "What Is A Space Station? | SPACE STATION | Dr Binocs Show | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 378 },
  },
  "blue-whale": {
    en: { id: "GSmBYqmz4Y4", title: "Blue Whales: The Biggest Animal EVER! | SciShow Kids", channel: "SciShow Kids", seconds: 347 },
    zh: { id: "lJkOTn1cVVE", title: "101動物教室：藍鯨大揭密！ 《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 231 },
  },
  "octopus": {
    en: { id: "9vQnKO_2kKk", title: "Giant Pacific Octopus 🐙 | Amazing Animals | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 106 },
    zh: { id: "1FPqq_QHOZM", title: "章魚 Octopus", channel: "國立海洋生物博物館", seconds: 87 },
  },
  "coral-reef": {
    en: { id: "ZiULxLLP32s", title: "Coral Reefs 101 | National Geographic", channel: "National Geographic", seconds: 233 },
    zh: { id: "Iaz4eon2sZk", title: "101動物教室：珊瑚礁《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 228 },
  },
  "sea-turtle": {
    en: { id: "aSPppmnTrWE", title: "Turtle Time! | What Sam Sees | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 436 },
    zh: { id: "B-BQnCwTBeQ", title: "101動物教室：海龜《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 222 },
  },
  "shark": {
    en: { id: "ZFk0xhqT5fQ", title: "Super Sharks! | Amazing Animals! | SciShow Kids", channel: "SciShow Kids", seconds: 262 },
    zh: { id: "uaTV5na0-QE", title: "[4K] 认识动物 - 大白鲨 ( Meet the Animals - Great White Shark) | 海洋 | Animals | Chinese | By Little Fox", channel: "Little Fox Chinese - Stories & Songs for Learners", seconds: 179 },
  },
  // The five sea animals added 2026-12-26 (Hank's O2), picked from children's channels and checked with oEmbed.
  "jellyfish": {
    en: { id: "u9Q9knJlhww", title: "All About Jellyfish for Kids: Jellyfish for Children - FreeSchool", channel: "Free School", seconds: 354 },
    zh: { id: "cQoJ-Hh-Aok", title: "101動物教室：無腦、無骨、無血的水母《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 235 },
  },
  "clownfish": {
    en: { id: "hwtLABCaZbs", title: "Ocean Clown | Scuba Sam's World | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 147 },
    zh: { id: "FegVVIK0b0I", title: "世界真奇妙S3【04-Q2：為什麼小丑魚喜歡躲在海葵裡呢？】momokids", channel: "momokids親子台", seconds: 116 },
  },
  "dolphin": {
    en: { id: "hREPV58WNp0", title: "5 Reasons Why Dolphins Are Awesome", channel: "SciShow Kids", seconds: 237 },
    zh: { id: "yonvTv5GbFs", title: "世界真奇妙S3【12-Q2：海豚在海裡怎麼睡覺呢？】momokids", channel: "momokids親子台", seconds: 118 },
  },
  "seahorse": {
    en: { id: "XqP0xqbnAMU", title: "Seahorse | Amazing Animals | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 76 },
    zh: { id: "gbHZO4Qs21o", title: "世界真奇妙S2【13-Q2：為什麼公海馬能懷孕生小孩呢？】momokids", channel: "momokids親子台", seconds: 113 },
  },
  "anglerfish": {
    en: { id: "B0PQrkaZ5To", title: "All About Anglerfish", channel: "SciShow Kids", seconds: 197 },
  },
  "butterfly": {
    en: { id: "V5RSpMQQOpw", title: "How Does a Caterpillar Become a Butterfly? | Amazing Animals | Spring is Here | SciShow Kids", channel: "SciShow Kids", seconds: 238 },
    zh: { id: "0YvVzovUF80", title: "看見自然EP67：蝴蝶的一生", channel: "看見系列", seconds: 382 },
  },
  "honeybee": {
    en: { id: "9ePic3dtykk", title: "How Do Honeybees Get Their Jobs? | National Geographic", channel: "National Geographic", seconds: 202 },
    zh: { id: "wOp4zZ0XIIU", title: "小知識：蜜蜂消失會發生什麼事?｜兒童頻道｜樂樂TV", channel: "樂樂TV", seconds: 173 },
  },
  "elephant": {
    en: { id: "lLAyDRLHKXY", title: "Elephants 🐘 (From Trunk to Tail!) | Whoa Factor | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 335 },
    zh: { id: "m01FuEyRxEc", title: "在愚人節做聰明事  大象常識不可不知", channel: "臺北市立動物園", seconds: 151 },
  },
  "penguin": {
    en: { id: "k0u67Wk_hJ0", title: "Baby Emperor Penguins Emerge from Their Shells | Nature on PBS", channel: "Nature on PBS", seconds: 152 },
    zh: { id: "0NslDD_U7Wo", title: "🐧 皇帝企鵝的 5 個驚人冷知識  #皇帝企鵝 #國家地理雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 87 },
  },
  "frog": {
    en: { id: "F3ElGMVU6SY", title: "Life Cycle Of A Frog! - The Dr. Binocs Show | Best Learning Videos For Kids | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 250 },
    zh: { id: "YS16LEs18Yk", title: "跟蝌蚪大軍一起在水中搖擺！《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 101 },
  },
  "water-cycle": {
    en: { id: "ncORPosDrjI", title: "The Water Cycle | The Dr. Binocs Show | Learn Videos For Kids", channel: "Peekaboo Kidz", seconds: 188 },
    zh: { id: "hMvoFZUdtxM", title: "看見自然EP51：水循環", channel: "看見系列", seconds: 460 },
  },
  "lightning": {
    en: { id: "fEiVi9TB_RQ", title: "What Causes Thunder and Lightning? | Weather Science | SciShow Kids", channel: "SciShow Kids", seconds: 218 },
    zh: { id: "7MJKwCeBKKw", title: "雷雨 - 轟隆！小心雷雨對你放電", channel: "CWA氣象署", seconds: 172 },
  },
  "rainbow": {
    en: { id: "nCPPLhPTAIk", title: "How Is A Rainbow Formed | The Dr. Binocs Show | Learn Videos For Kids", channel: "Peekaboo Kidz", seconds: 213 },
    zh: { id: "kO2swEZSMzM", title: "彩虹怎麼做 FOLLOW ME, BANG! 【下課花路米 精選】", channel: "小公視", seconds: 213 },
  },
  "clouds": {
    en: { id: "yod3wMbFHUY", title: "Types Of Clouds - The Dr. Binocs Show | Best Learning Videos For Kids | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 254 },
    zh: { id: "LtnPXGUCBKg", title: "看見自然EP17：看雲預測天氣", channel: "看見系列", seconds: 464 },
  },
  "tornado": {
    en: { id: "-s3UwOq1P1E", title: "What is a Tornado? | Weather Science | SciShow Kids", channel: "SciShow Kids", seconds: 226 },
    zh: { id: "x4nhCo-H-ew", title: "101自然教室：認識龍捲風", channel: "國家地理雜誌 National Geographic Magazine", seconds: 185 },
  },
  "typhoon": {
    en: { id: "bikHUJh-WzY", title: "Discovering hurricanes: The science behind nature's epic storms explained | | CBC Kids News", channel: "CBC Kids News", seconds: 184 },
    zh: { id: "RT1RmMOuDSQ", title: "系列41_颱風的形成、路徑與颱風眼", channel: "CWA氣象署", seconds: 219 },
  },
  "t-rex": {
    en: { id: "Ztp1wvkVJk8", title: "Meet Tyrannosaurus rex 🦖 | The King of the Dinosaurs! | Meet the Dinosaurs | Little Fox", channel: "Little Fox - Kids Stories and Songs", seconds: 216 },
  },
  "triceratops": {
    en: { id: "L3Nv_uJ4sok", title: "Meet Triceratops🦕 | Dinosaurs with Three Amazing Horns & 800 Teeth | Meet the Dinosaurs | Little Fox", channel: "Little Fox - Kids Stories and Songs", seconds: 204 },
  },
  "fossils": {
    en: { id: "HubmDAQSo64", title: "What are Fossils? Science For Kids", channel: "National Science Foundation News", seconds: 155 },
  },
  "birds-are-dinosaurs": {
    en: { id: "syAwnjoLNV8", title: "It's a Bird! It's a Plane! It's a DINOSAUR!", channel: "SciShow Kids", seconds: 249 },
    zh: { id: "gMPLilH1QBI", title: "EP030 恐龍去哪裡了？很久以前有些小恐龍變成了鳥，現在的小鳥是恐龍的後代｜科普・注音字幕｜雞塊雞塊告訴我 第30集", channel: "跟著晃", seconds: 103 },
  },
  "dinosaur-extinction": {
    en: { id: "4ygKsG59tqY", title: "What Happened to the Dinosaurs? | CBC Kids", channel: "CBC Kids", seconds: 147 },
    zh: { id: "rIqlRPyRBRw", title: "101史前教室：恐龍《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 223 },
  },
  "heart": {
    en: { id: "-s5iCoCaofc", title: "Exploring the Heart - The Circulatory System! | AboutKidsHealth at The Hospital for Sick Children", channel: "AboutKidsHealth - The Hospital for Sick Children", seconds: 371 },
  },
  "bones": {
    en: { id: "i42FSNA9bAY", title: "How Your Bones and Skeleton Works", channel: "Nemours KidsHealth", seconds: 310 },
  },
  "teeth": {
    en: { id: "aOebfGGcjVw", title: "Why do We Brush Our Teeth? | Health for Kids | SciShow Kids", channel: "SciShow Kids", seconds: 258 },
    zh: { id: "qicIaFwOcjA", title: "🦌小梅&穿穿🐾第七集：現代牙仙子｜小公視 #幼兒生活 #情緒學習 #手繪美學", channel: "小公視", seconds: 395 },
  },
  "brain": {
    en: { id: "-nH4MRvO-10", title: "How Your Brain Works", channel: "Nemours KidsHealth", seconds: 222 },
  },
  "lungs": {
    en: { id: "0giiDDBJVQU", title: "How Your Lungs Work", channel: "Nemours KidsHealth", seconds: 321 },
  },
  "magnets": {
    zh: { id: "xeKM_aK3sCs", title: "【動手玩科學】浮在空中的「漂浮火箭」~一起來認識「磁鐵」跟「磁力」的奧祕！｜小行星樂樂TV", channel: "樂樂TV", seconds: 253 },
    en: { id: "yXCeuSiTOug", title: "Magnetism | The Dr. Binocs Show | Educational Videos For Kids", channel: "Peekaboo Kidz", seconds: 195 },
  },
  "light-shadow": {
    zh: { id: "66zuUszN6ac", title: "巧虎【知識小補帖】好玩的影子遊戲 #科學 #幼兒 #親子 #育兒 #卡通 #動畫", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 180 },
    en: { id: "lOIGOT88Aqc", title: "Shadow | The Dr. Binocs Show | Educational Videos For Kids", channel: "Peekaboo Kidz", seconds: 169 },
  },
  "sound": {
    zh: { id: "PF9yrxiQ3Hk", title: "【動手玩科學】呱呱呱的「鴨子口哨」~一起來認識「聲音」的奧祕｜小行星樂樂TV", channel: "樂樂TV", seconds: 249 },
    en: { id: "3-xKZKxXuu0", title: "What is Sound? | Physics for Kids | SciShow Kids", channel: "SciShow Kids", seconds: 237 },
  },
  "gravity": {
    zh: { id: "jrGVx4z9Aa0", title: "歐米天空EP10 科普小教室17│什麼是『萬有引力』呢？", channel: "小公視", seconds: 35 },
    en: { id: "suQDwZcnJdg", title: "Gravity | The Dr. Binocs Show | Learn Videos For Kids", channel: "Peekaboo Kidz", seconds: 182 },
  },
  "float-sink": {
    zh: { id: "w2FAXm7JDH8", title: "【動手玩科學】好玩的潛水艇，跟著奇奇、阿吉咕一起做「浮力」小實驗吧！｜小行星樂樂TV #好家在我在家", channel: "樂樂TV", seconds: 281 },
    en: { id: "eQuW8G2QV_Q", title: "Sink or Float?", channel: "SciShow Kids", seconds: 350 },
  },
  "electricity": {
    zh: { id: "6RAYKMPhi94", title: "巧虎【生活好習慣】不碰電線和插座 #安全 #育兒 #親子生活 #動畫 #卡通", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 157 },
    en: { id: "tp8IV6zPiac", title: "Electricity! ⚡ Electrical Safety with The Wiggles and Queensland Electrical Safety Office", channel: "The Wiggles", seconds: 128 },
  },
  "simple-machines": {
    zh: { id: "WmXxhXDNsa0", title: "吉娃斯科學小教室｜#18: 槓桿原理｜支點、施力點、抗力點｜兒童科普動畫（繁體中文版）", channel: "EngineTV 原金動畫", seconds: 171 },
    en: { id: "tk9iUjMEnaY", title: "What Are Simple Machines? | Types Of Simple Machines | The Dr Binocs Show | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 342 },
  },
  "heat": {
    zh: { id: "M-GSxj9E_Fs", title: "《歐米天空》科普小教室08｜為什麼會被燙到？黃金與石頭的差異", channel: "小公視", seconds: 26 },
    en: { id: "WuJ9dNFxj0Q", title: "The Zeroth Law of Thermodynamics with Examples | What is Thermal Equilibrium? | Dr. Binocs Show", channel: "Peekaboo Kidz", seconds: 402 },
  },
  "volcano": {
    zh: { id: "_ZIhK-9C6yQ", title: "【陽明山國家公園管理處】大屯火山的故事－3分鐘簡介", channel: "陽明山國家公園管理處INFO", seconds: 412 },
    en: { id: "K7Oq9_DU1Mc", title: "All About Volcanoes: How They Form, Eruptions & More!", channel: "SciShow Kids", seconds: 184 },
  },
  "earthquake": {
    zh: { id: "nQZzxl2GUag", title: "【地科小知識】東西跟地板怎麼搖來搖去的？為什麼會發生地震呢？｜小行星樂樂TV", channel: "樂樂TV", seconds: 135 },
    en: { id: "AArne-wh_Uc", title: "What Causes Earthquakes?", channel: "SciShow Kids", seconds: 226 },
  },
  "rocks": {
    en: { id: "CeuYx-AbZdo", title: "Types Of Rocks | The Dr. Binocs Show | Learn Videos For Kids", channel: "Peekaboo Kidz", seconds: 231 },
    zh: { id: "-0vI1loyqIU", title: "岩石歌 (沉積岩、火成岩、變質岩)", channel: "小萬柚子CCC科學教學頻道", seconds: 135 },
  },
  "mountains": {
    zh: { id: "XuKtzgJleXI", title: "線上玉山國家公園 │玉山國家公園│Yushan National Park", channel: "玉山國家公園管理處", seconds: 100 },
    en: { id: "Fd_XqYE2BWY", title: "Where Do Mountains Come From? | Geology for Kids", channel: "SciShow Kids", seconds: 231 },
  },
  "oceans-continents": {
    en: { id: "x7k7CeWDtWs", title: "Know Your Globe", channel: "SciShow Kids", seconds: 248 },
  },
  "inside-earth": {
    en: { id: "eXiVGEEPQ6c", title: "Structure Of The Earth | The Dr. Binocs Show | Educational Videos For Kids", channel: "Peekaboo Kidz", seconds: 193 },
    zh: { id: "UbhFnmdHLQo", title: "101科學教室：地球《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 207 },
  },
  "rivers": {
    en: { id: "y8ZefORto7k", title: "Rivers: Life of a River | Science Trek", channel: "Science Trek", seconds: 260 },
  },
  "north-pole": {
    en: { id: "WXtAGvcLxC4", title: "Winter at the North Pole! | Winter Science | SciShow Kids", channel: "SciShow Kids", seconds: 266 },
    zh: { id: "DNrbowKS-FE", title: "【國家小學堂】#3 北極文化 //北極冷還是南極冷呢？", channel: "HESS ABC", seconds: 241 },
  },
  "south-pole": {
    en: { id: "mzyIUsqd02s", title: "Antarctica: The Coldest Place on Earth! | SciShow Kids", channel: "SciShow Kids", seconds: 361 },
    zh: { id: "wmNqGmdk2Lo", title: "【國家小學堂】#21 南極文化 //企鵝不會怕冷嗎?", channel: "HESS ABC", seconds: 245 },
  },
  "glaciers": {
    en: { id: "PbYXiJsF5mw", title: "All About Glaciers for Kids: How Glaciers Form and Erode to Create Landforms - FreeSchool", channel: "Free School", seconds: 240 },
    zh: { id: "hZ23poUGgXk", title: "101氣候教室：冰河《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 244 },
  },
  "air-pressure": {
    en: { id: "1jZpKR3gpsw", title: "Air Pressure Marshmallow Experiment | Try This!", channel: "Nat Geo Kids", seconds: 100 },
    zh: { id: "a66h8ag4ydA", title: "水瓶倒立不漏水？│《科科學會了》把課本的「大氣壓力」變有趣！│LIS情境科學教材", channel: "LIS 情境科學教材", seconds: 134 },
  },
  "water-pressure": {
    en: { id: "7tiZHrgc8Vc", title: "The Deepest Part of the Ocean!", channel: "SciShow Kids", seconds: 255 },
    zh: { id: "jxe1b6OV1ME", title: "你看過潛到海底的洋芋片嗎？│《科科學會了》把課本的「水壓」變有趣！│LIS情境科學教材", channel: "LIS 情境科學教材", seconds: 133 },
  },
  "seasons": {
    en: { id: "b25g4nZTHvM", title: "Seasons and the Sun: Crash Course Kids 11.1", channel: "Crash Course Kids", seconds: 236 },
    zh: { id: "vsTt5HS8b2c", title: "晝夜交替與四季變化", channel: "臺灣南區氣象中心", seconds: 177 },
  },
  "elevator": {
    en: { id: "E_7DirZ3ZvA", title: "How does a Lift work? 🛗 Maddie's Do You Know 👩", channel: "Maddie's Do You Know?", seconds: 316 },
  },
  "rocket": {
    en: { id: "o2FFtPPM3iY", title: "How Do We Launch Things into Space?", channel: "NASA Space Place", seconds: 164 },
    zh: { id: "Ya10SN_Y3aA", title: "101科學教室：火箭《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 328 },
  },
  "easycard": {
    en: { id: "S7dWigI7Soc", title: "Why Tap-to-Pay Is Safer Than a Credit Card Swipe | WSJ Tech Behind", channel: "The Wall Street Journal", seconds: 413 },
    zh: { id: "-YxP6Ra3EBo", title: "悠遊卡「嗶」一下的 0.1 秒裡，發生了什麼？", channel: "這是什麼 - What are these?", seconds: 104 },
  },
  "tap-water": {
    en: { id: "4k5X49RYIuc", title: "The tale of the tap: where we get our water", channel: "Wessex Water", seconds: 297 },
    zh: { id: "hW5TOMXt_c4", title: "淨水魔法 探訪淨水場處理流程", channel: "台灣自來水公司", seconds: 255 },
  },
  "garbage-truck": {
    en: { id: "C9A6Vp7WRa8", title: "Garbage: Where Does My Garbage Go? | Science Trek", channel: "Science Trek", seconds: 234 },
    zh: { id: "juGowkP8RGo", title: "新聞超小號【 關鍵字：焚化爐】▸▸蓋在哪裡 燒些什麼 焚化爐使用指南 ｜小公視", channel: "小公視", seconds: 181 },
  },
  "airplane": {
    en: { id: "zKSNudPl9UI", title: "The Four Forces of Flight (How Things Fly Demonstration)", channel: "Smithsonian National Air and Space Museum", seconds: 303 },
    zh: { id: "DoAE7ShIuts", title: "為什麼飛機能在天上飛|飞机科普|科普故事|科普卡通|貓小帥", channel: "貓小帥 - 兒童故事 - 卡通動畫 - 睡前故事", seconds: 121 },
  },
  "fridge": {
    en: { id: "se1XZ8D_fCM", title: "Refrigerator - How Does It Work?", channel: "CuriosityShow", seconds: 365 },
    zh: { id: "GoyfXY0kH34", title: "電冰箱為什麼會冷？壓縮機制冷原理Cooling System", channel: "瘋狂家事KC", seconds: 150 },
  },
  "toilet": {
    en: { id: "C6HkmG4mpSU", title: "Where does toilet water go? - Behind the News", channel: "Behind the News", seconds: 286 },
    zh: { id: "DhXoSslZcb8", title: "臺灣吧下水道知識動畫影片廣告", channel: "內政部國土管理署", seconds: 149 },
  },
  "microwave": {
    en: { id: "lVu11WWrNbQ", title: "How Microwaves Work", channel: "National MagLab", seconds: 233 },
    zh: { id: "eXxT3OB7lUg", title: "公共電視 ─ 「流言追追追」微波爐的加熱原理", channel: "公視戲劇 PTS Drama", seconds: 79 },
  },
  // 廚房 (2026-12-27): Hank chose the recommended videos.
  "rice-cooker": {
    en: { id: "qfhc8tTU9C8", title: "How does a rice cooker work? 🍚", channel: "Exploded View TV", seconds: 96 },
    zh: { id: "E341hoWUji8", title: "【秒懂潮科技】電鍋內部大揭密！這個開關讓你秒變煮飯高手！", channel: "神腦國際 Senao Taiwan", seconds: 89 },
  },
  "induction-stove": {
    en: { id: "-9Ysj1ZJxGI", title: "How Induction Heats Your Pan", channel: "MinuteFood", seconds: 86 },
    zh: { id: "gLBOD7XKzrk", title: "電磁感應-電磁爐魔法", channel: "國立科學工藝博物館科學學習中心", seconds: 95 },
  },
  "thermos": {
    en: { id: "0i1bvpu0xW0", title: "How does a Thermos Flask work?", channel: "Fun Kids Learn", seconds: 211 },
    zh: { id: "uFtDIHup--w", title: "強瘋來習-物理化學05-保溫瓶.mp4", channel: "廖家立", seconds: 320 },
  },
  "pressure-cooker": {
    en: { id: "TWV3FbgPPXo", title: "How does a Pressure Cooker Work? - Science for Kids | Educational Videos by Mocomi Kids", channel: "MocomiKids", seconds: 191 },
    zh: { id: "262GnG2ervo", title: "科學動畫_壓力鍋", channel: "趣昧一籮筐", seconds: 206 },
  },
  "air-fryer": {
    en: { id: "AASP4P5vRAA", title: "How air fryers REALLY work", channel: "MinuteFood", seconds: 328 },
  },
  "kitchen-knife": {
    en: { id: "LAAwZird80k", title: "What is a Wedge? (With Narration) Simple Machines | Science for Kids | Educational Videos by Mocomi", channel: "MocomiKids", seconds: 84 },
    zh: { id: "74Hu7SmWBIk", title: "3-8 簡單機械", channel: "均一教育平台 Junyi Academy", seconds: 559 },
  },
  "traffic-light": {
    en: { id: "nWY7ZcOjGXc", title: "How do traffic lights work? (Are We There Yet: Guide to Roads)", channel: "Fun Kids Learn", seconds: 231 },
    zh: { id: "G9jRsA3Bvao", title: "紅綠燈的秒數是誰決定的？", channel: "這是什麼 - What are these?", seconds: 238 },
  },
  "phone-call": {
    en: { id: "ulGzeKOL5Y8", title: "The Fixies English - How Does a Mobile Phone Work? | Videos For Kids", channel: "The Fixies", seconds: 61 },
  },
  "escalator": {
    en: { id: "1jfNIBtfWDY", title: "How does an Escalator work?", channel: "Jared Owen", seconds: 299 },
  },
  "utility-pipes": {
    en: { id: "6HYpM4sC-C4", title: "PUBLIC UTILITIES | Educational Videos for Kids", channel: "Happy Learning English", seconds: 268 },
    zh: { id: "uAZxOiYhVPI", title: "3D地下管線透視動畫", channel: "台南視野", seconds: 136 },
  },
  "subway-tunnel": {
    en: { id: "l-Ap4P3Phm0", title: "Building tunnels: Crossrail and more! (Britain's Digital Railways)", channel: "Fun Kids Learn", seconds: 258 },
    zh: { id: "IQ2NTS5w8a8", title: "【樂樂的桃捷尋奇2】怪獸名叫潛盾機｜認識交通工具｜潛盾機｜土木工程｜兒童頻道｜樂樂TV", channel: "樂樂TV", seconds: 541 },
  },
  "parking-tower": {
    en: { id: "voYdl7IFZsM", title: "I climbed inside a giant robotic parking garage", channel: "Tom Scott", seconds: 275 },
  },
  "reservoir": {
    en: { id: "q5DZcEl2zCw", title: "What is a dam? - Icon Water Education Videos", channel: "Icon Water", seconds: 101 },
    zh: { id: "7hg9usbjwGM", title: "MK02 為什麼要蓋水庫", channel: "教育部 防災教育資訊網", seconds: 250 },
  },
  "saturn-rings": {
    en: { id: "BxY8v4lNltM", title: "Explore Saturn's Rings | Astronomy for Kids", channel: "SciShow Kids", seconds: 219 },
  },
  "solar-eclipse": {
    en: { id: "hyf5JF_VxwM", title: "What Is a Solar Eclipse?", channel: "NASA Space Place", seconds: 126 },
    zh: { id: "3I5HAR9sa58", title: "吉娃斯科學小教室｜#31 : 日食的原理｜日全食、日環食、日偏食｜兒童科普動畫（繁體中文版）", channel: "EngineTV 原金動畫", seconds: 151 },
  },
  "comets": {
    en: { id: "02wrLS-ue1Q", title: "Comets and Asteroids!", channel: "SciShow Kids", seconds: 241 },
    zh: { id: "e-ndAUcAXVY", title: "動畫-彗星(搭配CH5)", channel: "龍騰普高地球科學", seconds: 120 },
  },
  "space-telescopes": {
    en: { id: "MqrcuWOKeno", title: "How Hubble Works | Spaced Out | Nat Geo Kids", channel: "Nat Geo Kids", seconds: 215 },
    zh: { id: "Fmufx6knLuI", title: "［地球科學課］宇宙之眼韋伯太空望遠鏡", channel: "有夠好。就是要讓你懂", seconds: 279 },
  },
  "waves": {
    en: { id: "V2yO8biphSo", title: "What Are Waves? | Science at the Beach! | SciShow Kids", channel: "SciShow Kids", seconds: 316 },
    zh: { id: "glfQW7fIveA", title: "海浪成因", channel: "臺灣南區氣象中心", seconds: 88 },
  },
  "space-food": {
    en: { id: "AZx0RIV0wss", title: "Chris Hadfield's Space Kitchen", channel: "Canadian Space Agency", seconds: 147 },
  },
  // 2026-12-26: the four topics inside the space station. Lengths are from the CSA's own pages for the same videos.
  "space-sleep": {
    en: { id: "UyFYgeE32f0", title: "Sleeping in Space", channel: "Canadian Space Agency", seconds: 163 },
  },
  "space-toilet": {
    en: { id: "0RZ9y4mCJm4", title: "The Space station water recycling system presented by David Saint-Jacques", channel: "Canadian Space Agency", seconds: 40 },
  },
  "space-exercise": {
    en: { id: "YL_7SATIW-Q", title: "Physical activity in space", channel: "Canadian Space Agency", seconds: 124 },
  },
  "spacesuit": {
    en: { id: "s-w3HSqzHro", title: "David Saint-Jacques explains how a spacesuit works", channel: "Canadian Space Agency", seconds: 113 },
  },
  // 2026-12-27: the length is from the CSA's own page for the same video (video/17858, PT3M11S).
  "space-clean": {
    en: { id: "3bCoGC532p8", title: "Chris Hadfield Brushes his Teeth in Space", channel: "Canadian Space Agency", seconds: 191 },
  },
  // 2026-12-27: Hank chose a science-centre video, as NASA, CSA and ESA have none on this. Checked with oEmbed; length from the watch page.
  "space-writing": {
    en: { id: "XecbrPaI3Rw", title: "The Myth of the Space Pen", channel: "National Space Centre", seconds: 112 },
  },
  "mars-rover": {
    en: { id: "_hN4XdS7NMY", title: "Mars in a Minute: How Do Rovers Drive on Mars?", channel: "NASA Jet Propulsion Laboratory", seconds: 60 },
  },
  "reusable-rocket": {
    en: { id: "bvim4rsNHkQ", title: "How Not to Land an Orbital Rocket Booster", channel: "SpaceX", seconds: 129 },
    zh: { id: "HFRCJq0sQW8", title: "火箭回收是怎麼做到的？SpaceX 讓火箭自己飛回來｜兒童科普・親子報報 第 1 期", channel: "賴先生", seconds: 501 },
  },
  "sound-on-mars": {
    en: { id: "GHenFGnixzU", title: "NASA's Perseverance Rover Captures the Sounds of Mars", channel: "NASA Jet Propulsion Laboratory", seconds: 196 },
  },
  "aurora": {
    en: { id: "PgIKsuZ3RZU", title: "What Is an Aurora?", channel: "NASA Space Place", seconds: 179 },
  },
  "pterosaurs": {
    en: { id: "muWYY9qMM1A", title: "Why Isn't Pterodactyl a Dinosaur?", channel: "American Museum of Natural History", seconds: 155 },
  },
  "fly-eyes": {
    en: { id: "iBZgkGUD224", title: "How Do Insect Eyes Work? | Compound Eyes | Amazing Animal Senses | SciShow Kids", channel: "SciShow Kids", seconds: 291 },
  },
  "green-sahara": {
    en: { id: "asTtoixY6NY", title: "The Sahara Desert Used to be....Green?!", channel: "OER Project", seconds: 446 },
  },
  "sleep": {
    en: { id: "_aAmaCeq9v4", title: "Why Do We Need Sleep?", channel: "SciShow Kids", seconds: 213 },
    zh: { id: "JAPoYGdks5A", title: "美好的生活從睡覺開始─正視睡眠的重要性(學齡孩童篇)", channel: "CRC親職教育", seconds: 248 },
  },
  "blinking": {
    en: { id: "wcB40K2PEws", title: "Why Do We Blink?", channel: "SciShow Kids", seconds: 182 },
    zh: { id: "YOK7yj6vlVI", title: "世界真奇妙S2【12-Q2：為什麼我們會眨眼睛呢？】為什麼？為甚麼？WHY？｜孩子的疑問｜Q&A｜學習新知長知識｜教育問答｜第二季 第12集 題目02【親子台｜官方HD短版】momokids", channel: "momokids親子台", seconds: 102 },
  },
  "pump": {
    en: { id: "ccQWqkGtRks", title: "THIS IS HOW A WATER PUMP WORKS - Maddie's Do You Know? 👩", channel: "Maddie's Do You Know?", seconds: 110 },
    zh: { id: "MGjyY6oJ3Pw", title: "Home water system居家水系統（水表，水塔，液位浮球開關、抽水馬達及液面控制器，雙水塔連通管原理）介紹-柯t生活科技教室", channel: "柯尚彬", seconds: 217 },
  },
"p-trap": {
    en: { id: "zGofkKOP2SU", title: "How Do P-Traps Work? | Spec. Sense", channel: "AMRE Supply", seconds: 144 },
  },
"garbage-compactor": {
    en: { id: "wRWSU75W1_Q", title: "How a Garbage Truck Works", channel: "Homewood Disposal", seconds: 232 },
    zh: { id: "SSlajycCOmc", title: "03 垃圾車進出有學問", channel: "林韡紘", seconds: 116 },
  },
"railway": {
    en: { id: "aCsSc0TeLsY", title: "Everything you need to know about railway track! (Britain's Digital Railways)", channel: "Fun Kids Learn", seconds: 223 },
    zh: { id: "9Xf4cidW7hg", title: "科普小學堂－火車沒有方向盤", channel: "臺灣鐵路 影音專區", seconds: 235 },
  },
  "high-speed-rail": {
    en: { id: "oL-AOAOSTFw", title: "How Japan’s High-Speed Bullet Train Works | Rise Of The Machines", channel: "Quest TV", seconds: 473 },
    zh: { id: "R-EwfRzjZBA", title: "【YOYO小博士】｜為什麼高鐵比火車快？", channel: "YOYOTV", seconds: 288 },
  },
  "wind": {
    en: { id: "oHUVxkx8QRo", title: "Where Does Wind Come From? | The Science of Flying | SciShow Kids", channel: "SciShow Kids", seconds: 319 },
    zh: { id: "mFBS3py1ZMI", title: "【科學人來瘋實驗系列】讓我們來認識風的形成", channel: "小牛頓愛科學", seconds: 180 },
  },
  "fog": {
    en: { id: "kSlq08dm89I", title: "Where Does Fog Come From? | Weather Science | SciShow Kids", channel: "SciShow Kids", seconds: 233 },
    zh: { id: "EW67jxamqh8", title: "氣象局影音白板--霧短片", channel: "CWA氣象署", seconds: 153 },
  },
  "hail": {
    en: { id: "UIJ1PrQOyLM", title: "What is hail, and how does it happen? | CBC Kids News", channel: "CBC Kids News", seconds: 147 },
    zh: { id: "zuYxbZs1xmY", title: "為什麼會有冰雹？｜小行星樂樂TV【天氣小知識】", channel: "樂樂TV", seconds: 172 },
  },
  // Three of the four weather topics added 2026-12-27, each from the page's own publisher (NASA, NASA Space Place, NOAA),
  // checked with oEmbed only; the length is read from the publisher's own MP4 of the same video. 大陸冷氣團 has none yet.
  // 2026-12-27: Hank approved both. Checked with oEmbed; lengths from each video's watch page. The zh one is the CWA's own, linked from its 氣候百問.
  "cold-air-mass": {
    en: { id: "kvk-hBFnBTI", title: "What are air masses?", channel: "Met Office - UK Weather", seconds: 276 },
    zh: { id: "_j976P4TpG8", title: "氣象局影音白板--氣團短片", channel: "CWA氣象署", seconds: 105 },
  },
  "raindrop-shape": {
    en: { id: "46otS0Wjz-E", title: "NASA | Anatomy of a Raindrop", channel: "NASA Goddard", seconds: 170 },
  },
  "sky-color": {
    en: { id: "ehUIlhKhzDA", title: "Why Is the Sky Blue?", channel: "NASA Space Place", seconds: 168 },
  },
  "cloud-types": {
    en: { id: "JIkEMBiT6hQ", title: "What Are the Different Types of Clouds?", channel: "NOAA SciJinks", seconds: 176 },
  },
  "snowflake": {
    en: { id: "-M48RfaWcWA", title: "Where Do Snowflakes Come From? | Weather Science | SciShow Kids", channel: "SciShow Kids", seconds: 221 },
    zh: { id: "L91__KB3eSY", title: "下雪為什麼要低溫？下雪和雨的關係是什麼？臺灣哪裡看得到雪景？｜小行星樂樂TV【天氣小知識】", channel: "樂樂TV", seconds: 181 },
  },
  "black-bear": {
    en: { id: "7qp2PCF0yeE", title: "Facts About Moon Bears: Celebrate International Moon Bear Day!", channel: "Wildlife SOS", seconds: 109 },
    zh: { id: "eWUD_skWb98", title: "臺灣黑熊研究與保育之路－保育成果 《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 156 },
  },
  "leopard-cat": {
    en: { id: "JzBfhebDFKE", title: "Rewilding Taiwan's Endangered Leopard Cat | TaiwanPlus News", channel: "TaiwanPlus News", seconds: 96 },
    zh: { id: "HVZ6opCEu0w", title: "【臺灣石虎的小祕密】石虎是誰？跟貓咪有什麼不一樣？兒童科普睡前故事 EP.2｜附30秒石虎帶動跳兒歌！3-6歲兒童故事、動物小百科", channel: "故事列車 Story Train", seconds: 288 },
  },
  "giraffe": {
    en: { id: "M1tKDmVB674", title: "San Diego Zoo Kids - Giraffe", channel: "San Diego Zoo Safari Park", seconds: 124 },
    zh: { id: "cMmJU1nbTVQ", title: "巧虎【知識小補帖】長頸鹿", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 331 },
  },
  "weddell-seal": {
    en: { id: "1ERtNCWFcRE", title: "Weddell Seals: Antarctica's Permanent Resident | Snow Animals | BBC Earth Kids", channel: "BBC Earth Kids", seconds: 192 },
  },
  "krill": {
    en: { id: "QruXk_u5eDs", title: "Life of Krill", channel: "@AusAntarctic", seconds: 116 },
  },
  // 2026-12-29: chosen from title, channel and description (oEmbed 200, family-safe, embeddable). Later that day the
  // leaf-color and round-earth en videos were swapped after reading their full transcripts (Hank's V1, V2).
  "giant-panda": {
    en: { id: "yxY6Rju7YZ0", title: "Life Of Panda - The Dr. Binocs Show | Best Learning Videos For Kids | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 307 },
    zh: { id: "nlmcaTLFlvY", title: "101動物教室：大貓熊兩三事《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 267 },
  },
  "red-kangaroo": {
    en: { id: "4s0Ewd3pG4s", title: "Why Do Kangaroos Have Pouches? | Animal Science for Kids", channel: "SciShow Kids", seconds: 224 },
    zh: { id: "vmLbbCRJjfQ", title: "袋鼠知多少？《國家地理》雜誌", channel: "國家地理雜誌 National Geographic Magazine", seconds: 192 },
  },
  // Koala zh: the 國家地理 video was dropped in review (2026-12-29): it ends with a forest fire and an injured koala.
  "koala": {
    en: { id: "vB6QfskliAg", title: "Baby Koalas at the San Diego Zoo", channel: "San Diego Zoo Kids", seconds: 74 },
  },
  "stomach": {
    en: { id: "VwrsL-lCZYo", title: "How the Digestive System Works", channel: "Nemours KidsHealth", seconds: 308 },
    zh: { id: "bkBqAsejofg", title: "2024年9月號成長版【自然大發現】消化", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 252 },
  },
  "muscles": {
    en: { id: "f_F5UwtdPOc", title: "How Your Muscles Work", channel: "Nemours KidsHealth", seconds: 348 },
    zh: { id: "kpv5H7Uvjlw", title: "舉起水壺，肌肉是推還是拉？認識肌肉｜好奇有理 第四季 EP02", channel: "好奇有理", seconds: 276 },
  },
  "ears": {
    en: { id: "HMXoHKwWmU8", title: "How Your Ears Work", channel: "Nemours KidsHealth", seconds: 308 },
    zh: { id: "EBdZvF86ihI", title: "兒童聽力保健動畫 3 聲音的旅行", channel: "婦聯聽覺健康基金會", seconds: 191 },
  },
  "blood": {
    en: { id: "_cD4TcgKaLg", title: "Don't Miss A Beat: All About Blood", channel: "Children's National", seconds: 222 },
    zh: { id: "I4vY9TOBkLs", title: "2024年12月號學習版【不可思議的大發現】血液的祕密", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 379 },
  },
  "skin": {
    en: { id: "aMGgCxUyXT8", title: "How Your Skin Works", channel: "Nemours KidsHealth", seconds: 388 },
    zh: { id: "2z_s2ZXPvAs", title: "【＃未來小學堂】皮膚好神奇！為什麼我們的皮膚長得這樣？｜未來兒童｜未來親子TV", channel: "未來親子TV", seconds: 626 },
  },
  "hair": {
    en: { id: "jWPuYog0pXg", title: "How Your Hair Works", channel: "Nemours KidsHealth", seconds: 311 },
    zh: { id: "fFjPodWMN4k", title: "剪頭髮、剪指甲，為什麼不會痛？｜星可跟卡勒・今晚三個為什麼 #17-2", channel: "星可與卡勒的三個為什麼", seconds: 251 },
  },
  "skin-color": {
    en: { id: "Dk_HYAiS26I", title: "Wondering About Skin Color", channel: "Sesame Workshop", seconds: 188 },
    zh: { id: "D39MY8yzJqw", title: "皮肤颜色为什么会不一样？ | 朱妮托尼兒歌 | 黑色素 | 人体小奥秘 | Kids Song in Chinese | 兒歌童謠 | 卡通動畫 | 朱妮托尼童話故事 | JunyTony", channel: "朱妮托尼 中文 - 儿歌童话", seconds: 205 },
  },
  "stronger": {
    en: { id: "lSuekPtI_Kc", title: "PHYSICAL EXERCISE for Children 🏃‍♂️ Benefits of SPORTS for Children 🏋️ Physical Education", channel: "Smile and Learn - English", seconds: 335 },
    zh: { id: "iTvuMXWPpzs", title: "「我的餐盤」均衡飲食_兒童篇", channel: "衛生福利部國民健康署", seconds: 75 },
  },
  "nails": {
    en: { id: "r5lQEjXaMCw", title: "How Your Nails Work", channel: "Nemours KidsHealth", seconds: 278 },
    zh: { id: "WT-ykAvbE8Q", title: "【身體小知識】指甲為什麼會長長？｜小行星樂樂TV", channel: "樂樂TV", seconds: 111 },
  },
  "tall-building": {
    en: { id: "TXRsmRRh3po", title: "How do sky scrapers work? - Lonely Planet Kids", channel: "Lonely Planet", seconds: 158 },
    zh: { id: "FwhCVa9r2VY", title: "大樓為什麼不會倒？塔吊怎麼下來？蓋大樓大揭密｜生活工場 EP8", channel: "Everyday Factory", seconds: 251 },
  },
  "bridge": {
    en: { id: "oVOnRPefcno", title: "What Makes Bridges So Strong? | Engineering for Kids | STEAM | SciShow Kids", channel: "SciShow Kids", seconds: 225 },
    zh: { id: "VxhJyxYhC0k", title: "【#未來小學堂】橋，是怎麼蓋的？有什麼厲害的地方？｜未來兒童｜未來親子TV", channel: "未來親子TV", seconds: 603 },
  },
  // 2026-12-27: Hank chose the recommended video in each language. Title and channel from oEmbed; length from the watch page.
  "beam-bridge": {
    en: { id: "ryCG34-eWrw", title: "Bridges and Beams for Kids | Beam, Truss, Arch and Suspension | MeerkatSkool", channel: "MeerkatSkool", seconds: 128 },
    zh: { id: "3DEfI5POAfo", title: "台灣高鐵 350 公里，為什麼七成以上都不是蓋在地上？｜架梁機一跨一跨架上去", channel: "好奇心研究所", seconds: 532 },
  },
  "arch-bridge": {
    en: { id: "Ac6iqzSuTwQ", title: "Arch Bridges", channel: "Builder Bunch", seconds: 73 },
    zh: { id: "ADBwRLjDZxw", title: "潮汐工法 關渡大橋的傲人絕技", channel: "國家檔案館 National Archives", seconds: 41 },
  },
  "suspension-bridge": {
    en: { id: "WKphjf3VZhA", title: "The Golden Gate Bridge for Kids: Famous Landmarks for Children - FreeSchool", channel: "Free School", seconds: 223 },
    zh: { id: "yeyVnxXxvmo", title: "現在隨處可見的吊橋可是超精細的工程，初代吊橋幾乎禁不起任何分和氣流？【偉大發明巡禮】", channel: "國家地理 National Geographic TW", seconds: 332 },
  },
  "cable-stayed-bridge": {
    en: { id: "5htfC6q4cyg", title: "Cable-stayed bridges: how they works and how they are built?", channel: "Best Civil", seconds: 61 },
    zh: { id: "E6u7qTghlzE", title: "【橋梁科學】斜張橋模型｜認識斜張橋的特色與分類｜cable-stayed bridge｜Science Experiments for School｜科學實驗教材", channel: "繁星育成科學實驗室", seconds: 456 },
  },
  "truss-bridge": {
    en: { id: "ghEndv58Mb8", title: "Why Truss Bridges Use Triangles | Science for Kids | Curiosity Cubed Ep. 1", channel: "Curiosity Cubed", seconds: 304 },
    zh: { id: "1HGWk06xrEw", title: "一分鐘說結構 part 1 不是三角形就叫桁架！", channel: "吏宸物理", seconds: 45 },
  },
  "cantilever-bridge": {
    en: { id: "hfgP7abObZ4", title: "How do Cantilevers Work? Civil Engineering for kids", channel: "Technovation", seconds: 195 },
    zh: { id: "JCZn0gPNapA", title: "103 08 26 台中捷運懸臂工法", channel: "Sunshine Guo", seconds: 216 },
  },
  "movable-bridge": {
    en: { id: "Bl3akjUfM3U", title: "Tower Bridge London Opening and Closing", channel: "London Toolkit", seconds: 190 },
    zh: { id: "SP-llGIaPt0", title: "壯觀！40秒看完高雄的大港橋旋轉，用iPhone 13 Pro縮時錄影 Rotation of Kaohsiung Great Harbor Bridge in Taiwan", channel: "柏儒Sean", seconds: 39 },
  },
  "crane": {
    en: { id: "PAvG2GeNQo8", title: "How do Cranes work? 🏗️ Maddie's Do You Know? 👩", channel: "Maddie's Do You Know?", seconds: 187 },
    zh: { id: "hEFbRMdGvpY", title: "百米高的塔吊，是怎么組裝并工作的？3D動畫帶你一次看懂", channel: "科学早班机", seconds: 209 },
  },
  // 蓋房子 (2026-12-27): Hank chose the recommended videos.
  "excavator": {
    en: { id: "VUFxICECdBE", title: "Maddie explains how diggers work! | CBeebies", channel: "CBeebies", seconds: 115 },
    zh: { id: "t5u_61mkEVA", title: "【認識常見的工程車Let’s Learn About Common Construction Vehicles】中英字幕｜台灣發音｜學中文｜挖土機｜傾卸卡車｜攪拌車｜泵送車｜吊車｜堆高機｜壓路機", channel: "鹿鹿TV", seconds: 501 },
  },
  "dump-truck": {
    en: { id: "dI5iJCYTCZA", title: "What Does a Dump Truck Do? 🚧 | John Deere Kids", channel: "John Deere Kids", seconds: 477 },
  },
  "concrete-mixer": {
    en: { id: "SJBKJRVehMA", title: "Concrete Mixer Trucks For Kids | Gecko's Real Vehicles | Construction Trucks For Children", channel: "Toddler Fun Learning", seconds: 365 },
  },
  "concrete": {
    en: { id: "4PND-KnHF-I", title: "How is Concrete made? 🛣 Maddie's Do You Know 👩", channel: "Maddie's Do You Know?", seconds: 346 },
  },
  "site-fence": {
    en: { id: "eLMiX498ZFs", title: "Don't Play on Construction Sites | Safety Tips | Police Cartoon | Kids Cartoon | Sheriff Labrador", channel: "Sheriff Labrador - Kids Cartoon", seconds: 339 },
    zh: { id: "BlIuQEUhro4", title: "POLI安全小將 | #23.工地安全須知", channel: "Robocar POLI TV", seconds: 318 },
  },
  "bulldozer": {
    en: { id: "GJfclnO6bgQ", title: "What Does a Dozer Do? 🚜 | John Deere Kids", channel: "John Deere Kids", seconds: 317 },
  },
  "pile-driver": { // Hank, 2026-12-27: no children's video exists; use the best one anyway
    en: { id: "OzIZ_BGJqMo", title: "How Does a Diesel Pile Driver Work?", channel: "Proto Craft", seconds: 99 },
  },
  "road-roller": {
    en: { id: "rHymjhn5m94", title: "Road Roller for Children | Truck Tunes for Kids | Twenty Trucks Channel", channel: "twentytrucks", seconds: 187 },
  },
  "eyes": {
    en: { id: "syaQgmxb5i0", title: "How Your Eyes Work", channel: "Nemours KidsHealth", seconds: 309 },
    zh: { id: "nIkSEqRaf9c", title: "關燈後，你的瞳孔偷偷變大了！所以過一陣子就看得到｜星可跟卡勒", channel: "星可與卡勒的三個為什麼", seconds: 291 },
  },
  "nose": {
    en: { id: "hzOSzX_HXE4", title: "How Your Nose Works", channel: "Nemours KidsHealth", seconds: 262 },
    zh: { id: "ux9YAHuNeK4", title: "吉娃斯科學小教室｜#28 : 味覺與嗅覺｜味覺、嗅覺、味蕾、嗅覺細胞｜兒童科普動畫（繁體中文版）", channel: "EngineTV 原金動畫", seconds: 113 },
  },
  "tongue": {
    en: { id: "C4rdqXXzPGU", title: "Your Tongue: The Taste-Maker!", channel: "SciShow Kids", seconds: 232 },
    zh: { id: "ux9YAHuNeK4", title: "吉娃斯科學小教室｜#28 : 味覺與嗅覺", channel: "EngineTV 原金動畫", seconds: 114 },
  },
  "voice": {
    en: { id: "ibJ2xmSJuHQ", title: "How Do We Sing?", channel: "SciShow Kids", seconds: 266 },
    zh: { id: "4qauQYEZzvY", title: "EP025 聲音是怎麼來的？東西抖一抖，抖到耳朵，就聽到聲音｜科普・注音字幕｜雞塊雞塊告訴我 第25集", channel: "跟著晃", seconds: 85 },
  },
  "yawn": {
    en: { id: "3jmp5yF5rYM", title: "Why Do We Yawn?", channel: "SciShow Kids", seconds: 199 },
  },
  "germs": {
    en: { id: "XntinCBEC9U", title: "How Do Soap and Water Make Us Clean? | Chemistry for Kids", channel: "SciShow Kids", seconds: 207 },
    zh: { id: "BXZrW1aGdOQ", title: "【洗手歌故事版】正確洗手5步驟、7口訣，趕走壞細菌｜小行星樂樂TV", channel: "樂樂TV", seconds: 147 },
  },
  "immune": {
    en: { id: "24IYt5Z3eC4", title: "How Your Immune System Works", channel: "Nemours KidsHealth", seconds: 445 },
    zh: { id: "xfMd7Sqj24Y", title: "細菌 VS 白血球  ⚔️ 認識身體 👶 碰碰狐 身體兒歌 | 台灣配音 中文兒歌 童謠 | 鯊魚寶寶 Baby Shark Pinkfong!", channel: "碰碰狐 鯊魚寶寶 (兒童兒歌・故事)", seconds: 88 },
  },
  "scab": {
    en: { id: "cLEdznnTT8s", title: "How Do Cuts Heal?", channel: "SciShow Kids", seconds: 187 },
  },
  "sneeze": {
    en: { id: "zVmzQuxlfw8", title: "All About Sneezes!", channel: "SciShow Kids", seconds: 215 },
    zh: { id: "ycTxthAZe9o", title: "2024年11月號幼幼版【我最有禮貌】我會擦鼻涕遮口鼻", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 100 },
  },
  "fart": {
    en: { id: "gt5I7Igzm8A", title: "Why do we fart? - Operation Ouch! on CBBC", channel: "CBBC Epic Facts", seconds: 88 },
    zh: { id: "7E696PJFagc", title: "巧連智【生活中的為什麼】為什麼會放屁？", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 255 },
  },
  "water-body": {
    en: { id: "31F0laJjyy8", title: "Why Do We Drink Water? | Importance Of Water | Stay Hydrated | The Dr Binocs Show | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 369 },
    zh: { id: "6jiz-0zIEbg", title: "巧連智【生活中的為什麼】為什麼要喝水？", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 376 },
  },
  "sweat": {
    en: { id: "c2_aN98p0RM", title: "Why Do We Sweat? | Sports Science | SciShow Kids", channel: "SciShow Kids", seconds: 244 },
    zh: { id: "ExS0pYIB1DE", title: "魔鏡魔鏡 甜甜仙子 EP30【為什麼會流汗？｜幫助代謝身體廢物，維持正常體溫】歡樂谷S11｜學習正確觀念｜學齡幼兒【親子台｜官方HD】momokids", channel: "momokids親子台", seconds: 205 },
  },
  "goosebumps": {
    en: { id: "KD78ZlViWt4", title: "Why Do We Get Goosebumps? | SciShow Kids", channel: "SciShow Kids", seconds: 186 },
    zh: { id: "jEj7a6gMAAM", title: "巧連智【生活中的為什麼】為什麼會起雞皮疙瘩？  #育兒 #卡通 #親子 #動畫", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 186 },
  },
  "hiccups": {
    en: { id: "9e5lcQycf2M", title: "Why Do We Get Hiccups? | Body Science for Kids | SciShow Kids", channel: "SciShow Kids", seconds: 181 },
  },
  "kidneys": {
    en: { id: "2_7Q1xQ-NWU", title: "How the Urinary System Works", channel: "Nemours KidsHealth", seconds: 314 },
    zh: { id: "N2ei-311L2E", title: "為什麼會尿尿?｜兒童節目｜小行星樂樂TV【身體小知識】", channel: "樂樂TV", seconds: 183 },
  },
  "nerves": {
    en: { id: "uua0H1EMF6k", title: "What's Your Funny Bone?", channel: "SciShow Kids", seconds: 240 },
  },
  "joints": {
    en: { id: "j918PoWWaB0", title: "How Do Our Bodies Move?", channel: "SciShow Kids", seconds: 215 },
  },
  "growing": {
    en: { id: "GXF8EkmnrJo", title: "Why Do We Stop Growing? The Dr. Binocs Show", channel: "Peekaboo Kidz", seconds: 333 },
  },
  "fingerprints": {
    en: { id: "cZKGpg_fttw", title: "See Your Own Fingerprints!", channel: "SciShow Kids", seconds: 222 },
  },
  "belly-button": {
    en: { id: "ZaBt8AtG3do", title: "Why Do We Have Belly Buttons?", channel: "SciShow Kids", seconds: 176 },
    zh: { id: "PZEuKi0hftQ", title: "【身體小知識】為什麼有肚臍？肚臍是怎麼來的呢？｜小行星樂樂TV", channel: "樂樂TV", seconds: 151 },
  },
  "numb": {
    en: { id: "EMZDZHrhbxs", title: "Why Is My Leg Asleep?", channel: "SciShow Kids", seconds: 201 },
  },
  // 2026-12-29: the top-10 list and the new plants world, awaiting Hank's look. Each was checked with oEmbed
  // (200, family-safe, embeddable); lengths from the watch page; every en transcript was read end to end.
  // The zh ones had no transcript to read, so they were chosen from title, channel and description.
  "seed-sprout": {
    en: { id: "tkFPyue5X3Q", title: "How Does A Seed Become A Plant? | Backyard Science | SciShow Kids", channel: "SciShow Kids", seconds: 227 },
  },
  "photosynthesis": {
    en: { id: "XCzFE0SB2N4", title: "Photosynthesis for Kids - Introduction to Photosynthesis for Children: FreeSchool", channel: "Free School", seconds: 290 },
    zh: { id: "lUobDkRJ0bA", title: "【生物小知識】葉子為什麼是綠色的？ #葉子 #葉綠素｜小行星樂樂TV", channel: "樂樂TV", seconds: 125 },
  },
  "roots-water": {
    en: { id: "KIug9Foou3s", title: "The Color-Changing Celery Experiment!", channel: "SciShow Kids", seconds: 253 },
  },
  "flowers-bees": {
    en: { id: "txv2k7OoY7U", title: "Like Fruit? Thank a Bee!", channel: "SciShow Kids", seconds: 226 },
  },
  "seeds-travel": {
    en: { id: "WqgVks9NViQ", title: "How Do Plant Seeds Travel? | Spring is Here! | SciShow Kids", channel: "SciShow Kids", seconds: 346 },
  },
  "touch-me-not": {
    en: { id: "ULa60DWu66U", title: "Sparks of Science! Meet the Moving Plant, Mimosa Pudica", channel: "Museum of Science", seconds: 76 },
    zh: { id: "PsrwUJjQ4Gk", title: "世界真奇妙S3【03-Q3：為什麼含羞草一碰就會縮起來？】momokids", channel: "momokids親子台", seconds: 112 },
  },
  "leaf-color": {
    // 2026-12-29 (Hank's V1): swapped from Xk4-6II8l5Q, which says red was in the leaf all along. This one says
    // yellow and orange hide under the green, and some trees make red and purple in autumn, as our fact 3 does.
    en: { id: "dN0rdptUfas", title: "How Do Leaves Change Color in Fall?", channel: "Homeschool Pop", seconds: 161 },
  },
  "tree-rings": {
    en: { id: "MwNJC-IRgPE", title: "Life as a Tree!", channel: "SciShow Kids", seconds: 331 },
  },
  "bird-flight": {
    en: { id: "cgO07y9JIIE", title: "How Birds Fly? - The Dr. Binocs Show | Best Learning Videos For Kids | Peekaboo Kidz", channel: "Peekaboo Kidz", seconds: 304 },
  },
  "food-chain": {
    en: { id: "MuKs9o1s8h8", title: "Fabulous Food Chains: Crash Course Kids #7.1", channel: "Crash Course Kids", seconds: 205 },
  },
  "camouflage": {
    en: { id: "YOIRci0CKzg", title: "Camouflage: Animal Hide & Seek", channel: "SciShow Kids", seconds: 266 },
    zh: { id: "ErUThL_E_ds", title: "38 昆蟲的保命絕招", channel: "均一教育平台 Junyi Academy", seconds: 184 },
  },
  "alien-life": {
    en: { id: "Smeg1KUa3qU", title: "Are Aliens Real?", channel: "SciShow Kids", seconds: 244 },
  },
  "round-earth": {
    // 2026-12-29 (Hank's V2): swapped from n_OBLfdh3Ew, which calls asteroids round. This one covers clumping,
    // gravity pulling equally from all sides and Saturn's bulge, and says nothing about asteroids.
    en: { id: "J3wW7qRoB3g", title: "Why Are Planets Round? | COLOSSAL QUESTIONS", channel: "Colossal Cranium", seconds: 173 },
  },
  "dissolving": {
    en: { id: "YGpuX1xqKQc", title: "Where does the sugar go? Dissolving | Little Scientists Club | Science for kids (Ep 10)", channel: "Little Scientists Club", seconds: 140 },
  },
  "fruit-veg": {
    en: { id: "RJkqB3JqqIE", title: "Why Are Foods Many Colors? | The Science of Colors! | SciShow Kids", channel: "SciShow Kids", seconds: 348 },
    zh: { id: "gxsyfN150HE", title: "巧虎【知識小補帖】蔬菜水果集合嘍！", channel: "巧虎TV（台灣巧連智官方頻道）", seconds: 87 },
  },
}
