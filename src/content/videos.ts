// One YouTube video per language for each topic, chosen 2026-12-17 from trusted children's channels.
// Each was checked with YouTube's public data (exists, family-safe, embeddable). Hank approved all of them.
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
  "butterfly": {
    en: { id: "V5RSpMQQOpw", title: "How Does a Caterpillar Become a Butterfly? | Amazing Animals | Spring is Here | SciShow Kids", channel: "SciShow Kids", seconds: 238 },
    zh: { id: "0YvVzovUF80", title: "看見自然EP67：蝴蝶的一生", channel: "看見系列", seconds: 382 },
  },
  "honeybee": {
    en: { id: "9ePic3dtykk", title: "How Do Honeybees Get Their Jobs? | National Geographic", channel: "National Geographic", seconds: 202 },
    zh: { id: "dhdgCPTaXb0", title: "蜜蜂採蜜追追追 【下課花路米 1106】", channel: "小公視", seconds: 1395 },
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
    zh: { id: "UK2fPMZe8vo", title: "鴿子、企鵝是恐龍演化而來 科學家從始祖鳥化石找到證據｜20240507 公視晚間新聞", channel: "公視新聞網", seconds: 127 },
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
}
