import type { Topic } from './types.ts'

// 生活科技 How things work: how everyday machines work (Hank's new shelf, 2026-12-17).

const OTIS_LIFT = 'https://www.otis.com/en/uk/w/the-basic-workings-of-a-lift'
// Supports the elevator quiz: "Take the stairs if there is a fire in the building."
export const FIRE_STAIRS_EESF = 'https://eesf.squarespace.com/s/ASafeRide-Workbook.pdf'
// Supports the 台北101 sign in the elevator scene: 5F to 89F in 37 seconds, 1010 m a minute.
export const TAIPEI_101 = 'https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=7927'
// 內湖高工 teacher's slides on a Taipei school site: an EasyCard has a chip and a coil, no battery; the
// reader's antenna makes a signal, the coil gets a current, and the chip answers the reader.
const EASYCARD_COIL = 'https://www.chhs.tp.edu.tw/uploads/1684134846056y8vz0QSD.pdf'
// 悠遊卡公司 "about": a contactless IC smart card, a stored-value card, used on buses, MRT, 臺鐵, 高鐵.
const EASYCARD_ABOUT = 'https://www.easycard.com.tw/about'

// Airplane: NASA's flow-turning explanation of lift (not the "equal transit time" myth).
const AIRPLANE_NASA_LIFT = 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/'
const AIRPLANE_NASA_FORCES = 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/'
const AIRPLANE_NASA_K4 = 'https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-aerodynamics-grades-k-4/'

// Fridge: Penn State EGEE 102 "6.4 Refrigerators": the refrigerant evaporates in the coils inside and
// takes heat from the food; the compressor squeezes it; the coils on the back or bottom give the heat
// to the kitchen. FDA "Are You Storing Food Safely?": cold slows bacteria; keep the fridge at 4 °C.
// Supports the fridge quiz: "Open doors allow cold air to escape and warm air to enter."
export const FRIDGE_DOOR_MN = 'https://mn.gov/commerce-stat/pdfs/refrigerators-and-freezers.pdf'

// Tap water: 翡翠水庫's history page (the river, the dam, the water it gives 大臺北) and 北水處's page
// on how its plants clean water and pump it to each home's water tank.
const TAPWATER_FEITSUI = 'https://www.feitsui.gov.taipei/News_Content.aspx?n=F1ADCCE2242DCAD0&sms=E604EE9843BEE55C&s=8C1F267BFF9920D5'
const TAPWATER_PLANT = 'https://www.water.gov.taipei/cp.aspx?n=0E5CC03B9D879F8B'
// Supports the tap-water quiz: 水利署's 十大省水好習慣 lists "刷牙用漱口杯(每次省3.2公升)".
export const TAPWATER_SAVE_WRA = 'https://www.wra.gov.tw/cp.aspx?n=18800'
// Garbage truck: a Taipei Times (AFP) story that quotes Taipei's Department of Environmental Protection
// on the music trucks; 新北市環保局's recycling Q&A page; 新北八里焚化廠's 工作流程 page.
const GARBAGE_MUSIC_TT = 'https://www.taipeitimes.com/News/feat/archives/2025/07/29/2003841083'
// Also supports the garbage-truck quiz: plastic bottles are recycled, through the 資源回收車.
const GARBAGE_RECYCLE_NTPC = 'https://recycle.ntpc.gov.tw/Article/Index/category42'
const GARBAGE_BURN_BALI = 'https://baliplant.epd.ntpc.gov.tw/news?u=77'

// Microwave: FDA "Microwave Oven Radiation": a magnetron makes the microwaves; they reflect off the metal
// walls and make the water molecules in food vibrate, which makes heat; interlocks stop the waves the
// moment the door opens; metal pans and foil reflect the waves. It also supports the microwave quiz.

// Phone call: WSU "Ask Dr. Universe": the microphone's magnet and coil turn the voice into electricity, a
// chip turns it into 0s and 1s; radio waves go to the nearest tower in the middle of a (hexagon) cell;
// towers pass it on through cables buried underground; the far tower beams it to the other phone, with
// no delay you can hear. It also supports the phone-call quiz: the waves "zoom through the air".
const PHONE_WSU = 'https://askdruniverse.wsu.edu/2025/08/14/cell-phones-work/'

// Escalator: How It Works magazine: steps on a chain pulled round a loop, drive gears at the top, an
// electric motor turns them; two sets of wheels keep the steps level, so they flatten out at the top;
// below, the steps travel back to begin again. Schindler's UPs+DOWNs safety magazine: the drive shaft
// also powers a chain that keeps the handrail in sync with the steps; face forward on the center of the
// step, hold the handrail, keep off the sides.
const ESCALATOR_HIW = 'https://www.howitworksdaily.com/how-do-escalators-work/'
const ESCALATOR_SCHINDLER = 'https://www.schindler.com/content/dam/website/us/docs/safety/ups-downs-safety-magazine.pdf/_jcr_content/renditions/original./ups-downs-safety-magazine.pdf'
// Supports the escalator quiz: 臺北捷運's escalator rules say "緊握扶手，站穩踏階" and "請勿在電扶梯上嬉戲或奔跑".
export const ESCALATOR_RULES_METRO = 'https://www.metro.taipei/cp.aspx?n=1CA42956BE125ECD&s=C173FAF89B446F92'
// Supports the yellow box in the escalator scene: 臺北捷運 asks riders to stand inside the 「黃色框框」 in the
// middle of each step.
export const ESCALATOR_YELLOW_BOX = 'https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&sms=72544237BBE4C5F6&s=9F6CDE75DD954AEE'
// Traffic light: 交通部's 道路交通標誌標線號誌設置規則 (全國法規資料庫). §194 and §212: lights take turns
// green, yellow, red; §216: 定時控制 runs on the controller's timer and a set timetable; §217: 交通感應控制
// uses sensors on the road, sometimes only on the side road; §194, §204 and §231: walk signals,
// countdowns, the push button, and the 視覺功能障礙語音號誌 (布穀聲 north–south, 鳥叫聲 east–west).
const TRAFFIC_RULES = 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0040014'
// Supports the traffic-light quiz: §207 (revised 2026-03), a flashing green walking person means
// "尚未進入道路者，避免跨入". The old fast-walking animation is being phased out, so it is not taught.
export const TRAFFIC_WALK_207 = 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0040014&flno=207'
// Toilet: 臺灣師大《科學教育月刊》第361期 on how a toilet tank works (止水器 opens and the water flushes;
// the float sinks and the 進水器 refills the tank). Onondaga County's sewer page: small home pipes join
// larger sewer pipes, underground, mostly moved by gravity, to a treatment plant. NYC DEP's treatment
// page: bar screens catch litter and wet wipes, microorganisms eat the dirt, clean water is released.
const TOILET_TANK_NTNU = 'https://www.sec.ntnu.edu.tw/uploads/asset/data/6256404e381784d09345bb63/03-101046-%E9%A6%AC%E6%A1%B6%E6%BC%8F%E6%B0%B4%E7%9A%84%E7%B5%82%E6%A5%B5%E6%95%91%E6%98%9F--%E8%99%B9%E5%90%B8%E5%BC%8F%E9%A6%AC%E6%A1%B6%E6%B0%B4%E7%AE%B1(%E6%9C%88%E5%88%8A).pdf'
const TOILET_SEWER_ONONDAGA = 'https://onondaga.gov/wep/how-sewers/'
const TOILET_PLANT_NYC = 'https://www.nyc.gov/site/dep/water/wastewater-treatment-process.page'
// Supports the toilet quiz: Sydney Water's Traditional Chinese fact sheet, "在馬桶內沖走的東西應該祇限於
// 人體排泄物和廁紙", with 濕紙巾 on the list for the bathroom bin.
export const TOILET_FLUSH_SYDNEY = 'https://www.sydneywater.com.au/content/dam/sydneywater/documents/language-pdfs/waste-water-fact-sheet-traditional-chinese.pdf'
// Subway and tunnels: 大眾捷運法 §3: an MRT uses 地面、地下或高架設施 and runs 密集班次 to carry many riders
// fast; with 完全獨立專用路權 its whole line is its own, 不受其他地面交通干擾. Fun Kids "How were the Elizabeth
// line tunnels built?": a TBM is a large metal cylinder with a rotating cutting head at the front and a
// conveyor belt behind it; 7 concrete segments and a keystone lock together into a ring; the rams push
// against the newest ring to move forward. 蘭陽博物館 e-paper 052 (地質篇 雪山隧道工程): 雪山隧道貫穿雪山山脈，
// 連接頭城與坪林兩地，全長12.9公里; the drive from 宜蘭 to 臺北 took 2 to 2.5 hours, and the tunnel brought it
// under an hour.
const SUBWAY_MRT_LAW = 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0120001&flno=3'
const SUBWAY_TBM_FUNKIDS = 'https://funkidslive.com/learn/railways/elizabeth-line-crossrail-tunnels-built'
const SUBWAY_SNOW_LANYANG = 'https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/c5568d79-5166-11eb-b345-2760f1289ae7/'
// Supports the 國道5號 and 12.9 km signs in the subway-tunnel scene: 高速公路局's 設施簡介, "雪山隧道則位於坪林頭城間長達12.9公里".
export const SUBWAY_SNOW_FREEWAY = 'https://www.freeway.gov.tw/Print.aspx?cnid=610&p=120'
// Supports the subway-tunnel quiz: 捷運工程局, "本局在台北都會區大眾捷運系統工程地下隧道，就採用潛盾工法為主要的施工方法".
export const SUBWAY_SHIELD_DORTS = 'https://www-ws.gov.taipei/001/Upload/388/relfile/19519/8872185/a7df2496-efbe-4017-beca-21b7a043393b.pdf'

// Utility pipes: 高雄市工務局道路挖掘管理中心's paper on road digging quotes 市區道路條例 §8 (下水道、自來水、
// 電力、郵政電信、瓦斯 may sit in the road) and says the pipes and cables use the road to reach each user;
// new pipes, repairs and emergency work all need a digging permit. 臺北市共同管道管理辦法 §3, §5, §6: a
// 共同管道 holds two or more kinds of pipes, with drainage, air, lights and monitoring; each pipe company
// inspects and repairs its pipes inside; once built, the road above is not dug. 臺北市衛工處's 114 proposal
// on sewer covers: the covers are the way in for sewer upkeep, Taipei has 72,104 sewer manholes, and the
// new design has anti-slip bumps and pictures of fish, trees and birds (zodiac animals on sidewalks).
const UTILITY_PIPES_KCG = 'https://pwb.kcg.gov.tw/Web/FileDownLoad/FileUpload/20180808163005425736.pdf'
const UTILITY_PIPES_TUNNEL_TAIPEI = 'https://laws.gov.taipei/law/LawSearch/LawArticleContent/FL039058'
const UTILITY_PIPES_COVERS_TAIPEI = 'https://www-ws.gov.taipei/001/Upload/371/relfile/18928/9447592/5bcf15c9-edb0-444b-ac99-0c7e8ff83ade.pdf'
// Supports the utility-pipes quiz: 臺中市道路挖掘管理自治條例 §6, "管線埋設人於道路進行人孔、手孔蓋開啟或關閉，
// 應先申請建設局許可，始得辦理。"
export const UTILITY_PIPES_COVER_PERMIT_TC = 'https://www.construction.taichung.gov.tw/media/489676/1071015%E5%85%AC%E5%B8%83-%E5%85%A8%E6%A2%9D%E6%96%87.docx'
// Parking tower: 內政部國土管理署's 建築物機械停車設備安全檢查標準表 (M-21): the yellow sign at the entrance says
// "除駕駛者，餘人員勿進入", "車輛請停於車台板中央", "請拉手煞車，鎖好車門", "儘速離開設備，勿逗留"; the
// driver "不可隨置車板移動"; and "禁止進入停車裝置內", "確認裝置內安全後操作". It also supports the quiz.
// 東南技術學院 機械工程科's 立體停車塔 project report: 升降機式 lifts the car to its floor and a 搬器 puts it in
// a slot on the left or right; 垂直循環式 turns its pallets on a big chain "像是摩天輪"; city land is short
// "例如：台北市"; an 升降機式 tower needs about 50 m² for 20–30 cars.
const PARKING_TOWER_NLMA = 'https://www.nlma.gov.tw/uploads/files/77af1b3c2abc284a28103380a177b42d.pdf'
const PARKING_TOWER_TNU = 'https://web.tnu.edu.tw/me/me-htdocs/study/proj/proj91/91-8%E7%AB%8B%E9%AB%94%E5%81%9C%E8%BB%8A%E5%A1%94.pdf'
// Reservoir: 臺灣師大地理系 廖學誠's watershed course notes, "水庫": a reservoir is 利用壩…於山谷、河道…所形成
// 的人工水域, storing water 在高流量時 and 在低流量時緩慢放水. 公視《我們的島》"台灣的水難題": 台灣的水七成來自
// 颱風和梅雨; 山區地勢陡峭、加上河川短促，降雨大多都迅速地流入海洋; 為了留住水，蓋水庫. 臺北翡翠水庫運用要點:
// 河道放水口 and 發電進水口; 本水庫之放水，以先經電廠發電再放流至下游供家用及公共給水取水為原則.
const RESERVOIR_NTNU = 'https://www1.geo.ntnu.edu.tw/liaw/Courses/Watershed%20Management/TG05.doc'
const RESERVOIR_RAIN_PTS = 'https://ourisland.pts.org.tw/content/6066'
const RESERVOIR_RELEASE_TAIPEI = 'https://laws.gov.taipei/law/LawSearch/LawArticleContent/FL044890'
// Supports the reservoir quiz: 翡翠水庫管理局 水資源教室 "水庫是什麼？", "我們可以把水庫想像成個水銀行，水多的時候
// 可以存起來，缺水的時候可以拿來使用。"
export const RESERVOIR_BANK_FEITSUI = 'https://www.feitsui.gov.taipei/News_Content.aspx?n=E756759C10260173&sms=7530E85A87340C57&s=6F8259C758A3FBB9'
// Garbage compactor: a Taipei City file, 壓縮車收運標準作業流程: "壓縮車作業時，隨車人員應站立於壓縮車側面… 且禁止
// 再讓民眾丟棄垃圾包，並保持安全距離"; at the 焚化廠 傾卸平台 the truck backs in while a crew member guides it from
// the side, "後車斗開啟後" the trash goes into the 垃圾貯坑, then the 後車斗 is put back and its 安全勾 hooked
// before the truck drives away. Popular Science "How do garbage trucks actually work?": "a powerful packing
// blade pushes it deeper into the truck's cavernous body"; hydraulic compactors increase how much each truck
// can carry, "Without compaction, trucks would fill up after only a small portion of their route"; at the
// unloading place "a hydraulic ejector panel—essentially, a movable metal wall inside the truck—pushes the
// compacted waste out the back" (shown in the scene). Popular Science also supports the quiz.
const GARBAGE_COMPACTOR_TAIPEI = 'https://laws.gov.taipei/Law/File/0000363743'
const GARBAGE_COMPACTOR_POPSCI = 'https://www.popsci.com/science/how-garbage-trucks-work/'
// Pump: 教育部《教育百科》's 離心泵 entry (from 國家教育研究院): an impeller spins fast in a volute casing, water
// comes in near the axis (the eye) and is flung out by the spin, from low to high pressure; most home and
// factory pumps are centrifugal. 臺北自來水事業處's 自來水用水設備審圖、檢驗、設計作業手冊 §1-4: main pressure
// lets 1樓 users get water directly; elsewhere a 蓄水池 and pump are needed; 重力給水系統 pumps water from
// the 蓄水池 to the 屋頂水箱, and it flows down by gravity to users; tall buildings add a 中繼水箱 or a
// 高揚程抽水機. The manual also supports the pump quiz.
const PUMP_IMPELLER_PEDIA = 'https://pedia.cloud.edu.tw/Entry/Detail/?title=%E9%9B%A2%E5%BF%83%E6%B3%B5&search=%E5%BF%83'
const PUMP_TAIPEI_MANUAL = 'https://www-ws.gov.taipei/001/Upload/public/Attachment/6121417162694.pdf'
// P-trap (S-bend): Wikipedia "Trap (plumbing)": traps are U, S, Q or J-shaped, a P-trap sits under most
// sinks; "Because of its shape, the trap retains some water after the fixture's use"; "Toilets almost
// always have an internal trap." (No official page found that names the shapes and the toilet's trap.)
// 下水道用戶排水設備標準 §2(十四): 存水彎 "藉水封之功能，供排水、防止污水產生之廢氣及病媒等自排水管或污水下水道
// 侵入屋內". It also supports the p-trap quiz. South Davis Sewer District (Utah): in a drain not used often the
// water "can slowly evaporate", faster in hot or dry weather, then sewer gases escape; "Pour a cup or two of
// water into seldom-used drains to refill the P-trap."
const PTRAP_BEND_WIKI = 'https://en.wikipedia.org/wiki/Trap_(plumbing)'
const PTRAP_SEAL_LAW = 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070066&flno=2'
const PTRAP_DRY_SDSD = 'https://www.sdsdut.gov/what-s-that-smell-understanding-sewer-odors-and-p-traps'
// Railway: 香港機電工程署 (EMSD) Railway City FAQ: the ballast, "or stone chippings", holds the track in place,
// distributes the load from the track through the sleepers to the track bed, and drains water; "The rails
// are in fact supported by the sleepers positioned at regular intervals". Scientific American (Science
// Buddies) "Train Wheel Science": an axle joins the two wheels so they turn at the same rate; the wheels are
// slightly conical, larger on the inside; "a flange, or raised edge, on the inner side to prevent the train
// from falling off the tracks"; on a curve the outer wheel runs on the larger part, so it goes farther.
// It also supports the railway quiz. Wikipedia "Railroad switch": a pair of linked tapering rails (points,
// switch rails) moves into one of two positions to send the train straight or onto the diverging track;
// some are moved by a lever, most by a remotely controlled switch machine. (No Taiwan official page found
// that explains these three parts plainly; 淡江大學's track lecture notes agree on the ballast.)
const RAILWAY_TRACK_EMSD = 'https://emsd.gov.hk/railway_city/faq_con12.html'
const RAILWAY_WHEEL_SCIAM = 'https://www.scientificamerican.com/article/train-wheel-science/'
const RAILWAY_SWITCH_WIKI = 'https://en.wikipedia.org/wiki/Railroad_switch'
// High-speed rail: Kids Web Japan (Japan's Ministry of Foreign Affairs) "Japan's Evolving Shinkansen Bullet
// Train": "Model N700A's characteristic long nose is designed to improve speed and reduce noise"; it runs at
// up to 300 km/h between Shin-Osaka and Hakata; new models add greater safety and more comfortable seats.
// 《土木水利》49卷3期 (2022) "集電弓–電車線系統在鐵路提速的技術課題": 台鐵、高鐵 use 架空線 AC 25KV; a substation
// turns the power into 25 kV and sends it along the 電車線; "列車以集電弓碰觸電車線下緣將電力引入"; springs in
// the 升降弓裝置 push the pantograph up until it touches the wire; the current returns through the rails.
// It also supports the high-speed-rail quiz. Same journal, 林智強 (國立高雄科技大學) "軌道路線結構之性能品質升級":
// 高鐵 top speed 300 km/h; "橋樑或高架橋段約佔全路線的73%，另外隧道佔全路線的18%"; "路線上的提速關鍵在於彎道";
// "以高鐵為例，其通過線是完全不靠月台，這樣可以確保列車在高速狀態下穩定的通過". (交通部鐵道局's 台灣高鐵 page
// gives the same 73% and 18%, but it sits behind a CAPTCHA, so it was not read.)
const HSR_NOSE_KWJ = 'https://web-japan.org/kidsweb/hitech/shinkansen/index.html'
const HSR_POWER_CICHE = 'https://www.ciche.org.tw/wordpress/wp-content/uploads/2022/08/DB4903-P023-%E5%B0%88%E8%BC%AF-%E9%9B%86%E9%9B%BB%E5%BC%93-%E9%9B%BB%E8%BB%8A%E7%B7%9A.pdf'
const HSR_TRACK_CICHE = 'https://www.ciche.org.tw/wordpress/wp-content/uploads/2022/08/DB4903-P014-%E5%B0%88%E8%BC%AF-%E8%BB%8C%E9%81%93%E8%B7%AF%E7%B7%9A%E7%B5%90%E6%A7%8B.pdf'

// Tall building: PBS Building Big "Skyscraper Basics": the 10-story Home Insurance Building in Chicago
// was the first tall building supported by a steel skeleton of vertical columns and horizontal beams.
const SKYSCRAPER_PBS = 'https://www.pbs.org/wgbh/buildingbig/skyscraper/basics.html'
// The Skyscraper Museum, "Foundations": small buildings sit on footings in ordinary soil, but the
// concentrated loads at a skyscraper's base need better support; bedrock may be 100 feet down, and piles
// and caissons carry the loads down to rock.
const FOUNDATIONS_MUSEUM = 'https://old.skyscraper.org/EXHIBITIONS/DOWNTOWN_NEW_YORK/CONTENT/dny_h2.htm'
// Virginia Tech, "Earthquake resistant structures": no house is earthquake proof; buildings are designed
// with ductility, to bend back and forth without breaking, like a paperclip; codes aim at a 1% chance of
// collapse in 50 years.
const QUAKE_VT = 'https://news.vt.edu/videos/y/2026/06/PE6YuscvBrc.html'
// 國立自然科學博物館 article "摩天大樓的制震": 臺北101 hangs a 660-ton tuned mass damper (風阻尼器) at the 91st
// floor; it weighs less than 1% of the building; when the building sways west the damper swings east, and so
// holds the building's sway back.
const TALL_DAMPER_NMNS = 'https://libknowledge.nmns.edu.tw/nmns/lib/PDF/103/323/6.pdf'
// Bridge: TeachEngineering "Bridge Types: Tensile & Compressive Forces": beam bridges are the simplest
// and cheapest; a load squeezes the top of the beam and stretches the bottom; the farther apart the piers,
// the weaker; an arch carries the load outward along its curve to the supports, in compression, and Roman
// arches used little or no mortar; suspension cables run over two towers and are anchored at both ends,
// the road hangs from them and the cables are in tension; cable-stayed cables go straight to the towers;
// suspension bridges span the longest distances.
const BRIDGE_TYPES_TE = 'https://www.teachengineering.org/activities/cub_brid_lesson01_activity1'
// Crane: Science ABC "How Do Tower Cranes Work?": a jib carries the hook and trolley and a shorter
// counter-jib holds counterweights, so the two balance around the mast; the trolley moves the hook toward
// and away from the mast and cables and pulleys raise it; the slewing unit turns the crane; a massive
// concrete base; the operator climbs ladders inside the mast to the cab; load limit switches warn the
// operator; the crane builds itself taller by adding sections to its mast.

// 各種各樣的橋 Kinds of bridges: seven topics inside 橋 (Hank approved the text on 2026-12-27).
// PBS Building Big, beam bridge types. Supports: 樑橋 pier.
const BEAM_TYPES_PBS = 'https://www.pbs.org/wgbh/buildingbig/bridge/beam_types.html'
// Wikipedia, Beam bridge. Supports: 樑橋 girder.
const BEAM_WIKI = 'https://en.wikipedia.org/wiki/Beam_bridge'
// Wikipedia, Changhua–Kaohsiung Viaduct. Supports: 樑橋 viaduct, 樑橋 deeper.
const BEAM_VIADUCT_WIKI = 'https://en.wikipedia.org/wiki/Changhua%E2%80%93Kaohsiung_Viaduct'
// PBS Building Big, arch bridge forces. Supports: 拱橋 abutment.
const ARCH_FORCES_PBS = 'https://www.pbs.org/wgbh/buildingbig/bridge/arch_forces.html'
// Wikipedia, Arch bridge. Supports: 拱橋 keystone.
const ARCH_WIKI = 'https://en.wikipedia.org/wiki/Arch_bridge'
// 中文維基, 關渡大橋. Supports: 拱橋 deck.
const ARCH_GUANDU_WIKI = 'https://zh.wikipedia.org/zh-tw/%E9%97%9C%E6%B8%A1%E5%A4%A7%E6%A9%8B'
// Wikipedia, Zhaozhou Bridge. Supports: 拱橋 deeper.
const ARCH_ZHAOZHOU_WIKI = 'https://en.wikipedia.org/wiki/Zhaozhou_Bridge'
// Golden Gate Bridge district, design and construction stats. Supports: 吊橋 cable.
const SUSPENSION_GGB_STATS = 'https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/'
// PBS Building Big, suspension bridge forces. Supports: 吊橋 anchorage.
const SUSPENSION_FORCES_PBS = 'https://www.pbs.org/wgbh/buildingbig/bridge/susp_forces.html'
// 中文維基, 碧潭吊橋. Supports: 吊橋 tower.
const SUSPENSION_BITAN_WIKI = 'https://zh.wikipedia.org/zh-tw/%E7%A2%A7%E6%BD%AD%E5%90%8A%E6%A9%8B'
// Wikipedia, Akashi Kaikyō Bridge. Supports: 吊橋 deeper.
const SUSPENSION_AKASHI_WIKI = 'https://en.wikipedia.org/wiki/Akashi_Kaiky%C5%8D_Bridge'
// 中文維基, 淡江大橋 (opened 2026-05-12). Supports: 斜張橋 tower.
const CABLE_STAYED_DANJIANG_WIKI = 'https://zh.wikipedia.org/zh-tw/%E6%B7%A1%E6%B1%9F%E5%A4%A7%E6%A9%8B'
// Wikipedia, Cable-stayed bridge. Supports: 斜張橋 stay, 斜張橋 deck.
const CABLE_STAYED_WIKI = 'https://en.wikipedia.org/wiki/Cable-stayed_bridge'
// 中文維基, 高屏溪斜張橋. Supports: 斜張橋 deeper.
const CABLE_STAYED_KAOPING_WIKI = 'https://zh.wikipedia.org/zh-tw/%E9%AB%98%E5%B1%8F%E6%BA%AA%E6%96%9C%E5%BC%B5%E6%A9%8B'
// PBS Building Big, shapes lab. Supports: 桁架橋 triangle.
const TRUSS_SHAPES_PBS = 'https://www.pbs.org/wgbh/buildingbig/lab/shapes_text.html'
// Wikipedia, Truss bridge. Supports: 桁架橋 member, 桁架橋 deck.
const TRUSS_WIKI = 'https://en.wikipedia.org/wiki/Truss_bridge'
// 中文維基, 西螺大橋 (closed for repairs from 2025-12-01 to about 2027-01-04). Supports: 桁架橋 deeper.
const TRUSS_XILUO_WIKI = 'https://zh.wikipedia.org/zh-tw/%E8%A5%BF%E8%9E%BA%E5%A4%A7%E6%A9%8B'
// PBS Building Big, bridge basics. Supports: 懸臂橋 arm.
const CANTILEVER_BASICS_PBS = 'https://www.pbs.org/wgbh/buildingbig/bridge/basics.html'
// Wikipedia, Forth Bridge. Supports: 懸臂橋 center-span, 懸臂橋 deeper.
const CANTILEVER_FORTH_WIKI = 'https://en.wikipedia.org/wiki/Forth_Bridge'
// Wikipedia, Cantilever bridge. Supports: 懸臂橋 pier.
const CANTILEVER_WIKI = 'https://en.wikipedia.org/wiki/Cantilever_bridge'
// Wikipedia, Tower Bridge. Supports: 開合橋 bascule.
const MOVABLE_TOWER_WIKI = 'https://en.wikipedia.org/wiki/Tower_Bridge'
// 中文維基, 大港橋 (Great Harbour Bridge). Supports: 開合橋 swing.
const MOVABLE_DAGANG_WIKI = 'https://zh.wikipedia.org/zh-tw/%E5%A4%A7%E6%B8%AF%E6%A9%8B'
// Wikipedia, Moveable bridge. Supports: 開合橋 lift, 開合橋 deeper.
const MOVABLE_WIKI = 'https://en.wikipedia.org/wiki/Moveable_bridge'

export const TOPICS: Topic[] = [
  {
    id: 'reservoir',
    category: 'tech',
    title: { zh: '水庫是做什麼的？', en: 'What does a reservoir do?' },
    scene: 'reservoir',
    facts: [
      {
        focus: 'dam',
        source: RESERVOIR_NTNU,
        text: {
          little: { zh: '水壩擋住河水，變成一個大湖。', en: 'A dam holds back a river and makes a lake.' },
          middle: { zh: '人們在山谷裡的河上，蓋一道牆叫做水壩。河水被擋住，就在後面積成大湖。', en: 'People build a wall called a dam across a river in a valley. The river fills the valley behind it and becomes a lake.' },
          big: {
            zh: '水庫是用水壩擋住山谷裡的河，做出來的人工湖。河水多的時候，水庫把水存起來。河水少的時候，再慢慢把水放出去。',
            en: 'A reservoir is a lake people make by building a dam across a river in a valley. When the river is full, the reservoir stores water. When the river runs low, the water is let out slowly.',
          },
        },
      },
      {
        focus: 'store',
        source: RESERVOIR_RAIN_PTS,
        text: {
          little: { zh: '水庫把雨水留下來給大家用。', en: 'A reservoir keeps rainwater so we can use it.' },
          middle: { zh: '臺灣的山很陡、河很短，雨水很快就流進大海。水庫可以把雨水留住。', en: "Taiwan's mountains are steep and its rivers are short, so rain runs to the sea fast. A reservoir holds the water back." },
          big: {
            zh: '臺灣的水，大約七成來自颱風和梅雨。山很陡、河很短，雨水大多很快流進大海。所以人們蓋水庫，把雨水留下來用。',
            en: "About 70 percent of Taiwan's water comes from typhoons and the plum rain season. The mountains are steep and the rivers are short, so most rain rushes to the sea. People build reservoirs to keep some of that water.",
          },
        },
      },
      {
        focus: 'release',
        source: RESERVOIR_RELEASE_TAIPEI,
        text: {
          little: { zh: '翡翠水庫放出來的水，先拿去發電。', en: 'Water let out of Feitsui Reservoir makes electricity first.' },
          middle: { zh: '翡翠水庫放水時，水先流過發電廠發電。然後水流到下游，被接去做自來水。', en: 'When Feitsui Reservoir lets water out, it first flows through a power plant. Then it flows down the river and is taken for tap water.' },
          big: {
            zh: '翡翠水庫有放水口，也有通往發電廠的進水口。放水時，水通常先經過發電廠發電，再流到下游。下游的取水口把水接走，拿去做家裡用的自來水。',
            en: 'Feitsui Reservoir has outlets that let water into the river and into a power plant. Water usually goes through the power plant first, then flows downstream. There, it is taken in to become tap water for homes.',
          },
        },
      },
    ],
    deeper: {
      focus: 'store',
      source: RESERVOIR_RAIN_PTS,
      text: {
        zh: '颱風和大雨會把山上的泥沙沖進水庫，沉在水底。泥沙越積越多，水庫能存的水就變少了。臺灣的96座水庫，平均將近三成的空間被泥沙佔掉。',
        en: "Typhoons and heavy rain wash mud from the mountains into reservoirs, where it sinks to the bottom. As the mud piles up, there is less room for water. Across Taiwan's 96 reservoirs, mud fills nearly 30 percent of the space on average.",
      },
    },
    // The answer comes from RESERVOIR_BANK_FEITSUI: a reservoir is like a water bank.
    quiz: {
      question: { zh: '為什麼要蓋水庫？', en: 'Why do people build reservoirs?' },
      answers: [
        { zh: '水多時存起來，缺水時再用', en: 'To save water for times when it is short' },
        { zh: '讓魚游得更快', en: 'To make fish swim faster' },
      ],
      correct: 0,
    },
  },
  {
    id: 'tap-water',
    category: 'tech',
    title: { zh: '水龍頭的水從哪裡來？', en: 'Where does tap water come from?' },
    scene: 'tap-water',
    facts: [
      {
        focus: 'source',
        source: TAPWATER_FEITSUI,
        text: {
          little: { zh: '臺北的水，很多存在翡翠水庫裡。', en: "Much of Taipei's water is kept in a reservoir." },
          middle: { zh: '水庫用大壩把河水攔起來存著。大臺北很多人用的水，都來自翡翠水庫。', en: "A reservoir is a lake made by building a dam across a river. Much of Taipei's water comes from Feitsui Reservoir." },
          big: {
            zh: '翡翠水庫在北勢溪上，用大壩把河水存起來。北勢溪的水量很多，很適合築壩存水。翡翠水庫供應大臺北好幾百萬人的生活用水。',
            en: 'Feitsui Reservoir sits on the Beishi River, where a dam holds back the river water. The river carries plenty of water, so it was a good place for a dam. The reservoir gives water to millions of people around Taipei.',
          },
        },
      },
      {
        focus: 'clean',
        source: TAPWATER_PLANT,
        text: {
          little: { zh: '淨水場把河水變乾淨。', en: 'A water treatment plant makes river water clean.' },
          middle: { zh: '加了藥的水，會讓髒東西黏成一團，沉到池底。接著水穿過一層層的沙子，變得乾淨。', en: 'Something added to the water makes bits of dirt clump together and sink. Then the water flows through layers of sand to get clean.' },
          big: {
            zh: '淨水場在水裡加入混凝劑，讓小雜質黏成大團，沉到池底。接著，水流過砂、礫石和無煙煤疊成的濾床。最後再加氯消毒，殺掉細菌。',
            en: 'The plant adds a coagulant that makes tiny bits of dirt clump into big flakes that sink. Next, the water trickles down through layers of coal, sand and gravel. Last, chlorine is added to kill germs.',
          },
        },
      },
      {
        focus: 'pipes',
        source: TAPWATER_PLANT,
        text: {
          little: { zh: '抽水機把乾淨的水送到你家。', en: 'Pumps push the clean water to your home.' },
          middle: { zh: '抽水機把乾淨的水，推進大水管。水管把水送到家裡的水塔。', en: 'Pumps push the clean water into big pipes. The pipes carry it to the water tank at your home.' },
          big: {
            zh: '乾淨的水先存在清水池裡，抽水機再把水推進輸水管。水管把水送到配水池，再分送到各家的水塔。',
            en: 'Clean water waits in a clear-water tank, then pumps push it into big pipes. The pipes carry it to a service reservoir, then on to the water tank of each home.',
          },
        },
      },
    ],
    deeper: {
      focus: 'clean',
      source: TAPWATER_PLANT,
      text: {
        zh: '大臺北約390萬人的自來水，來自5座淨水場。這些淨水場每天送出超過250萬立方公尺的水。1立方公尺的水，就能裝滿1000個1公升的水瓶。',
        en: 'Five water plants clean the tap water for about 3.9 million people around Taipei. Together they send out more than 2.5 million cubic metres of water a day. One cubic metre would fill 1,000 one-litre bottles.',
      },
    },
    // The answer comes from TAPWATER_SAVE_WRA.
    quiz: {
      tip: true,
      question: { zh: '刷牙的時候，怎麼用水比較好？', en: 'What is the best way to use water when you brush your teeth?' },
      answers: [
        { zh: '用漱口杯裝水', en: 'Fill a cup with water' },
        { zh: '讓水龍頭一直開著', en: 'Leave the tap running' },
      ],
      correct: 0,
    },
  },
  {
    id: 'p-trap',
    category: 'tech',
    title: { zh: '馬桶和洗手台下面的水管，為什麼是 S 形的？', en: 'Why is the pipe under the sink S-shaped?' },
    scene: 'p-trap',
    facts: [
      {
        focus: 'bend',
        source: PTRAP_BEND_WIKI,
        text: {
          little: { zh: '洗手台下面的水管，常常彎成 S 形。', en: 'The pipe under a sink often bends into an S.' },
          middle: { zh: '這段彎管叫做存水彎，有 S 形，也有 U 形。水流走以後，彎的底部會留下一點水。', en: 'This bend is called a trap, shaped like an S or a U. After water drains, a little always stays at the bottom.' },
          big: {
            zh: '洗手台下面的存水彎，有 S 形、U 形，也有 P 形。因為彎彎的形狀，水流走以後，彎裡總會留下一點水。幾乎每個馬桶裡面，也藏著一段存水彎。',
            en: 'A trap under a sink can be shaped like an S, a U or a P. Because of its shape, some water always stays in the bend after the water drains. Almost every toilet has a trap hidden inside it, too.',
          },
        },
      },
      {
        focus: 'seal',
        source: PTRAP_SEAL_LAW,
        text: {
          little: { zh: '彎裡的水，擋住下水道的臭味。', en: 'The water in the bend keeps sewer smells out.' },
          middle: { zh: '留在彎裡的水叫做水封，像一個塞子。它擋住下水道的臭氣，不讓臭氣跑進屋裡。', en: 'The water left in the bend is a water seal, and it works like a plug. It stops smelly sewer air from coming into your home.' },
          big: {
            zh: '存水彎讓髒水流下去，同時用水封擋住下水道。下水道的臭氣和小蟲，都被水封擋在屋子外面。',
            en: 'A trap lets dirty water flow down, while its water seal blocks the sewer. Smelly sewer air and pests like bugs stay outside your home.',
          },
        },
      },
      {
        focus: 'dry',
        source: PTRAP_DRY_SDSD,
        text: {
          little: { zh: '很久沒用的水管，彎裡的水會乾掉。', en: 'In a drain nobody uses, the water can dry up.' },
          middle: { zh: '排水孔很久沒用，彎裡的水會慢慢蒸發。水封不見了，臭味就跑出來。', en: 'When a drain is not used for a long time, its water slowly dries up. Without the seal, sewer smells can come in.' },
          big: {
            zh: '很少用的排水孔，存水彎裡的水會慢慢蒸發，天氣熱乾得更快。水乾了，下水道的臭氣就會跑進屋裡。這時倒一兩杯水下去，就能把水封補回來。',
            en: 'In a drain that is rarely used, the water in the trap slowly dries up, faster in hot weather. Once it is dry, sewer smells can come into the house. Pouring a cup or two of water down the drain fills the seal again.',
          },
        },
      },
    ],
    deeper: {
      focus: 'dry',
      source: PTRAP_DRY_SDSD,
      text: {
        zh: '有個方法能讓水封撐更久：在存水彎的水上倒一點礦物油。油會浮在水面上，像蓋子一樣蓋住水。這樣水就蒸發得很慢，水封可以維持很久。',
        en: 'One trick keeps the seal for longer: pour a little mineral oil onto the water in the trap. The oil floats on top like a lid. Then the water dries up much more slowly.',
      },
    },
    // The answer comes from PTRAP_SEAL_LAW: the water seal keeps sewer gas out of the house.
    quiz: {
      question: { zh: '存水彎裡留著的水有什麼用？', en: 'What does the water left in the trap do?' },
      answers: [
        { zh: '擋住臭臭的氣味', en: 'Keeps smells out' },
        { zh: '讓水變冰', en: 'Makes the water icy' },
      ],
      correct: 0,
    },
  },
  {
    id: 'toilet',
    category: 'tech',
    title: { zh: '馬桶沖完去哪裡？', en: 'Where does the toilet water go?' },
    scene: 'toilet',
    facts: [
      {
        focus: 'flush',
        source: TOILET_TANK_NTNU,
        text: {
          little: { zh: '一按把手，水箱的水就沖進馬桶。', en: 'Press the handle and tank water rushes into the bowl.' },
          middle: { zh: '按下把手，水箱底部的塞子打開，水就沖進馬桶。沖完以後，水箱會自己再裝滿水。', en: 'The handle lifts a stopper in the tank, and the water rushes into the bowl. Then the tank fills up again by itself.' },
          big: {
            zh: '把手會拉起水箱底部的止水塞，水箱的水就沖進馬桶。水位變低，浮球跟著往下沉，進水器就打開補水。水箱補到滿水位，就準備好下一次沖水。',
            en: 'The handle lifts a stopper at the bottom of the tank, and the water rushes into the bowl. As the water drops, a float sinks and opens a valve to let new water in. The tank refills until it is full, ready for the next flush.',
          },
        },
      },
      {
        focus: 'sewer',
        source: TOILET_SEWER_ONONDAGA,
        text: {
          little: { zh: '沖走的水，流進地底下的水管。', en: 'The water flows into pipes under the ground.' },
          middle: { zh: '家裡的小水管，接到更大的污水管。地底下的水管，把污水送到污水處理廠。', en: 'Small pipes from your home join bigger sewer pipes. Pipes under the ground carry the water to a treatment plant.' },
          big: {
            zh: '馬桶和洗手台的小水管，會接到收集鄰居污水的大污水管。污水沿著地底下的管子，流好幾公里到污水處理廠。大部分的水管靠重力，讓水自己往低處流。',
            en: 'Small pipes from toilets and sinks join bigger sewer pipes that also collect water from your neighbours. The water travels miles through pipes under the ground to a treatment plant. Most of these pipes let gravity move the water downhill.',
          },
        },
      },
      {
        focus: 'clean',
        source: TOILET_PLANT_NYC,
        text: {
          little: { zh: '污水處理廠把髒水變乾淨。', en: 'A treatment plant makes the dirty water clean.' },
          middle: { zh: '柵欄先攔住塑膠袋和濕紙巾。很小的微生物，再把水裡的髒東西吃掉。', en: 'First, screens catch trash like plastic bags and wet wipes. Then tiny living things called microbes eat the dirt in the water.' },
          big: {
            zh: '污水先經過攔污柵，攔下塑膠袋和濕紙巾等垃圾。接著打進空氣，讓水裡的微生物把髒東西吃掉。最後消毒，乾淨的水再流回河裡。',
            en: 'First, screens catch trash like plastic bags and wet wipes. Next, air is pumped in so helpful microbes can eat the dirt. Last, the water is disinfected and flows out to rivers as clean water.',
          },
        },
      },
    ],
    deeper: {
      focus: 'flush',
      source: TOILET_TANK_NTNU,
      text: {
        zh: '水箱的止水塞是橡膠做的，用久了會變老，蓋不緊。水就會一直偷偷流進馬桶，用的人卻沒發覺。這樣一座馬桶，一年可能漏掉63000公升的水。',
        en: 'The stopper is made of rubber, and after years of use it gets old and stops sealing well. Then water keeps trickling into the bowl, and nobody notices. A toilet like this can leak 63,000 litres in a year.',
      },
    },
    // The answer comes from TOILET_FLUSH_SYDNEY.
    quiz: {
      question: { zh: '上完廁所，哪一個可以丟進馬桶？', en: 'Which one can go down the toilet?' },
      answers: [
        { zh: '衛生紙', en: 'Toilet paper' },
        { zh: '濕紙巾', en: 'Wet wipes' },
      ],
      correct: 0,
    },
  },
  {
    id: 'pump',
    category: 'tech',
    title: { zh: '抽水馬達怎麼把水送上樓？', en: 'How does a pump push water up?' },
    scene: 'pump',
    facts: [
      {
        focus: 'spin',
        source: PUMP_IMPELLER_PEDIA,
        text: {
          little: { zh: '抽水馬達裡有一個轉得飛快的葉輪。', en: 'Inside a pump, a wheel with blades spins very fast.' },
          middle: { zh: '水從葉輪的中間流進來。葉輪快快轉，把水往外甩出去。', en: 'Water flows into the middle of the spinning wheel. The fast blades fling the water outward.' },
          big: {
            zh: '家裡用的抽水機，大多是靠葉輪轉動的離心泵。葉輪在外殼裡高速旋轉，水從中心的小洞流進來。轉動把水用力甩出去，送往壓力高的出水口。',
            en: 'Most pumps in homes are centrifugal pumps, built around a wheel with blades called an impeller. It spins fast inside a case, and water flows in at its centre. The spin flings the water out hard, toward the outlet.',
          },
        },
      },
      {
        focus: 'up',
        source: PUMP_TAIPEI_MANUAL,
        text: {
          little: { zh: '水爬不上高樓，要抽水馬達幫忙。', en: 'Water needs a pump to climb up to high floors.' },
          middle: { zh: '水管裡的水壓，通常只夠直接送到1樓。要送到更高的樓，就要用抽水馬達加壓。', en: 'The push in city water pipes is usually enough only for the first floor. Higher floors need a pump to push the water up.' },
          big: {
            zh: '在臺北，自來水管的水壓通常只夠1樓直接用水。樓上的家，要靠抽水馬達把水加壓往上送。很高的大樓，還會用力氣更大的抽水機，或在半路加一個中繼水箱。',
            en: 'In Taipei, the push in city water pipes is usually enough only for first-floor homes. Homes higher up need a pump to push the water up. Very tall buildings use a stronger pump, or add a tank halfway up.',
          },
        },
      },
      {
        focus: 'tank',
        source: PUMP_TAIPEI_MANUAL,
        text: {
          little: { zh: '馬達把水送上水塔，水再流下來。', en: 'Water is pumped to the roof tank, then flows down.' },
          middle: { zh: '抽水馬達把樓下蓄水池的水，送上屋頂的水塔。水再從水塔往下流，到每一層的水龍頭。', en: 'A pump lifts water from a tank downstairs to a tank on the roof. Then the water flows down to the taps on every floor.' },
          big: {
            zh: '很多大樓先把自來水存進樓下的蓄水池。抽水馬達再把水送上屋頂的水塔。水塔的水靠重力，沿著水管往下流到各樓層的家。',
            en: 'Many buildings first store tap water in a tank near the ground. A pump then lifts it to a water tank on the roof. From there, gravity pulls the water down through pipes to every home.',
          },
        },
      },
    ],
    deeper: {
      focus: 'spin',
      source: PUMP_IMPELLER_PEDIA,
      text: {
        zh: '葉輪轉得很快時，中心的壓力最低。所以水的入口，就開在壓力最低的中心。離心泵小巧又便宜，轉起來也很平穩、安靜。',
        en: 'When the impeller spins fast, the pressure is lowest at its centre. That is why the water comes in there. Centrifugal pumps are also small and cheap, and they run smoothly and quietly.',
      },
    },
    // The answer comes from PUMP_TAIPEI_MANUAL: pipe pressure serves the 1st floor; higher floors need a pump.
    quiz: {
      question: { zh: '為什麼高樓需要抽水馬達？', en: 'Why do tall buildings need pumps?' },
      answers: [
        { zh: '把水推到高樓層', en: 'To push water up to high floors' },
        { zh: '讓水變熱', en: 'To make the water hot' },
      ],
      correct: 0,
    },
  },
  {
    id: 'utility-pipes',
    category: 'tech',
    title: { zh: '馬路下面藏了什麼管子？', en: 'What pipes hide under the road?' },
    scene: 'utility-pipes',
    facts: [
      {
        focus: 'pipes',
        source: UTILITY_PIPES_KCG,
        text: {
          little: { zh: '馬路下面埋著水管和電線。', en: 'Water pipes and cables are buried under the road.' },
          middle: { zh: '馬路下面有自來水管、下水道和瓦斯管。還有送電和電話用的電纜。', en: 'Under the road are water pipes, sewers and gas pipes. There are also cables for electricity and phones.' },
          big: {
            zh: '馬路下面有自來水管、下水道、瓦斯管，還有電力和電信的纜線。這些管線沿著馬路走，才能接到每一戶人家。要埋新管線或修理時，得先申請許可，才能挖開馬路。',
            en: 'Under the road run water pipes, sewers, gas pipes, and cables for electricity and phones. They follow the roads so they can reach every home. To lay a new pipe or fix one, workers need a permit before they dig up the road.',
          },
        },
      },
      {
        focus: 'tunnel',
        source: UTILITY_PIPES_TUNNEL_TAIPEI,
        text: {
          little: { zh: '馬路下面有一條放管子的大通道。', en: 'A big tunnel under the road holds pipes.' },
          middle: { zh: '臺北有些馬路下面，有放好幾種管線的共同管道。工人走進去檢查，不用一直挖開馬路。', en: 'Under some roads in Taipei is a common utility tunnel holding many kinds of pipes. Workers walk inside to check them, so the road is not dug up again and again.' },
          big: {
            zh: '共同管道是馬路下面的大通道，放著兩種以上的管線，還有燈和通風設備。各家管線單位的人員，會定期走進去巡查和維修。臺北的共同管道蓋好以後，上面的馬路就不再挖開。',
            en: 'A common utility tunnel is a big hallway under the road for two or more kinds of pipes, with lights and fresh air. Workers from each pipe company walk in to check and fix their pipes. In Taipei, once a tunnel is built, the road above it is not dug up.',
          },
        },
      },
      {
        focus: 'manhole',
        source: UTILITY_PIPES_COVERS_TAIPEI,
        text: {
          little: { zh: '人孔蓋是通往馬路下面的門。', en: 'Manhole covers are doors to the pipes under the road.' },
          middle: { zh: '人孔蓋是下水道的出入口，工人從這裡下去檢查。臺北的馬路上，有七萬多個污水人孔。', en: 'Manhole covers are doors to the sewer, where workers go down to check it. Taipei\'s roads have more than 72,000 sewer manholes.' },
          big: {
            zh: '臺北的馬路上有七萬多個污水人孔蓋，是工人維護下水道的出入口。新設計的人孔蓋表面有小突起，讓車子和行人比較不會滑。上面還畫了魚、樹、鳥，或是十二生肖。',
            en: 'Taipei\'s roads have more than 72,000 sewer manhole covers, the doors workers use to look after the sewers. The new cover design has little bumps so cars and people slip less. Its pictures show fish, trees and birds, or the 12 zodiac animals.',
          },
        },
      },
    ],
    deeper: {
      focus: 'pipes',
      source: UTILITY_PIPES_KCG,
      text: {
        zh: '在高雄，每年大約核發一萬張挖馬路的許可證。需要緊急搶修的管線裡，自來水管最多，大約占四成。',
        en: 'In Kaohsiung, about 10,000 permits to dig up roads are given out each year. Of the pipes that need urgent repairs, water pipes are the most common, about 4 in 10.',
      },
    },
    // The answer comes from UTILITY_PIPES_COVER_PERMIT_TC: even pipe companies need a permit to open one.
    quiz: {
      tip: true,
      question: { zh: '路上的人孔蓋，可以自己打開嗎？', en: 'Can you open a manhole cover on the road?' },
      answers: [
        { zh: '不行，只有拿到許可的工人可以開', en: 'No, only workers with a permit can' },
        { zh: '可以，打開看看', en: 'Yes, take a look inside' },
      ],
      correct: 0,
    },
  },
  {
    id: 'traffic-light',
    category: 'tech',
    title: { zh: '紅綠燈怎麼知道要換燈？', en: 'How does a traffic light know when to change?' },
    scene: 'traffic-light',
    facts: [
      {
        focus: 'timer',
        source: TRAFFIC_RULES,
        text: {
          little: { zh: '盒子裡的計時器，會幫紅綠燈換燈。', en: 'A timer in a box changes the lights.' },
          middle: { zh: '號誌控制器裡面，有一個計時器。時間到了，綠燈就換黃燈，再換紅燈。', en: 'A box called a controller has a timer inside. When time is up, green changes to yellow, then red.' },
          big: {
            zh: '控制器照著排好的時間表，依序亮綠燈、黃燈、紅燈。這條路亮綠燈時，橫的那條路就亮紅燈。兩個方向的車，輪流通過路口。',
            en: 'The controller follows a set timetable and shows green, yellow and red in turn. When one road has green, the crossing road has red. Cars from the two roads take turns.',
          },
        },
      },
      {
        focus: 'sensor',
        source: TRAFFIC_RULES,
        text: {
          little: { zh: '路上的感應器，知道車子來了。', en: 'A sensor in the road notices when a car comes.' },
          middle: { zh: '有些路口的路上，裝了感應器。車子來了，控制器馬上就能換燈。', en: 'Some crossings have sensors set in the road. When a car arrives, the controller can change the lights right away.' },
          big: {
            zh: '有些路口車子時多時少，就在路上裝感應器。感應器發現車子來了，控制器就馬上換燈。大路和小路相交時，感應器可以只裝在小路上。',
            en: 'Where traffic changes a lot, sensors can be set in the road. When a sensor finds a car, the controller changes the lights right away. Where a big road meets a small one, sensors may sit only on the small road.',
          },
        },
      },
      {
        focus: 'walk',
        source: TRAFFIC_RULES,
        text: {
          little: { zh: '小綠人亮了，才可以過馬路。', en: 'Cross the street when the green walking person is on.' },
          middle: { zh: '行人號誌有紅色站著的人，和綠色走路的小綠人。有些路口還有倒數，告訴你剩幾秒。', en: 'Walk signals show a red standing person and a green walking person. Some also count down the seconds left.' },
          big: {
            zh: '有些路口有按鈕，按了以後，車子的燈先變紅，小綠人才亮。有聲號誌會發出聲音，幫看不見的人過馬路。南北向是布穀聲，東西向是鳥叫聲。',
            en: 'At some crossings, you press a button, the car lights turn red, and then the green walking person comes on. Sound signals help people who cannot see to cross. A cuckoo call means north–south, and a bird chirp means east–west.',
          },
        },
      },
    ],
    deeper: {
      focus: 'walk',
      source: TRAFFIC_RULES,
      text: {
        zh: '小綠人閃爍的時間，是照路口寬度和走路速度算出來的。一般路口用每秒1公尺來算，學童多的地方用每秒0.8公尺。所以同樣寬的路口，學童多的地方會閃比較久。',
        en: "How long the green walking person flashes is worked out from the road's width and walking speed. Most crossings use 1 metre a second, but places with many schoolchildren use 0.8 metres. So on roads of the same width, it flashes longer where many children cross.",
      },
    },
    // The answer comes from TRAFFIC_WALK_207: 綠色燈號閃光顯示時 ... 尚未進入道路者，避免跨入.
    quiz: {
      tip: true,
      question: { zh: '小綠人開始閃了，你還沒走上斑馬線，要怎麼做？', en: 'The green walking person starts to flash before you step onto the crosswalk. What should you do?' },
      answers: [
        { zh: '在路邊等下一個綠燈', en: 'Wait for the next green' },
        { zh: '趕快跑過去', en: 'Run across fast' },
      ],
      correct: 0,
    },
  },
  {
    id: 'garbage-truck',
    category: 'tech',
    title: { zh: '垃圾車來了！垃圾去哪裡？', en: 'The garbage truck is here! Where does trash go?' },
    scene: 'garbage-truck',
    facts: [
      {
        focus: 'music',
        source: GARBAGE_MUSIC_TT,
        text: {
          little: { zh: '聽到音樂，就是垃圾車來了！', en: 'When you hear the music, the garbage truck is here!' },
          middle: { zh: '垃圾車會播放「給愛麗絲」這首音樂。大家聽到了，就提著垃圾出來等車。', en: 'Garbage trucks play music, like Für Elise. When people hear it, they bring their trash out to the truck.' },
          big: {
            zh: '垃圾車會播放「給愛麗絲」或「少女的祈禱」。大家聽到音樂，就提著垃圾出門等車。垃圾直接丟進車裡，不放在地上。',
            en: "Garbage trucks play Für Elise or A Maiden's Prayer. When families hear the music, they carry their trash out and wait. Everyone puts the trash into the truck, not on the ground.",
          },
        },
      },
      {
        focus: 'recycle',
        source: GARBAGE_RECYCLE_NTPC,
        text: {
          little: { zh: '寶特瓶和紙，交給資源回收車。', en: 'Bottles and paper go to the recycling truck.' },
          middle: { zh: '紙和寶特瓶是資源，要交給資源回收車。回收的資源，可以做成新東西。', en: 'Paper and plastic bottles go to the recycling truck, not the garbage truck. They can be made into new things.' },
          big: {
            zh: '資源要交給資源回收車，不可以丟進垃圾車。回收的寶特瓶，可以做成拉鍊和文具夾。舊報紙可以再做成新的紙。',
            en: 'Recycling goes to the recycling truck, not the garbage truck. Recycled plastic bottles can become zippers and file folders. Old newspapers can be made into new paper.',
          },
        },
      },
      {
        focus: 'burn',
        source: GARBAGE_BURN_BALI,
        text: {
          little: { zh: '垃圾在焚化廠燒掉，變成電。', en: 'Trash is burned at an incinerator to make electricity.' },
          middle: { zh: '垃圾車把垃圾載到焚化廠。燒垃圾的熱，會把水變成蒸汽來發電。', en: 'Garbage trucks take trash to an incinerator. The heat from burning it turns water into steam to make electricity.' },
          big: {
            zh: '垃圾車把垃圾載到焚化廠，放進焚化爐燃燒。燒出來的熱加熱鍋爐產生蒸汽，推動發電機發電。新北八里焚化廠發的電，約夠7萬戶家庭用一年。',
            en: 'Garbage trucks take trash to an incinerator, where it burns in a furnace. The heat boils water in a boiler, and the steam spins a turbine generator. The Bali plant in New Taipei makes enough electricity for about 70,000 homes for a year.',
          },
        },
      },
    ],
    deeper: {
      focus: 'recycle',
      source: GARBAGE_MUSIC_TT,
      text: {
        zh: '2000年時，臺北的垃圾只有大約2%被回收。現在大家把垃圾分類，回收率升到將近67%。送去焚化廠燒的垃圾，也少了三分之二。',
        en: "In 2000, only about 2 percent of Taipei's trash was recycled. Now that families sort their trash, the rate is nearly 67 percent. The trash sent to be burned has fallen by two-thirds.",
      },
    },
    // The answer comes from GARBAGE_RECYCLE_NTPC.
    quiz: {
      question: { zh: '喝完的寶特瓶，要交給哪一台車？', en: 'Which truck should get an empty plastic bottle?' },
      answers: [
        { zh: '資源回收車', en: 'The recycling truck' },
        { zh: '垃圾車', en: 'The garbage truck' },
      ],
      correct: 0,
    },
  },
  {
    id: 'garbage-compactor',
    category: 'tech',
    title: { zh: '垃圾車後面的車斗有什麼祕密？', en: "What's the secret in the back of a garbage truck?" },
    scene: 'garbage-compactor',
    facts: [
      {
        focus: 'hopper',
        source: GARBAGE_COMPACTOR_TAIPEI,
        text: {
          little: { zh: '垃圾袋丟進垃圾車的後車斗。', en: 'Trash bags go into the back of the garbage truck.' },
          middle: { zh: '大家把垃圾袋丟進垃圾車的後車斗。機器開始壓垃圾時，就先停下來等一等。', en: 'People toss their trash bags into the back of the truck. When the machine starts squeezing, everyone waits.' },
          big: {
            zh: '垃圾車後面的部分叫做後車斗，垃圾袋從這裡丟進去。機器在壓垃圾的時候，大家先不要丟，站遠一點等。清潔隊員也會站在車子的側面。',
            en: 'The back part of a garbage truck is the rear hopper, and trash bags go in there. While the machine is squeezing, people stop and wait a little way back. The crew stand at the side of the truck.',
          },
        },
      },
      {
        focus: 'squeeze',
        source: GARBAGE_COMPACTOR_POPSCI,
        text: {
          little: { zh: '一塊大鐵板把垃圾推進去壓緊。', en: 'A big metal plate pushes in and squeezes the trash.' },
          middle: { zh: '後車斗裡有一塊大鐵板，叫做推板。推板把垃圾推進車子裡，壓得緊緊的。', en: 'Inside the back is a big metal plate called a packer blade. It pushes the trash deep into the truck and packs it tight.' },
          big: {
            zh: '推板靠油壓機器的大力氣，把垃圾推進車身深處壓緊。垃圾壓小了，一台車就能裝下更多垃圾。不壓的話，車子才跑一小段路就滿了。',
            en: 'Strong hydraulic power moves the packer blade, pushing the trash deep into the truck and packing it tight. Squeezed trash takes less room, so one truck carries much more. Without squeezing, a truck would fill up after only a short part of its trip.',
          },
        },
      },
      {
        focus: 'empty',
        source: GARBAGE_COMPACTOR_TAIPEI,
        text: {
          little: { zh: '到了焚化廠，後車斗打開，倒出垃圾。', en: 'At the incinerator, the back opens to let trash out.' },
          middle: { zh: '垃圾車倒車開上焚化廠的傾卸平台。後車斗打開，垃圾倒進大大的垃圾坑。', en: 'The truck backs onto a dumping floor at the incinerator. The back opens, and the trash drops into a big pit.' },
          big: {
            zh: '垃圾車倒車開上焚化廠的傾卸平台，隊員在旁邊指揮。後車斗打開，垃圾倒進大大的垃圾貯坑。倒完以後，後車斗放回去扣好，車子才開走。',
            en: 'The truck backs onto the dumping floor at the incinerator while a crew member guides it from the side. The back opens, and the trash drops into a big pit. Then the back is closed and hooked shut before the truck drives away.',
          },
        },
      },
    ],
    deeper: {
      focus: 'squeeze',
      source: GARBAGE_COMPACTOR_POPSCI,
      text: {
        zh: '收垃圾、壓垃圾，要重複好幾百次，車斗才會裝滿。垃圾壓得緊，車子就不用常常跑去倒垃圾。這樣可以少用油，也比較省錢。',
        en: 'Picking up and squeezing trash happens hundreds of times before the truck is full. Because the trash is packed tight, the truck does not have to go and empty it as often. That saves fuel and money.',
      },
    },
    // The answer comes from GARBAGE_COMPACTOR_POPSCI: the packing blade pushes trash deeper and compacts it,
    // so each truck carries more.
    quiz: {
      question: { zh: '垃圾車後面的推板在做什麼？', en: 'What does the packer blade in the back of a garbage truck do?' },
      answers: [
        { zh: '把垃圾壓小，裝更多', en: 'Squeezes trash so more fits' },
        { zh: '把垃圾洗乾淨', en: 'Washes the trash clean' },
      ],
      correct: 0,
    },
  },
  {
    id: 'parking-tower',
    category: 'tech',
    title: { zh: '停車塔怎麼把車子停上去？', en: 'How does a parking tower park cars?' },
    scene: 'parking-tower',
    facts: [
      {
        focus: 'drive-in',
        source: PARKING_TOWER_NLMA,
        text: {
          little: { zh: '車子停上鐵板，人走出來，機器再搬車。', en: 'Cars park on a tray, then a machine moves them.' },
          middle: { zh: '司機把車停在車台板正中間，其他人在外面等。司機鎖好車門走出來，機器才開始搬車。', en: 'The driver parks in the middle of a metal tray while others wait outside. The driver locks the car and walks out, then the machine moves it.' },
          big: {
            zh: '停車塔門口有一塊車台板，司機把車停在它正中間。只有司機能進去，其他人要在外面等。司機拉好手煞車、鎖好車門走出來，機器才開始搬車。',
            en: 'At the door of a parking tower, the driver stops the car in the middle of a metal tray. Only the driver goes in, and everyone else waits outside. The driver pulls the handbrake, locks the car and walks out, and then the machine moves the car.',
          },
        },
      },
      {
        focus: 'lift',
        source: PARKING_TOWER_TNU,
        text: {
          little: { zh: '升降機把車子送上高高的車位。', en: 'A lift carries the car up to a high spot.' },
          middle: { zh: '升降機載著車子，升到要停的那一層。再把車子送進旁邊空的車位，像把書放上高高的書架。', en: 'A lift carries the car up to the right floor. Then it moves the car into an empty spot, like a book onto a shelf.' },
          big: {
            zh: '很多停車塔中間有一台升降機，把車子升到要停的那一層。再用搬運的機器，把車子送進左邊或右邊的車位。也有停車塔像摩天輪，用大鏈條帶著一排車台板轉圈圈。',
            en: 'Many towers have a car lift that raises the car to the right floor. Then a mover slides the car into a spot on the left or right. Other towers work like a Ferris wheel, with a big chain turning a loop of trays.',
          },
        },
      },
      {
        focus: 'save-space',
        source: PARKING_TOWER_TNU,
        text: {
          little: { zh: '車子疊起來停，小小的地方停好多車。', en: 'Stacking cars lets a small lot hold many cars.' },
          middle: { zh: '城市裡的土地很少，像臺北就很擠。把車子一層一層疊高，同一塊地就能停更多車。', en: 'Cities like Taipei have little free land. Stacking cars in layers lets the same land hold many more cars.' },
          big: {
            zh: '像臺北這樣的城市，空地很少，停車位很難找。一座升降機式停車塔，大約50平方公尺的地，就能停20到30台車。把車子往上疊，小小的地也能停很多車。',
            en: 'In cities like Taipei, there is little free land and parking spots are hard to find. One lift tower can park 20 to 30 cars on about 50 square metres of land. Stacking cars upward lets a small piece of land hold many cars.',
          },
        },
      },
    ],
    deeper: {
      focus: 'lift',
      source: PARKING_TOWER_TNU,
      text: {
        zh: '升降機式停車塔只讓升降機直直上下，不用帶動整台機器。所以它比較省電，零件也比較不容易壞。它的升降機，一分鐘最快可以升高200公尺。',
        en: 'In a lift tower, only the lift moves, straight up and down, not the whole machine. So it uses less electricity and wears out more slowly. Its lift can climb as fast as 200 metres a minute.',
      },
    },
    // The answer comes from PARKING_TOWER_NLMA: "除駕駛者，餘人員勿進入" and "禁止進入停車裝置內".
    quiz: {
      question: { zh: '停車塔在搬車子的時候，你應該在哪裡？', en: 'While a parking tower moves a car, where should you be?' },
      answers: [
        { zh: '在機器外面等', en: 'Waiting outside the machine' },
        { zh: '坐在車子裡', en: 'Sitting in the car' },
      ],
      correct: 0,
    },
  },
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
    deeper: {
      focus: 'motor',
      source: TAIPEI_101,
      text: {
        zh: '台北101有兩部去觀景台的快速電梯，每分鐘能爬升1010公尺。從5樓到89樓，只要37秒。這大約是每小時60公里的速度。',
        en: 'Taipei 101 has two fast elevators to its viewing deck that climb 1,010 metres a minute. They go from the 5th floor to the 89th in just 37 seconds. That is about 60 km an hour.',
      },
    },
    // The answer comes from FIRE_STAIRS_EESF.
    quiz: {
      tip: true,
      question: { zh: '大樓失火時，要怎麼下樓？', en: 'How should you go down if there is a fire?' },
      answers: [
        { zh: '走樓梯', en: 'Take the stairs' },
        { zh: '搭電梯', en: 'Take the elevator' },
      ],
      correct: 0,
    },
  },
  {
    id: 'phone-call',
    category: 'tech',
    title: { zh: '手機怎麼把聲音送到遠方？', en: 'How does a phone send your voice far away?' },
    scene: 'phone-call',
    facts: [
      {
        focus: 'mic',
        source: PHONE_WSU,
        text: {
          little: { zh: '麥克風把你的聲音變成電。', en: 'The microphone turns your voice into electricity.' },
          middle: { zh: '你說話時，聲音會震動。手機的麥克風接住震動，把它變成電的訊號。', en: "When you talk, your voice makes vibrations. The phone's microphone picks them up and turns them into electricity." },
          big: {
            zh: '手機裡的麥克風，會接住你說話的震動。震動推動小磁鐵和線圈，產生電。晶片再把電的訊號，變成一串0和1的數字。',
            en: 'The microphone in your phone picks up the vibrations of your voice. They move a tiny magnet and coil to make electricity. A chip then turns that signal into a string of 0s and 1s.',
          },
        },
      },
      {
        focus: 'tower',
        source: PHONE_WSU,
        text: {
          little: { zh: '手機用電波把聲音送到基地台。', en: 'The phone sends radio waves to a cell tower.' },
          middle: { zh: '手機用看不見的電波，把聲音送出去。電波穿過空氣，飛到最近的基地台。', en: 'The phone sends your voice out on invisible radio waves. The waves zoom through the air to the nearest cell tower.' },
          big: {
            zh: '有手機訊號的地方，被分成很多小格子，英文叫 cell。格子可能像蜂巢一樣是六角形，每格中間有一座基地台。手機的電波穿過空氣，飛到最近的基地台。',
            en: 'Places with phone coverage are split into areas called cells. A cell can be a six-sided shape like a beehive, with a cell tower in the middle. Radio waves from your phone zoom to the nearest tower.',
          },
        },
      },
      {
        focus: 'far',
        source: PHONE_WSU,
        text: {
          little: { zh: '基地台把聲音一站一站傳給朋友。', en: 'Towers pass your voice along to your friend.' },
          middle: { zh: '基地台把聲音，傳到離朋友最近的基地台。那裡再用電波，送到朋友的手機。', en: "Your tower sends your voice on to the tower nearest your friend. That tower beams it to your friend's phone." },
          big: {
            zh: '基地台通常用埋在地下的電纜，把聲音傳到離朋友最近的基地台。那座基地台再用電波，送到朋友的手機。一切都非常快，所以講電話時，不會覺得聲音慢半拍。',
            en: "Your tower usually sends your voice through cables buried underground to the tower nearest your friend. That tower beams radio waves to your friend's phone. It all happens so fast that you do not hear a delay.",
          },
        },
      },
    ],
    deeper: {
      focus: 'tower',
      source: PHONE_WSU,
      text: {
        zh: '手機會改變電波的高低和快慢，用來表示0和1。這種做法叫做調變。像英文字母h，寫成0和1就是01101000。',
        en: 'Your phone changes how tall or how fast its radio waves are, so they stand for 0s and 1s. This is called modulating. The letter h, for example, is 01101000 in this code.',
      },
    },
    // The answer comes from PHONE_WSU: the waves "zoom through the air to the nearest cell tower".
    quiz: {
      question: { zh: '手機用什麼把聲音送到基地台？', en: 'What carries your voice from your phone to the cell tower?' },
      answers: [
        { zh: '看不見的電波', en: 'Invisible radio waves' },
        { zh: '一條很長的電線', en: 'A very long wire' },
      ],
      correct: 0,
    },
  },
  {
    id: 'escalator',
    category: 'tech',
    title: { zh: '手扶梯為什麼一直轉？', en: 'Why does an escalator keep moving?' },
    scene: 'escalator',
    facts: [
      {
        focus: 'loop',
        source: ESCALATOR_HIW,
        text: {
          little: { zh: '手扶梯的階梯連成一大圈。', en: 'The steps are joined in one big loop.' },
          middle: { zh: '階梯裝在鏈條上，連成一大圈，像腳踏車的鏈條。上面的齒輪拉著鏈條，一直轉。', en: 'The steps ride on a chain that makes a big loop, like a bike chain. Gears at the top pull the chain round and round.' },
          big: {
            zh: '階梯一階靠著一階，裝在鏈條上，繞成一大圈。手扶梯最上面有齒輪，鏈條就繞在齒輪上。電動馬達轉動齒輪，拉著鏈條和階梯一直轉。',
            en: 'Each step rests against the next, and they all ride on chains that run in a big loop. Gears at the top of the escalator hold the chains. An electric motor turns the gears, so the chains and steps keep moving.',
          },
        },
      },
      {
        focus: 'flat',
        source: ESCALATOR_HIW,
        text: {
          little: { zh: '到了上面，階梯會變得平平的。', en: 'At the top, the steps go flat.' },
          middle: { zh: '每個階梯有兩組輪子，讓階梯保持平平的。到了最上面，階梯會變平，大家走出去比較容易。', en: 'Each step has two sets of wheels that keep it level. At the top the steps go flat, so stepping off is easy.' },
          big: {
            zh: '每個階梯有兩組輪子，一組拉著階梯走，一組讓階梯保持水平。到了最上面，階梯會變平，大家走出去比較容易。接著階梯鑽到手扶梯下面，再繞回去重新開始。',
            en: 'Each step has two sets of wheels: one pulls it along and one keeps it level. At the top the steps flatten out, so getting off is easier. Then they go below the escalator and travel back to start again.',
          },
        },
      },
      {
        focus: 'handrail',
        source: ESCALATOR_SCHINDLER,
        text: {
          little: { zh: '扶手和階梯一起往前走。', en: 'The handrail moves along with the steps.' },
          middle: { zh: '馬達也帶著扶手走，速度和階梯一樣。站在階梯中間，手握好扶手。', en: 'The motor also moves the handrail, at the same speed as the steps. Stand in the middle of the step and hold the handrail.' },
          big: {
            zh: '馬達轉動的大軸，也拉著另一條鏈條，讓扶手跟階梯走得一樣快。搭手扶梯時，面向前方，站在階梯中間。握好扶手，腳不要碰到兩邊的側板。',
            en: "The motor's drive shaft also pulls another chain, so the handrail keeps pace with the steps. On an escalator, face forward and stand in the middle of the step. Hold the handrail and keep your feet off the sides.",
          },
        },
      },
    ],
    deeper: {
      focus: 'loop',
      source: ESCALATOR_SCHINDLER,
      text: {
        zh: '手扶梯的階梯一直不停地轉，是很有效率的載人方法。一座手扶梯，一個小時可以載4000到7000人。有的手扶梯只上一層樓，有的一次跨過好幾層。',
        en: 'Escalator steps never stop moving, so they are a very efficient way to carry people. One escalator can carry 4,000 to 7,000 people an hour. Some go up one floor, and some skip floors.',
      },
    },
    // The answer comes from ESCALATOR_RULES_METRO: 緊握扶手，站穩踏階; 請勿在電扶梯上嬉戲或奔跑.
    quiz: {
      question: { zh: '搭手扶梯的時候，要怎麼做？', en: 'What should you do on an escalator?' },
      answers: [
        { zh: '站穩，握好扶手', en: 'Stand still and hold the handrail' },
        { zh: '在階梯上跑', en: 'Run on the steps' },
      ],
      correct: 0,
    },
  },
  {
    id: 'easycard',
    category: 'tech',
    title: { zh: '悠遊卡為什麼「嗶」一下就能付錢？', en: 'How does an EasyCard pay with one beep?' },
    scene: 'easycard',
    facts: [
      {
        focus: 'coil',
        source: EASYCARD_COIL,
        text: {
          little: { zh: '悠遊卡裡有線圈和小晶片。', en: 'An EasyCard hides a wire coil and a tiny chip.' },
          middle: { zh: '悠遊卡裡藏著一圈一圈的線圈，和一顆小晶片。卡片裡沒有電池。', en: 'An EasyCard hides a coil of wire and a tiny chip. The card has no battery inside.' },
          big: {
            zh: '悠遊卡裡面有一顆小晶片，還有繞了好幾圈的線圈。這個線圈就是卡片的天線。卡片裡沒有電池，卻還是能工作。',
            en: 'Inside an EasyCard is a tiny chip and a wire coil that loops around several times. The coil is the card\'s antenna. The card has no battery, but it still works.',
          },
        },
      },
      {
        focus: 'waves',
        source: EASYCARD_COIL,
        text: {
          little: { zh: '讀卡機的電波讓卡片醒過來。', en: 'Waves from the reader wake the card up.' },
          middle: { zh: '讀卡機會送出看不見的電波。卡片靠近時，線圈得到一點電，晶片就醒了。', en: 'The reader sends out invisible waves. When the card comes close, its coil gets a little power and the chip wakes up.' },
          big: {
            zh: '讀卡機的天線會送出看不見的電波。卡片靠近時，電波讓線圈產生一點電，晶片就醒了。晶片醒來後，會用電波把資料傳回讀卡機。',
            en: 'The reader\'s antenna sends out invisible waves. When the card comes close, the waves make a little electricity in the coil, and the chip wakes up. The chip then sends information back to the reader.',
          },
        },
      },
      {
        focus: 'talk',
        source: EASYCARD_ABOUT,
        text: {
          little: { zh: '嗶一聲，車資就從卡裡扣掉了。', en: 'With a beep, the fare comes off the card.' },
          middle: { zh: '悠遊卡是一張儲值卡，記著卡裡存了多少錢。嗶一聲，車資就從裡面扣掉。', en: 'An EasyCard is a stored-value card that keeps the money put on it. With a beep, the fare is taken off.' },
          big: {
            zh: '悠遊卡是不用碰到就能感應的晶片卡，也是一張儲值卡。嗶一聲，讀卡機就從卡裡扣掉車資。同一張卡可以搭捷運、公車、臺鐵和高鐵。',
            en: 'An EasyCard is a contactless chip card that stores value. With a beep, the reader takes the fare off the card. The same card works on the MRT, buses, trains and the High Speed Rail.',
          },
        },
      },
    ],
    deeper: {
      focus: 'coil',
      source: EASYCARD_COIL,
      text: {
        zh: '線圈繞的圈數越多，感應出來的電就越大。一卡通、捷運單程票和門禁卡，也是用同樣的方法。',
        en: 'The more times the coil loops round, the more electricity the waves can make in it. iPASS cards, MRT single-trip tickets and door key cards work the same way.',
      },
    },
    // The answer comes from EASYCARD_COIL: 悠遊卡內部沒電池 ... 卻能從讀卡機身上得到電力.
    quiz: {
      question: { zh: '悠遊卡裡面有電池嗎？', en: 'Does an EasyCard have a battery inside?' },
      answers: [
        { zh: '沒有，讀卡機的電波給它電', en: 'No, the reader\'s waves power it' },
        { zh: '有，一顆小電池', en: 'Yes, a tiny battery' },
      ],
      correct: 0,
    },
  },
  {
    id: 'subway-tunnel',
    category: 'tech',
    title: { zh: '捷運和隧道怎麼鑽到地底下？', en: 'How do subways and tunnels go underground?' },
    scene: 'subway-tunnel',
    facts: [
      {
        focus: 'subway',
        source: SUBWAY_MRT_LAW,
        text: {
          little: { zh: '捷運可以在地底下跑。', en: 'The MRT can run under the ground.' },
          middle: { zh: '捷運可以走在地下，也可以走在高架上。在地下，捷運走自己的路，不會被汽車擋住。', en: 'The MRT can run under the ground or up on bridges. Under the ground it has its own path, so cars never get in its way.' },
          big: {
            zh: '捷運可以走在地面、地下或高架上。它走自己專用的路，不會被路上的車子擋住。所以捷運可以很多班，快快載很多人。',
            en: 'The MRT can run on the ground, under it or up on bridges. On its own track, street traffic cannot slow it down. So trains can come often and carry many people fast.',
          },
        },
      },
      {
        focus: 'tbm',
        source: SUBWAY_TBM_FUNKIDS,
        text: {
          little: { zh: '潛盾機的頭會轉，一邊轉一邊挖。', en: 'A tunnel boring machine spins its head to dig.' },
          middle: { zh: '潛盾機像一個很長的大圓筒，前面有會轉的刀頭。挖下來的土，由輸送帶運出隧道。', en: 'A tunnel boring machine is a long metal tube with a spinning cutter at the front. A conveyor belt carries the dirt out of the tunnel.' },
          big: {
            zh: '潛盾機前面的刀頭一直轉，把土切下來，輸送帶再把土運走。每挖一段，就用好幾塊水泥塊拼成一個圓環。機器推著最新的圓環往前走，再挖下一段。',
            en: 'The cutter at the front spins and cuts the soil, and a conveyor belt carries it away. After each part is dug, concrete pieces lock together into a ring. The machine pushes against the newest ring to move forward and dig on.',
          },
        },
      },
      {
        focus: 'mountain',
        source: SUBWAY_SNOW_LANYANG,
        text: {
          little: { zh: '雪山隧道直直穿過大山。', en: 'Hsuehshan Tunnel goes right through the mountains.' },
          middle: { zh: '雪山隧道穿過雪山山脈，長12.9公里。它把臺北和宜蘭連起來。', en: 'Hsuehshan Tunnel goes through the Xueshan mountains and is 12.9 km long. It links Taipei and Yilan.' },
          big: {
            zh: '雪山隧道穿過雪山山脈，全長12.9公里，連接坪林和頭城。以前從宜蘭開車到臺北，要兩個多小時。有了隧道，不到一個小時就到了。',
            en: 'Hsuehshan Tunnel runs 12.9 km through the Xueshan mountains, from Pinglin to Toucheng. Before it, driving from Yilan to Taipei took two hours or more. With the tunnel, the trip takes less than an hour.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tbm',
      source: SUBWAY_SHIELD_DORTS,
      text: {
        zh: '臺北捷運從1992年起，已經用過95部潛盾機。到2022年，潛盾機挖好的隧道加起來超過133公里。測量人員一路校正方向，挖了一千多公尺還能準準到達。',
        en: "Since 1992, Taipei's MRT builders have used 95 tunnel boring machines. By 2022, the tunnels they finished added up to more than 133 km. Surveyors keep each machine on course, so it arrives right on target after more than a kilometre.",
      },
    },
    // The answer comes from SUBWAY_SHIELD_DORTS: 臺北捷運的地下隧道以潛盾工法為主要的施工方法.
    quiz: {
      question: { zh: '臺北捷運的地下隧道，大多是用什麼機器挖的？', en: "What machine digs most of Taipei's MRT tunnels?" },
      answers: [
        { zh: '潛盾機', en: 'A tunnel boring machine' },
        { zh: '怪手', en: 'A digger' },
      ],
      correct: 0,
    },
  },
  {
    id: 'railway',
    category: 'tech',
    title: { zh: '火車怎麼在鐵軌上跑？', en: 'How does a train run on its tracks?' },
    scene: 'railway',
    facts: [
      {
        focus: 'track',
        source: RAILWAY_TRACK_EMSD,
        text: {
          little: { zh: '鐵軌下面有枕木，枕木下面有石頭。', en: 'Rails rest on sleepers, and sleepers rest on stones.' },
          middle: { zh: '鐵軌架在一根根枕木上，枕木下面鋪著碎石。碎石把火車的重量分散到地上。', en: 'Rails rest on sleepers, and the sleepers sit on a bed of crushed stones. The stones spread the weight out over the ground.' },
          big: {
            zh: '鐵軌由一根根排好的枕木撐著，枕木下面鋪著碎石，叫做道碴。道碴把重量從枕木分散到下面的路基。道碴也把軌道固定好，還讓雨水流走。',
            en: 'The rails rest on sleepers laid at even gaps, and the sleepers sit on crushed stones called ballast. The ballast spreads the load from the sleepers to the ground below. It also holds the track in place and lets rainwater drain away.',
          },
        },
      },
      {
        focus: 'wheels',
        source: RAILWAY_WHEEL_SCIAM,
        text: {
          little: { zh: '火車輪子的內側，有一圈凸起的邊。', en: 'Train wheels have a raised rim on the inside edge.' },
          middle: { zh: '火車輪子內側有凸起的輪緣，讓輪子不會滑出鐵軌。輪子的面還有一點斜，像圓錐。', en: "A raised rim called a flange on each wheel's inside edge keeps it on the rail. Each wheel is also slightly cone-shaped." },
          big: {
            zh: '輪子內側有凸起的輪緣，讓火車不會滑出鐵軌。輪子也有一點像圓錐，靠內側的那圈比較大。轉彎時，外側輪子用大的那圈跑，走得比較遠，火車就順著彎道轉過去。',
            en: "A raised rim called a flange on each wheel's inside edge keeps the train on the rails. Each wheel is also slightly cone-shaped, bigger on the inside. On a curve, the outer wheel rolls on its bigger part, so it goes farther and the train follows the bend.",
          },
        },
      },
      {
        focus: 'switch',
        source: RAILWAY_SWITCH_WIKI,
        text: {
          little: { zh: '會動的鐵軌，讓火車換到另一條路。', en: 'Moving rails let a train change tracks.' },
          middle: { zh: '轉轍器裡有兩條可以移動的尖尖鐵軌。它們往旁邊一移，火車就換到另一條路。', en: 'A switch has two thin rails that can slide sideways. Where they sit decides which track the train takes.' },
          big: {
            zh: '轉轍器有一對連在一起、尖尖的可動鐵軌，叫做尖軌。尖軌移到一邊，火車直直往前走；移到另一邊，火車就轉進旁邊的軌道。有些尖軌靠人扳拉桿，大多數由遠方控制的機器來推。',
            en: 'A switch has a pair of linked, pointed rails that can move sideways. In one spot they send the train straight on, and in the other they guide it onto the side track. Some switches are still moved by a lever, but most use a machine controlled from far away.',
          },
        },
      },
    ],
    deeper: {
      focus: 'wheels',
      source: RAILWAY_WHEEL_SCIAM,
      text: {
        zh: '兩個輪子用一根車軸連在一起，永遠轉得一樣快。如果輪子往左偏，左輪就用大的那圈跑，走得比右輪遠。火車就會自己往右轉，回到軌道中間。',
        en: 'The two wheels share one axle, so they always turn at the same rate. If they drift left, the left wheel rolls on its bigger part and goes farther than the right one. That steers the train back to the middle of the track.',
      },
    },
    // The answer comes from RAILWAY_WHEEL_SCIAM: a flange on the inner side keeps the train on the tracks.
    quiz: {
      question: { zh: '火車的輪子為什麼不會滑出鐵軌？', en: 'What keeps train wheels on the rails?' },
      answers: [
        { zh: '輪子內側有輪緣', en: 'A raised rim on the inside of each wheel' },
        { zh: '輪子用膠水黏住', en: 'Glue on the wheels' },
      ],
      correct: 0,
    },
  },
  {
    id: 'high-speed-rail',
    category: 'tech',
    title: { zh: '高鐵為什麼跑得那麼快？', en: 'Why is the high-speed train so fast?' },
    scene: 'high-speed-rail',
    facts: [
      {
        focus: 'nose',
        source: HSR_NOSE_KWJ,
        text: {
          little: { zh: '高速列車的車頭很長，幫它跑快又安靜。', en: 'Long noses help fast trains run fast and quietly.' },
          middle: { zh: '高速列車的車頭做得又長又尖。這樣列車能跑得更快，聲音也更小。', en: 'High-speed trains have long, pointed noses. The shape helps the train go faster and make less noise.' },
          big: {
            zh: '日本新幹線N700A列車有很長的車頭，設計來讓它跑得更快、聲音更小。它最快每小時可以跑300公里。新幹線一直在進步，變得更安全、更舒服。',
            en: "The long nose of Japan's N700A bullet train is designed to help it go faster and make less noise. It can run at up to 300 km/h. Japan keeps making its bullet trains safer and more comfortable.",
          },
        },
      },
      {
        focus: 'power',
        source: HSR_POWER_CICHE,
        text: {
          little: { zh: '車頂的手臂碰著電線，把電拿進列車。', en: 'An arm on the roof takes power from a wire.' },
          middle: { zh: '高鐵頭上有一條電線，叫電車線。車頂的集電弓往上頂住它，把電送去讓列車跑。', en: 'A wire hangs above the high-speed rail track. A roof arm called a pantograph presses on it to get power.' },
          big: {
            zh: '變電站把電變成25000伏特，送到鐵軌上方的電車線。集電弓裡有彈簧把它往上推，一直碰著電線。電流進到車廂當動力，再從鐵軌流回變電站。',
            en: 'A substation turns power into 25,000 volts and sends it to the wire above the track. Springs push the pantograph up so it keeps touching the wire. The power runs the train, then flows back to the substation through the rails.',
          },
        },
      },
      {
        focus: 'track',
        source: HSR_TRACK_CICHE,
        text: {
          little: { zh: '高鐵大多跑在長長的高架橋上。', en: 'Most high-speed rail track sits up on long bridges.' },
          middle: { zh: '台灣高鐵大約七成多的路線蓋在橋上。彎道太急的話，列車就要慢下來。', en: "About 73 percent of Taiwan's high-speed line is on bridges. Sharp bends would make a train slow down." },
          big: {
            zh: '台灣高鐵全線大約73%是橋梁和高架橋，18%是隧道。彎道越急，列車越要減速，所以彎道是提速的關鍵。不停靠的車站，高鐵有不靠月台的通過線，讓列車穩穩地高速通過。',
            en: "About 73 percent of Taiwan's high-speed line is on bridges and viaducts, and 18 percent is in tunnels. The sharper a bend, the more a train must slow down, so bends limit speed. At stations where it does not stop, the train uses a through track away from the platforms.",
          },
        },
      },
    ],
    deeper: {
      focus: 'power',
      source: HSR_POWER_CICHE,
      text: {
        zh: '鐵軌上方的電線不是直直的，而是左右彎成之字形。電線會在中心的左右各偏15到25公分。這樣集電弓上的碳刷才會平均磨損，不會只磨同一個地方。',
        en: "The wire above the track is not hung dead straight but in a zigzag. It swings 15 to 25 cm to each side of the centre. That way the pantograph's carbon strip wears evenly, not in one spot.",
      },
    },
    // The answer comes from HSR_POWER_CICHE: "列車以集電弓碰觸電車線下緣將電力引入".
    quiz: {
      question: { zh: '高鐵的電從哪裡來？', en: 'Where does the high-speed train get its power?' },
      answers: [
        { zh: '車頂的集電弓碰上面的電線', en: 'A roof arm touches the wire above' },
        { zh: '車上燒煤炭', en: 'It burns coal on board' },
      ],
      correct: 0,
    },
  },
  {
    id: 'airplane',
    category: 'tech',
    title: { zh: '飛機為什麼飛得起來？', en: 'How does a plane stay up?' },
    scene: 'airplane',
    facts: [
      {
        focus: 'wing',
        source: AIRPLANE_NASA_LIFT,
        text: {
          little: { zh: '機翼把空氣往下推，飛機就被往上推。', en: 'Wings push air down, so air pushes the plane up.' },
          middle: { zh: '飛機往前衝時，機翼讓流過的空氣往下彎。空氣就把機翼往上推，這叫升力。', en: 'As a plane moves, its wings turn the air flowing past them downward. The air pushes the wings back up, and this push is called lift.' },
          big: {
            zh: '飛機往前飛時，機翼的上面和下面，都會讓流過的空氣往下轉彎。空氣被往下推，就把機翼往上推，這個力叫做升力。沒有空氣、或是飛機不動，就沒有升力。',
            en: 'As a plane flies, both the top and the bottom of each wing turn the passing air downward. The air is pushed down, so it pushes the wing up, and that push is called lift. With no air or no motion, there is no lift.',
          },
        },
      },
      {
        focus: 'engine',
        source: AIRPLANE_NASA_FORCES,
        text: {
          little: { zh: '引擎推飛機往前，機翼才有升力。', en: 'Engines push the plane forward so the wings can lift.' },
          middle: { zh: '引擎把飛機往前推，這個力叫推力。飛機要往前動，機翼才會有升力。', en: 'Engines push the plane forward with a force called thrust. Wings only make lift when the plane is moving.' },
          big: {
            zh: '引擎產生往前的推力，用來對抗把飛機往後拉的阻力。真正把飛機抬起來的是機翼，不是引擎。引擎讓飛機一直往前動，機翼才能產生升力。',
            en: 'Engines make a forward push called thrust, which works against drag, the air holding the plane back. The wings lift the plane, not the engines. Engines keep the plane moving so the wings can make lift.',
          },
        },
      },
      {
        focus: 'forces',
        source: AIRPLANE_NASA_K4,
        text: {
          little: { zh: '飛機上有四種推和拉的力。', en: 'Four pushes and pulls act on a plane.' },
          middle: { zh: '升力往上，重量往下，推力往前，阻力往後。升力比重量大，飛機就往上飛。', en: 'Lift pushes up, weight pulls down, thrust pushes forward and drag pulls back. When lift is bigger than weight, the plane goes up.' },
          big: {
            zh: '飛機有四個力：升力往上，重量往下，推力往前，阻力往後。重量來自地心引力，阻力是空氣讓飛機變慢。升力比重量大，飛機就往上飛。',
            en: 'Four forces act on a plane: lift up, weight down, thrust forward and drag back. Weight comes from gravity, and drag is air slowing the plane down. When lift is bigger than weight, the plane goes up.',
          },
        },
      },
    ],
    deeper: {
      focus: 'engine',
      source: AIRPLANE_NASA_FORCES,
      text: {
        zh: '一架大客機的四具引擎，推力加起來只有飛機重量的五分之一。這麼小的力，抬不起整架飛機。滑翔機甚至沒有引擎，也能飛得很好。',
        en: "On one big airliner, the four engines together push with only a fifth of the plane's weight. That is far too little to lift the plane. Gliders have no engines at all, yet they fly just fine.",
      },
    },
    // The answer comes from AIRPLANE_NASA_LIFT: "no motion, no lift".
    quiz: {
      question: { zh: '飛機要往前跑得很快，才飛得起來嗎？', en: 'Does a plane need to move fast to fly?' },
      answers: [
        { zh: '要', en: 'Yes' },
        { zh: '不用', en: 'No' },
      ],
      correct: 0,
    },
  },
  {
    id: 'tall-building',
    category: 'tech',
    title: { zh: '大樓為什麼站得穩？', en: 'How does a tall building stand up?' },
    scene: 'tall-building',
    facts: [
      {
        focus: 'frame',
        source: SKYSCRAPER_PBS,
        text: {
          little: { zh: '大樓裡面有骨架撐著。', en: 'A tall building has a strong skeleton inside.' },
          middle: {
            zh: '直直的柱子和橫橫的樑，組成大樓的骨架。骨架把整棟大樓撐起來。',
            en: 'Upright columns and flat beams make the building\'s skeleton. The skeleton holds the whole building up.',
          },
          big: {
            zh: '高樓用鋼做骨架：直的叫柱子，橫的叫樑。第一棟用鋼骨架撐起來的高樓，在美國芝加哥，有 10 層樓。',
            en: 'Tall buildings have a steel skeleton of upright columns and flat beams. The first tall building held up this way was a 10-story building in Chicago.',
          },
        },
      },
      {
        focus: 'foundation',
        source: FOUNDATIONS_MUSEUM,
        text: {
          little: { zh: '大樓的腳，深深站在地底下。', en: 'A tall building has deep feet under the ground.' },
          middle: {
            zh: '小房子可以直接蓋在土上。大樓太重了，要把重量往下送到堅硬的岩石。',
            en: 'A small house can sit on ordinary soil. A skyscraper is so heavy that its weight must go down to hard rock.',
          },
          big: {
            zh: '摩天大樓的重量都壓在底下，普通的土撐不住。岩石很深的時候，就打下長長的樁，把重量送到岩石上。在紐約，岩石可能在地下 30 公尺深。',
            en: 'All the weight of a skyscraper presses on its base, and ordinary soil cannot hold it. When the rock is deep, builders sink long piles to carry the weight down to it. In New York, the rock can be 30 metres down.',
          },
        },
      },
      {
        focus: 'sway',
        source: QUAKE_VT,
        text: {
          little: { zh: '地震時，大樓會彎一彎，但不會斷。', en: 'In an earthquake, a building bends but does not break.' },
          middle: {
            zh: '地震時，大樓會搖晃。工程師讓大樓能彎、能晃，但是不會斷。',
            en: 'In an earthquake, a building shakes. Engineers design it to bend and sway without breaking.',
          },
          big: {
            zh: '沒有房子能完全不怕地震。工程師讓大樓像迴紋針一樣，能來回彎，卻不會斷。建築規定要求大樓這樣設計，讓它在地震中很難倒下來。',
            en: 'No building is fully earthquake-proof. Engineers make buildings bend back and forth without breaking, like a paperclip. Building codes set rules so that buildings are very unlikely to fall down in an earthquake.',
          },
        },
      },
    ],
    deeper: {
      focus: 'sway',
      source: TALL_DAMPER_NMNS,
      text: {
        zh: '台北101在91樓掛著一顆660公噸重的風阻尼器，像個大鐘擺。大樓往西晃時，它就往東擺，拉住大樓的搖晃。它的重量，還不到整棟大樓的百分之一。',
        en: 'Taipei 101 has a 660-tonne damper hanging at the 91st floor, like a giant pendulum. When the building sways west, the damper swings east and holds the swaying back. It weighs less than 1 percent of the whole building.',
      },
    },
    // The answer comes from FOUNDATIONS_MUSEUM.
    quiz: {
      question: { zh: '大樓的重量，最後要送到哪裡？', en: 'Where does the weight of a tall building finally go?' },
      answers: [
        { zh: '地底下堅硬的岩石', en: 'Hard rock deep underground' },
        { zh: '屋頂上的水塔', en: 'The water tank on the roof' },
      ],
      correct: 0,
    },
  },
  {
    id: 'bridge',
    category: 'tech',
    title: { zh: '橋有哪些形狀？', en: 'What shapes can a bridge be?' },
    insideTitle: { zh: '各種各樣的橋', en: 'Kinds of bridges' },
    scene: 'bridge',
    facts: [
      {
        focus: 'beam',
        source: BRIDGE_TYPES_TE,
        text: {
          little: { zh: '最簡單的橋，是一根平平的樑。', en: 'The simplest bridge is one flat beam.' },
          middle: {
            zh: '樑橋的兩頭架在橋墩上。重量壓下來，樑的上面被擠，下面被拉。',
            en: 'A beam bridge rests on piers at each end. A load squeezes the top of the beam and stretches the bottom.',
          },
          big: {
            zh: '樑橋最簡單，也最便宜。重量壓下來時，樑的上面被擠壓，下面被拉長。兩個橋墩離得越遠，樑橋就越不牢。',
            en: 'Beam bridges are the simplest and cheapest to build. A load squeezes the top of the beam and stretches the bottom. The farther apart the piers are, the weaker a beam bridge becomes.',
          },
        },
      },
      {
        focus: 'arch',
        source: BRIDGE_TYPES_TE,
        text: {
          little: { zh: '拱橋彎彎的，像一道彩虹。', en: 'An arch bridge curves up like a rainbow.' },
          middle: {
            zh: '拱橋沿著彎彎的拱，把重量推到兩頭。拱裡的石頭被擠得緊緊的。',
            en: 'An arch bridge carries the weight along its curve to each end. The stones in the arch are squeezed tight.',
          },
          big: {
            zh: '拱橋不是直直往下壓，而是把重量沿著拱推向兩頭。拱裡的石頭互相擠緊，所以站得穩。古羅馬人的拱橋，有的幾乎不用水泥。',
            en: 'An arch bridge does not push straight down. It carries the weight along the curve to the supports at each end. Some Roman arch bridges stand with little or no mortar, held by squeezing alone.',
          },
        },
      },
      {
        focus: 'cables',
        source: BRIDGE_TYPES_TE,
        text: {
          little: { zh: '吊橋的路，吊在長長的鋼索上。', en: 'A suspension bridge hangs from long cables.' },
          middle: {
            zh: '吊橋的鋼索掛在高塔上。路面吊在下面，把鋼索拉得緊緊的。',
            en: 'A suspension bridge has cables over tall towers. The road hangs below and pulls the cables tight.',
          },
          big: {
            zh: '吊橋的大鋼索跨過兩座高塔，兩頭固定在地上，路面吊在下面。斜張橋的鋼索，直接拉到塔上。吊橋能跨過最長的距離。',
            en: 'On a suspension bridge, big cables run over two towers and are tied down at both ends. On a cable-stayed bridge, the cables go straight to the towers. Suspension bridges cross the longest gaps.',
          },
        },
      },
    ],
    deeper: {
      focus: 'cables',
      source: BRIDGE_TYPES_TE,
      text: {
        zh: '現代的拱橋，大多跨過30到457公尺。斜張橋通常跨過152到914公尺。吊橋跨得最遠，可以從610公尺跨到2134公尺。',
        en: 'Most modern arch bridges span 30 to 457 metres. Cable-stayed bridges usually span 152 to 914 metres. Suspension bridges reach farthest, from 610 to 2,134 metres.',
      },
    },
    quiz: {
      question: { zh: '哪一種橋能跨過最長的距離？', en: 'Which kind of bridge can cross the longest gap?' },
      answers: [
        { zh: '吊橋', en: 'A suspension bridge' },
        { zh: '樑橋', en: 'A beam bridge' },
      ],
      correct: 0,
    },
  },
  {
    id: 'beam-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '樑橋為什麼有那麼多橋墩？', en: 'Why do beam bridges have so many piers?' },
    scene: 'beam-bridge',
    facts: [
      {
        focus: 'pier',
        source: BEAM_TYPES_PBS,
        text: {
          little: { zh: '長長的樑橋，要很多橋墩。', en: 'A long beam bridge needs many piers.' },
          middle: {
            zh: '一段樑大約只能跨80公尺。要過更遠，就一段接一段蓋下去。',
            en: 'One beam rarely spans more than about 80 metres. To go farther, builders join many spans in a row.',
          },
          big: {
            zh: '一段樑很少跨過80公尺，因為兩個橋墩中間沒有東西撐著。要跨得更遠，工程師就把很多段樑連起來。這種橋叫做連續樑橋，下面站著一排橋墩。',
            en: 'A single beam rarely spans more than about 80 metres, because nothing holds it up between piers. To go farther, engineers link many beam spans together. This is called a continuous span, and it stands on a long row of piers.',
          },
        },
      },
      {
        focus: 'girder',
        source: BEAM_WIKI,
        text: {
          little: { zh: '樑橋的樑，是用鋼或混凝土做的。', en: 'Beams are made of steel or concrete.' },
          middle: {
            zh: '現代的樑橋，大多用鋼或混凝土做。有的樑像大寫的I，有的像一個空心的盒子。',
            en: 'Modern beam bridges are made of steel, concrete or both. Some beams are shaped like a letter I, others like a hollow box.',
          },
          big: {
            zh: '現代的樑橋，用鋼、混凝土，或兩種一起做。主樑可以做成I字形，也可以做成空心的箱子，叫做箱型樑。混凝土裡常放鋼筋或拉緊的鋼索，讓樑更強。',
            en: 'Modern beam bridges are built of steel, concrete or both. The main beams can be I-shaped or a hollow box, called a box girder. The concrete often has steel bars or tightened steel cables inside.',
          },
        },
      },
      {
        focus: 'viaduct',
        source: BEAM_VIADUCT_WIKI,
        text: {
          little: { zh: '彰化到高雄，高鐵走在一座長橋上。', en: 'One long bridge carries trains from Changhua to Kaohsiung.' },
          middle: {
            zh: '高鐵從彰化到高雄，走在一座約157公里長的橋上。這是世界上最長的橋之一。',
            en: 'From Changhua to Kaohsiung, high-speed trains ride a bridge about 157 km long. It is one of the longest bridges in the world.',
          },
          big: {
            zh: '台灣高鐵的彰化高雄高架橋，大約157公里長。彰化、雲林、嘉義和臺南的高鐵站，都蓋在這座橋上。它從彰化的八卦山，一路蓋到高雄的左營。',
            en: 'The Changhua–Kaohsiung Viaduct of Taiwan High Speed Rail is about 157 km long. The Changhua, Yunlin, Chiayi and Tainan stations all sit on it. It runs from Baguashan in Changhua to Zuoying in Kaohsiung.',
          },
        },
      },
    ],
    deeper: {
      focus: 'viaduct',
      source: BEAM_VIADUCT_WIKI,
      text: {
        zh: '臺灣常有地震，所以這座橋設計成能撐過地震。地震來時，橋上的列車可以安全停下來。跨過斷層的橋段，設計成地面錯動了也不會垮。',
        en: 'Taiwan has many earthquakes, so this bridge is built to resist them. In a quake, trains on it can stop safely. Where it crosses a fault, a crack in the rock, it is built to survive the ground slipping.',
      },
    },
    quiz: {
      question: { zh: '一段樑大約可以跨多遠？', en: 'About how far can one beam span?' },
      answers: [
        { zh: '大約80公尺', en: 'About 80 metres' },
        { zh: '大約2000公尺', en: 'About 2,000 metres' },
      ],
      correct: 0,
    },
  },
  {
    id: 'arch-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '拱橋怎麼站得穩？', en: 'How does an arch bridge stand firm?' },
    scene: 'arch-bridge',
    facts: [
      {
        focus: 'abutment',
        source: ARCH_FORCES_PBS,
        text: {
          little: { zh: '拱的兩頭，有東西把它頂住。', en: 'Strong ends push back to hold the arch.' },
          middle: {
            zh: '拱把重量推向兩頭，兩頭的橋台就用力推回去。這樣拱的腳才不會往外滑開。',
            en: 'The arch pushes its weight out to its two ends. Supports called abutments push back, so the ends do not spread apart.',
          },
          big: {
            zh: '拱被重量擠壓時，會把力傳到兩頭。兩頭的支撐叫做橋台，會把拱推回去。如果沒有橋台，拱的兩腳就會向外張開。',
            en: 'When a load squeezes the arch, the force travels to each end. The supports at the ends, called abutments, push back on the arch. Without them, the ends of the arch would spread apart.',
          },
        },
      },
      {
        focus: 'keystone',
        source: ARCH_WIKI,
        text: {
          little: { zh: '拱最上面那塊石頭，叫拱心石。', en: 'The top stone of an arch is the keystone.' },
          middle: {
            zh: '石拱是用楔形的石塊排成的。正中間最高的那塊，叫做拱心石。',
            en: 'A stone arch is made of wedge-shaped blocks. The block at the very top is the keystone.',
          },
          big: {
            zh: '蓋石拱前，工人先搭一個臨時的架子，叫做拱架。石塊沿著拱架一塊塊排上去，最上面是拱心石。等灰漿乾了，才把拱架拆掉。',
            en: 'Builders first put up a temporary frame called centring. They lay the wedge-shaped stones over it, with the keystone at the top. When the mortar has set, they take the frame away.',
          },
        },
      },
      {
        focus: 'deck',
        source: ARCH_GUANDU_WIKI,
        text: {
          little: { zh: '關渡大橋有紅色的拱。', en: 'Guandu Bridge has big red arches.' },
          middle: {
            zh: '新北的關渡大橋，有紅色的鋼拱。車子從拱的中間開過去。',
            en: 'Guandu Bridge in New Taipei has red steel arches. Cars drive through the arches, not over them.',
          },
          big: {
            zh: '關渡大橋在1983年通車，跨過淡水河。它最長的一跨有165公尺，紅色鋼拱高高拱在路面上。它連接淡水和八里，全長大約809公尺。',
            en: 'Guandu Bridge opened in 1983 and crosses the Tamsui River. Its longest span is 165 metres, under red steel arches. It joins Tamsui and Bali, and is about 809 metres long.',
          },
        },
      },
    ],
    deeper: {
      focus: 'deck',
      source: ARCH_ZHAOZHOU_WIKI,
      text: {
        zh: '中國的趙州橋，是一座大約1400年前蓋的石拱橋。拱的兩肩各開了兩個小拱，讓橋輕了大約15%。大水來時，水也能從小拱流過去。',
        en: 'Zhaozhou Bridge in China is a stone arch bridge built about 1,400 years ago. Each side has two small arches, which make it about 15 percent lighter. In floods, water can also flow through them.',
      },
    },
    quiz: {
      question: { zh: '拱最上面那塊石頭叫什麼？', en: 'What is the top stone of an arch called?' },
      answers: [
        { zh: '拱心石', en: 'The keystone' },
        { zh: '橋墩', en: 'The pier' },
      ],
      correct: 0,
    },
  },
  {
    id: 'suspension-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '吊橋怎麼掛在空中？', en: 'How does a suspension bridge hang in the air?' },
    scene: 'suspension-bridge',
    facts: [
      {
        focus: 'cable',
        source: SUSPENSION_GGB_STATS,
        text: {
          little: { zh: '一條大鋼索，是很多細鋼絲綁成的。', en: 'One big cable is made of many thin wires.' },
          middle: {
            zh: '金門大橋的一條主纜，大約92公分粗。裡面有兩萬七千多條細鋼絲。',
            en: 'Each main cable on the Golden Gate Bridge is about 92 cm thick. Inside are more than 27,000 thin steel wires.',
          },
          big: {
            zh: '美國金門大橋有兩條主纜，每條大約92公分粗。一條主纜裡，有27572條細細的鋼絲。兩條主纜的鋼絲加起來，大約有12萬9千公里長。',
            en: 'The Golden Gate Bridge in the USA has two main cables, each about 92 cm thick. One cable holds 27,572 thin steel wires. All the wire in both cables would stretch about 129,000 km.',
          },
        },
      },
      {
        focus: 'anchorage',
        source: SUSPENSION_FORCES_PBS,
        text: {
          little: { zh: '鋼索兩頭，埋在大大的混凝土塊裡。', en: 'Each cable end is held in a huge concrete block.' },
          middle: {
            zh: '主纜的兩頭，固定在巨大的混凝土塊裡。這些混凝土塊叫做錨碇。',
            en: 'Both ends of the main cables are fixed in huge concrete blocks. These blocks are called anchorages.',
          },
          big: {
            zh: '路面的重量拉著主纜，主纜再把重量壓到兩座塔上。塔撐起大部分的重量，塔被往下壓。主纜的兩頭，牢牢固定在叫做錨碇的混凝土塊裡。',
            en: 'The road’s weight pulls on the cables, and the cables press down on the two towers. The towers hold up most of the weight. The cable ends are locked into solid concrete blocks called anchorages.',
          },
        },
      },
      {
        focus: 'tower',
        source: SUSPENSION_BITAN_WIKI,
        text: {
          little: { zh: '新店的碧潭吊橋，只給人走。', en: 'Bitan Suspension Bridge in Xindian is only for walkers.' },
          middle: {
            zh: '碧潭吊橋在1937年蓋好，跨過新店溪。它有兩座橋塔，現在只給行人走。',
            en: 'Bitan Suspension Bridge was finished in 1937 over the Xindian River. It has two towers, and now only people walk on it.',
          },
          big: {
            zh: '新北的碧潭吊橋在1937年完工，跨過新店溪。它有兩座橋塔，橋長大約187公尺，可以站大約一千人。2013年，它成為新北市的市定古蹟。',
            en: 'Bitan Suspension Bridge in New Taipei was finished in 1937, over the Xindian River. It has two towers, is about 187 metres long and can hold about 1,000 people. In 2013 it became a protected historic site of New Taipei.',
          },
        },
      },
    ],
    deeper: {
      focus: 'cable',
      source: SUSPENSION_AKASHI_WIKI,
      text: {
        zh: '日本明石海峽大橋的中間一跨，將近2000公尺長。它的主纜鋼絲加起來，大約有30萬公里。這麼長的鋼絲，可以繞地球七圈多。',
        en: 'The middle span of Japan’s Akashi Kaikyō Bridge is almost 2,000 metres long. All the wire in its main cables adds up to about 300,000 km. That is enough to wrap around Earth more than seven times.',
      },
    },
    quiz: {
      question: { zh: '吊橋主纜的兩頭固定在哪裡？', en: 'Where are the ends of the main cables fixed?' },
      answers: [
        { zh: '巨大的混凝土塊裡', en: 'In huge concrete blocks' },
        { zh: '河裡的小船上', en: 'On boats in the river' },
      ],
      correct: 0,
    },
  },
  {
    id: 'cable-stayed-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '斜張橋怎麼拉住路面？', en: 'How does a cable-stayed bridge hold up its road?' },
    scene: 'cable-stayed-bridge',
    facts: [
      {
        focus: 'tower',
        source: CABLE_STAYED_DANJIANG_WIKI,
        text: {
          little: { zh: '淡江大橋只有一座高高的塔。', en: 'Danjiang Bridge has just one tall tower.' },
          middle: {
            zh: '淡江大橋在2026年通車，跨過淡水河口。它只有一座塔，大約211公尺高。',
            en: 'Danjiang Bridge opened in 2026 over the mouth of the Tamsui River. It has just one tower, about 211 metres tall.',
          },
          big: {
            zh: '淡江大橋連接淡水和八里，在2026年通車。它只有一座約211公尺高的塔，最長的一跨有450公尺。通車時，它是世界上最長的單塔不對稱斜張橋。',
            en: 'Danjiang Bridge joins Tamsui and Bali and opened in 2026. Its single tower is about 211 metres tall, and its longest span is 450 metres. When it opened, it was the world’s longest single-tower, lopsided cable-stayed bridge.',
          },
        },
      },
      {
        focus: 'stay',
        source: CABLE_STAYED_WIKI,
        text: {
          little: { zh: '鋼索排得像豎琴，或像扇子。', en: 'The cables can look like a harp or a fan.' },
          middle: {
            zh: '有的斜張橋鋼索排得平行，像豎琴的弦。有的從塔頂散開，像一把扇子。',
            en: 'On some bridges the cables run side by side, like harp strings. On others they spread from the tower top, like a fan.',
          },
          big: {
            zh: '斜張橋的鋼索有兩種常見排法。豎琴式的鋼索互相平行，掛在塔的不同高度。扇式的鋼索集中在塔頂附近，塔比較不會被拉彎。',
            en: 'Cable-stayed bridges have two common cable patterns. In a harp, the cables run parallel and meet the tower at different heights. In a fan, they all meet near the top, which bends the tower less.',
          },
        },
      },
      {
        focus: 'deck',
        source: CABLE_STAYED_WIKI,
        text: {
          little: { zh: '路面從塔往兩邊，一段一段長出去。', en: 'The road grows out from the tower, piece by piece.' },
          middle: {
            zh: '工人從塔開始，一段一段往外接路面。每接一段，就掛上新的鋼索拉住它。',
            en: 'Builders start at the tower and add the road piece by piece. Each new piece gets a new cable to hold it.',
          },
          big: {
            zh: '斜張橋可以從塔往外，一段段接出路面。鋼索蓋橋時先撐住新的路面，蓋好後還繼續撐著。它比吊橋硬，車子開過時，路面比較不會彎。',
            en: 'A cable-stayed bridge can be built outward from its tower, piece by piece. The cables hold each new piece while it is built, and keep holding it after. It is stiffer than a suspension bridge, so the road bends less under traffic.',
          },
        },
      },
    ],
    deeper: {
      focus: 'tower',
      source: CABLE_STAYED_KAOPING_WIKI,
      text: {
        zh: '高屏溪斜張橋在1999年通車，是國道3號的一段。它的塔像字母A，大約183公尺高。它最長的一跨有330公尺，跨過高屏溪。',
        en: 'The Kaoping River Cable-Stayed Bridge opened in 1999 on National Freeway 3. Its tower is shaped like the letter A and is about 183 metres tall. Its longest span is 330 metres, over the Kaoping River.',
      },
    },
    quiz: {
      question: { zh: '斜張橋的鋼索可以排成什麼樣子？', en: 'What shapes can a cable-stayed bridge’s cables make?' },
      answers: [
        { zh: '像豎琴或扇子', en: 'Like a harp or a fan' },
        { zh: '像一團毛線', en: 'Like a ball of wool' },
      ],
      correct: 0,
    },
  },
  {
    id: 'truss-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '桁架橋為什麼都是三角形？', en: 'Why are truss bridges full of triangles?' },
    scene: 'truss-bridge',
    facts: [
      {
        focus: 'triangle',
        source: TRUSS_SHAPES_PBS,
        text: {
          little: { zh: '三角形被壓，也不會變形。', en: 'A triangle keeps its shape when you push it.' },
          middle: {
            zh: '四邊形一推就會歪掉。三角形被壓時，邊不會彎，所以很穩。',
            en: 'A rectangle wobbles and folds when you push it. A triangle’s sides do not bend, so it stays firm.',
          },
          big: {
            zh: '長方形是會晃動、不穩的形狀。三角形的每一邊一次只受一種力，所以不會彎。在長方形裡加一根斜桿，就變成兩個三角形，穩多了。',
            en: 'A rectangle is a wobbly, unstable shape. Each side of a triangle feels only one force at a time, so it does not bend. Add a diagonal brace to a rectangle, and it stops flopping over.',
          },
        },
      },
      {
        focus: 'member',
        source: TRUSS_WIKI,
        text: {
          little: { zh: '桁架橋是用很多根鋼條拼起來的。', en: 'A truss bridge is built from many straight bars.' },
          middle: {
            zh: '桁架裡的每根鋼條，不是被拉，就是被壓。這樣用材料很省，橋又很強。',
            en: 'Each bar in a truss is either pulled or pushed. This uses little material, yet the bridge is strong.',
          },
          big: {
            zh: '桁架是一根根桿子接成的三角形。每根桿子被拉、被壓，或兩種都有。因為很省材料，桁架橋蓋起來比較便宜，以前常拿來給火車過河。',
            en: 'A truss is made of bars joined into triangles. Each bar is pulled, pushed, or sometimes both. Trusses use material well, so they are cheap to build, and many railway bridges use them.',
          },
        },
      },
      {
        focus: 'deck',
        source: TRUSS_WIKI,
        text: {
          little: { zh: '路面可以在桁架上面，也可以在裡面。', en: 'The road can go on top or inside.' },
          middle: {
            zh: '有的桁架橋，路面放在桁架上面。有的路面穿過桁架中間，像走進鋼鐵隧道。',
            en: 'On some truss bridges, the road sits on top of the truss. On others, it runs through the middle, like a steel tunnel.',
          },
          big: {
            zh: '路面放在桁架頂上的，叫上承式桁架。桁架在路面上方和下方都有的，叫下承式桁架。車子開在下承式桁架裡，兩邊和頭上都是三角形。',
            en: 'When the road sits on top, it is a deck truss. When the truss is both above and below the road, it is a through truss. In a through truss, there are triangles on both sides and overhead.',
          },
        },
      },
    ],
    deeper: {
      focus: 'deck',
      source: TRUSS_XILUO_WIKI,
      text: {
        zh: '雲林的西螺大橋，是紅色的下承式鋼桁架橋，車子在桁架裡開了很多年。它大約1939公尺長，在1953年通車。剛完工時，它被叫做「遠東第一大橋」。',
        en: 'Xiluo Bridge in Yunlin is a red steel through truss, and cars drove inside it for many years. It is about 1,939 metres long and opened in 1953. When it was new, people called it the greatest bridge in the Far East.',
      },
    },
    quiz: {
      question: { zh: '桁架橋為什麼用三角形？', en: 'Why do truss bridges use triangles?' },
      answers: [
        { zh: '三角形被壓也不會變形', en: 'Triangles keep their shape' },
        { zh: '三角形比較好看', en: 'Triangles look prettier' },
      ],
      correct: 0,
    },
  },
  {
    id: 'cantilever-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '懸臂橋怎麼伸出手臂？', en: 'How does a cantilever bridge reach out?' },
    scene: 'cantilever-bridge',
    facts: [
      {
        focus: 'arm',
        source: CANTILEVER_BASICS_PBS,
        text: {
          little: { zh: '懸臂橋的手臂，像跳水板伸出去。', en: 'Its arms stick out like diving boards.' },
          middle: {
            zh: '懸臂橋從橋墩兩邊，伸出硬硬的手臂。手臂像跳水板，只有一頭被撐住。',
            en: 'Stiff arms reach out from both sides of each pier. Like diving boards, they are held at one end only.',
          },
          big: {
            zh: '懸臂橋的手臂從兩座橋墩的兩邊伸出來，叫做懸臂。斜斜的鋼管從橋墩上下撐住手臂。這些手臂像跳水板，只有一頭被撐住。',
            en: 'On a cantilever bridge, stiff arms reach out from both sides of two piers. Slanted steel tubes from the top and bottom of each pier hold the arms in place. Like diving boards, the arms are held at one end only.',
          },
        },
      },
      {
        focus: 'center-span',
        source: CANTILEVER_FORTH_WIKI,
        text: {
          little: { zh: '兩隻手臂一起抬著中間那段橋。', en: 'Two arms hold up the middle piece.' },
          middle: {
            zh: '兩邊的懸臂伸向對方。它們一起抬著中間短短的一段橋。',
            en: 'Arms from two piers reach toward each other. Together they hold up a short middle span.',
          },
          big: {
            zh: '蘇格蘭的福斯橋是一座懸臂鐵路橋，在1890年通車。每個主跨都由兩隻懸臂，抬著中間一段桁架。每個主跨大約520公尺長。',
            en: 'The Forth Bridge in Scotland is a cantilever railway bridge that opened in 1890. In each main span, two cantilever arms hold a truss in the middle. Each main span is about 520 metres long.',
          },
        },
      },
      {
        focus: 'pier',
        source: CANTILEVER_WIKI,
        text: {
          little: { zh: '懸臂橋不用在水裡搭架子。', en: 'Builders need no props in the water below.' },
          middle: {
            zh: '每隻懸臂都從橋墩往外蓋，下面不用撐著。所以很深的河谷也能蓋。',
            en: 'Each arm is built outward from its pier, with nothing holding it up below. So it can cross deep valleys.',
          },
          big: {
            zh: '橋墩兩邊的懸臂互相平衡，像蹺蹺板一樣。蓋的時候從橋墩往外延伸，下面不用臨時支架。所以懸臂橋適合跨過很難蓋的深谷。',
            en: 'The arms on each side of a pier balance each other, like a seesaw. They are built outward from the pier with no temporary props below. So cantilever bridges suit hard places, like deep gorges.',
          },
        },
      },
    ],
    deeper: {
      focus: 'center-span',
      source: CANTILEVER_FORTH_WIKI,
      text: {
        zh: '1887年，工程師用三個人示範福斯橋怎麼受力。兩個人坐在椅子上伸出手臂，當作懸臂。日本工程師渡邊嘉一坐在中間，當作中間那段橋。',
        en: 'In 1887, engineers used three people to show how the Forth Bridge works. Two men sat on chairs, arms out, as the cantilevers. Japanese engineer Kaichi Watanabe sat between them as the middle span.',
      },
    },
    quiz: {
      question: { zh: '懸臂橋的手臂像什麼？', en: 'What are a cantilever bridge’s arms like?' },
      answers: [
        { zh: '跳水板', en: 'Diving boards' },
        { zh: '彩虹', en: 'Rainbows' },
      ],
      correct: 0,
    },
  },
  {
    id: 'movable-bridge',
    category: 'tech',
    inside: 'bridge',
    title: { zh: '橋為什麼會打開？', en: 'Why do some bridges open?' },
    scene: 'movable-bridge',
    facts: [
      {
        focus: 'bascule',
        source: MOVABLE_TOWER_WIKI,
        text: {
          little: { zh: '倫敦塔橋的路面，可以翹起來。', en: 'Tower Bridge’s road can tip up into the air.' },
          middle: {
            zh: '倫敦塔橋在1894年開放。兩片路面各自往上翹，讓大船開過去。',
            en: 'Tower Bridge in London opened in 1894. Its two halves of road tip up so ships can pass.',
          },
          big: {
            zh: '倫敦塔橋的兩片路面，每片大約1000公噸重。它們有配重平衡，所以五分鐘就能升起來。路面可以翹到82度，幾乎直立。',
            en: 'Each half of Tower Bridge’s road weighs about 1,000 tonnes. Counterweights balance them, so they can rise in five minutes. They tip up to 82 degrees, almost straight up.',
          },
        },
      },
      {
        focus: 'swing',
        source: MOVABLE_DAGANG_WIKI,
        text: {
          little: { zh: '高雄的大港橋，會轉開讓船過。', en: 'Great Harbour Bridge in Kaohsiung swings aside for boats.' },
          middle: {
            zh: '高雄港的大港橋，在2020年啟用。它的橋面會水平轉開，讓船開過去。',
            en: 'Great Harbour Bridge at Kaohsiung Port opened in 2020. Its deck turns sideways to let boats through.',
          },
          big: {
            zh: '高雄的大港橋是一座會旋轉的斜張橋，只給行人和腳踏車走。橋面從打開到合起來，大約要3分鐘。它是臺灣第一座會旋轉的行人跨港大橋。',
            en: 'Great Harbour Bridge in Kaohsiung is a cable-stayed bridge that turns, for people on foot and bikes. Its deck takes about three minutes to swing from open to closed. It is Taiwan’s first turning footbridge across a harbour.',
          },
        },
      },
      {
        focus: 'lift',
        source: MOVABLE_WIKI,
        text: {
          little: { zh: '有的橋，整段路面會直直升高。', en: 'Some bridges lift the whole road straight up.' },
          middle: {
            zh: '升降橋的兩頭各有一座塔。鋼索和配重，把整段路面直直拉上去。',
            en: 'A lift bridge has a tower at each end. Cables and counterweights pull the whole deck straight up.',
          },
          big: {
            zh: '垂直升降橋的路面，掛在兩座塔之間的鋼索上。鋼索另一頭有配重，所以拉起路面不用太大力。路面直直升高，船就從下面開過去。',
            en: 'On a vertical-lift bridge, the deck hangs from cables between two towers. Counterweights on the other ends of the cables make lifting easy. The deck rises straight up, and boats pass underneath.',
          },
        },
      },
    ],
    deeper: {
      focus: 'bascule',
      source: MOVABLE_WIKI,
      text: {
        zh: '橋可以蓋得很高讓大船過，但要很高的橋墩和很長的引道。做成會動的橋，就不用蓋那麼高，比較省錢。船過去以後，橋再放下來讓車走。',
        en: 'A bridge could be built high enough for big ships, but it would need tall piers and long ramps. A bridge that moves can stay low, so it costs less. After a ship passes, the bridge closes again for traffic.',
      },
    },
    quiz: {
      question: { zh: '為什麼有的橋會打開？', en: 'Why do some bridges open?' },
      answers: [
        { zh: '讓船從下面開過去', en: 'To let boats pass' },
        { zh: '讓橋休息一下', en: 'To let the bridge rest' },
      ],
      correct: 0,
    },
  },
]
