# Wonder Book 好奇百科: which topics to add next

Research date: 2026-12-29. Read-only. No project file changed.
Input: (a scratch file from the study, not kept) (170 topics, 11 categories:
body 37, tech 27, space 20, weather 16, ocean 14, animals 12, earth 11, physics 10, construction 9, kitchen 8, dinosaurs 6).
Kid-safe rules: `wonderBook/README.md` lines 93–95.

**Rule for this report:** I cite only pages that I opened in this session. "Unknown" means I did not verify it.
"Not opened" marks a figure that I saw only as a citation inside another page.

---

## 0. Current state, decisions, what was not checked, assumptions

- **State:** Report done. 3 new categories (21 starter topics) + 20 topics for existing categories. Top 10 ranked in section 4.
- **Decisions:** I picked Plants, Safety and Matter as the new categories. I left History and Math as options only (section 3c).
- **Not checked:**
  - Wonderopolis' "most popular wonders" list. The site redirects to a closure notice. I found no ranked list. Unknown.
  - NOAA SciJinks (`scijinks.gov` did not resolve), NIH NINDS sleep page (403), US Forest Service pages (403), MyPlate (did not resolve).
  - The Chouinard (2007) monograph itself (PubMed page needed cookies).
  - Each source's licence for images or video. I checked only that the page says the claim.
- **Assumptions:** 1–2 年級 = 生活課程 (第一學習階段). 3–4 年級 = 第二學習階段 (code Ⅱ). 5–6 年級 = 第三學習階段 (code Ⅲ). The NAER PDF states this split.

---

## 1. Evidence of demand

### 1a. Taiwan 108課綱, 自然科學領域 (國小 3–6 年級)

Source (opened, PDF pp. 14–20): 國家教育研究院, 十二年國民基本教育課程綱要 國民中小學暨普通型高級中等學校—自然科學領域
<https://www.naer.edu.tw/upload/1/16/doc/820/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-自然科學領域.pdf>
The PDF states that 3–6 年級 has 3 periods a week of 自然科學 and that it follows on from 生活課程.

The 學習內容 table groups items under 3 課題 and 9 cross-subject concepts. These are the themes that matter for Wonder Book. "Covered?" compares each one with topics.tsv.

| Code | Theme (short) | Grade | Covered in topics.tsv? |
|---|---|---|---|
| INa-Ⅱ-4, INc-Ⅱ-6 | Matter changes state with temperature; water's 3 states; capillary action (毛細現象) | 3–4 | Partly (snowflake, clouds). No states-of-matter topic. No capillary topic. |
| INa-Ⅱ-7 | Living things need energy, sunlight, air, water and soil | 3–4 | No plant topic at all |
| INa-Ⅲ-9 | Plants get their food by photosynthesis | 5–6 | **No** |
| INa-Ⅲ-10, INc-Ⅲ-9 | Energy flows through food chains; ecosystems | 5–6 | **No** (krill and the ocean topics touch on it) |
| INb-Ⅱ-3 | Siphon; connected vessels | 3–4 | No |
| INb-Ⅱ-6, INb-Ⅲ-7 | Plant parts: root, stem, leaf, flower, fruit, seed; special structures | 3–6 | **No** |
| INb-Ⅱ-5, INb-Ⅲ-6, INb-Ⅲ-8 | Animal body forms; form fits behaviour; classification | 3–6 | Partly (12 animal topics) |
| INb-Ⅲ-3 | Friction | 5–6 | No |
| INb-Ⅲ-5, INc-Ⅲ-7 | Cells; organ systems | 5–6 | Organs yes (body 37). Cells **no** |
| INc-Ⅱ-9, INd-Ⅲ-8 | Rock, sand and soil; soil comes from weathered rock and remains of living things; fossils | 3–6 | Rocks, fossils yes. Soil **no** |
| INc-Ⅱ-10 | Sky objects rise in the east; the Moon has phases; stars differ in brightness | 3–4 | The Moon, stars yes. Phases are only one upper-level fact |
| INc-Ⅲ-11 | Rocks are made of minerals | 5–6 | No |
| INc-Ⅲ-12 | Water in the air, sea, lakes and underground | 5–6 | Groundwater **no** |
| INc-Ⅲ-13, INc-Ⅲ-14 | Sunrise and sunset move with the seasons; the night sky changes with the seasons | 5–6 | Seasons yes. Constellations **no** |
| INd-Ⅱ-7, INd-Ⅲ-7 | Weather forecasts; weather maps with highs, lows, fronts (鋒面), typhoon symbols | 3–6 | Typhoon, cold air yes. Forecast and fronts / 梅雨 **no** |
| INd-Ⅲ-4 | Children look like their parents, but not exactly | 5–6 | No |
| INd-Ⅲ-9 | Water, wind and waves erode, carry and drop sand and soil | 5–6 | Rivers, waves partly |
| INe-Ⅱ-2, INe-Ⅱ-3, INe-Ⅲ-2 | Dissolving; burning, rust (生鏽), fermentation (發酵) | 3–6 | **No** chemistry topic |
| INe-Ⅱ-4, INe-Ⅲ-5 | Acids and bases; flowers and leaves change colour with them | 3–6 | No |
| INe-Ⅱ-5, INe-Ⅲ-6 | Sound; animals use sounds to communicate; pitch; music and noise | 3–6 | Sound yes |
| INe-Ⅲ-8 | Refraction; a magnifier focuses light and makes images | 5–6 | No |
| INe-Ⅲ-11 | Animals feed, breed, protect themselves and pass messages | 5–6 | Partly |
| INe-Ⅱ-11, INe-Ⅲ-12 | Environment changes affect plant growth and where animals live | 3–6 | No |
| INe-Ⅲ-13 | Parasitism, symbiosis (共生), competition | 5–6 | Clownfish only |
| INf-Ⅱ-6, INf-Ⅲ-5 | Earthquakes: prepare to reduce harm; Taiwan's natural disasters and how to take shelter | 3–6 | Earthquake, typhoon yes. "What to do" is only the last line of each |
| INg-Ⅱ-3 | Cut waste, recycle, save energy | 3–4 | Garbage truck only |
| INg-Ⅲ-2 | Introduced species can harm ecosystems | 5–6 | No |

### 1b. Taiwan 108課綱, 生活課程 (國小 1–2 年級)

Source (opened, ODT, 附錄三 "主題教學設計之內容參考素材"): 國家教育研究院, 十二年國民基本教育課程綱要 國民小學—生活課程
<https://www.naer.edu.tw/upload/1/16/doc/813/十二年國民基本教育課程綱要國民小學─生活課程.odt>

生活課程 is taught by themes, so it lists sample material, not set topics. The science-related lines:

- **A-I-1:** Grow plants and raise animals. Learn that living things need sunlight, air, water and food.
- **A-I-2:** Observe change over time: a plant or animal growing, the weather, the school.
- **B-I-1:** Compare the shapes of plants and animals. Their shapes help them survive.
- **B-I-3:** Littering, wasting water and too many plastic bags harm the environment. Practise recycling and sorting rubbish.
- **C-I-1:** Weather (hot, cold, sunny, cloudy) depends on the sun, wind, clouds and rain. Shadows change with the sun. Bubbles, magnets, wind and water toys. Light travels straight and reflects. Music and noise.
- **E-I-1 (safety):** "覺察生活中的危險情境…預防危險的發生（如：安全的使用遊樂器材、走廊不奔跑、偏僻角落不逗留、小心陌生人/身邊人的誘惑、災害發生時的避難逃生等）". In English: notice danger at home, at school and outside, including natural disasters, and know how to take shelter.
- The same document lists 安全教育, 防災教育 and 海洋教育 ("重視水域安全", 海E1–E2) as issues that every subject must include.

**Finding:** Plants are named in 生活 A-I-1, A-I-2 and B-I-1 and in 自然 INa, INb and INe. Safety is named in 生活 E-I-1 and 自然 INf-Ⅱ-6 / INf-Ⅲ-5. Wonder Book has no Plants category and no Safety category.

### 1c. What children ask: research

1. **Swirski, Yarden & Baram-Tsabari (2018),** *Int. J. Science Education* 40(10). Opened (author PDF):
   <https://ayeletlab.net.technion.ac.il/files/2019/10/Does-interest-have-an-expiration-date.pdf>
   - In two big sets of questions that Israeli children asked on their own (1,676 to a TV show in 2004; 7,792 at a 2014 exhibition for ages 5–12), **biology was the largest field**: 49.6% in 2004 and 56.9% in 2014 (Table 7). Astrophysics was 12.2% and 14.2%. Technology fell from 25% to 7.7%. (I read these numbers from a text extraction of the PDF table. Check them against the table before you quote them.)
   - **Most-asked questions in 2014 (Table 8).** Boys (n=3,715) and girls (n=4,077) shared most of their top 10:
     "Why can't we fly like birds?" (#1 for both: 194 and 227 times);
     "Why do we die / don't we live forever?"; "Why do we need to sleep?"; "Why do we need food / water?";
     "Why do we need to grow up?"; "Is there life in space?"; "Why is the Earth round?"; "Why / how does the Earth rotate?";
     "Why do we dream?"; "Why do we fart?"; "Why are people different from each other?"; "Why are there clouds?"; "Why do babies cry?".
   - Children aged 8 and under asked most about **teeth** (3.4%), **inventions** (1.7%) and **clouds** (1.4%).
   - Interest in zoology fell with age. Interest in human biology rose.
   - In school questionnaires (2007 and 2016), "Is there life on other planets?" was the most popular question both years.
2. **Frazier, Gelman & Wellman (2009),** *Child Development* 80(6). Opened: <https://pmc.ncbi.nlm.nih.gov/articles/PMC2784636>
   - Preschoolers (ages 2–5) want real causes. They asked again when they got a non-answer (24.0% of the time, against 9.4% after an explanation).
   - It cites Chouinard (2007): explanation requests rise from 4% of questions at age 2;0–2;5 to about 30% by age 5 (not opened at source).
   - **Design point:** every fact needs a "because". A bare label is not enough.
3. **The Conversation, "Curious Kids"** (children's own questions, 344 articles). Opened the listing page: <http://theconversation.com/topics/curious-kids-us-74795>
   Recent questions: blinking, farts, animals and language, the first animal, salamander limbs, ice cubes cooling a drink, how muscles contract, hurricanes and rain.
   This matches Wonder Book's body-topic strength.
4. **Wonderopolis** closed on 31 July 2025 with "over 2,900 Wonders of the Day". Opened: <https://familieslearning.org/blog/ncfls-digital-learning-platform-wonderopolis-to-close/>
   That page gives no popularity list. **Most popular wonders: unknown.**
5. Talker Research / Lightbridge Academy (2,000 US parents of children aged 0–6, Oct 2025). Opened: <https://www.scrippsnews.com/life/but-why-survey-finds-parents-answer-an-average-of-46-questions-from-their-young-kids-a-day>
   Children ask about rain, worms, weather, bugs and elevators. **Weak evidence:** the survey is commercial and gives no percentages.

---

## 2. Gaps

### 2a. Missing whole categories

| Category | Curriculum line | Question evidence | Rivals (图解万物) | Verdict |
|---|---|---|---|---|
| **植物 Plants** | 生活 A-I-1, A-I-2, B-I-1; 自然 INa-Ⅱ-7, INa-Ⅲ-9, INb-Ⅱ-6, INb-Ⅲ-7, INe-Ⅱ-11 | Biology is about half of all questions (Swirski 2018) | 植物王國 | **Biggest gap. Add.** |
| **安全與防災 Safety** | 生活 E-I-1; 自然 INf-Ⅱ-6, INf-Ⅲ-5; 安全教育, 防災教育, 海洋教育 issues | Not a "why" question. Parents and schools ask for it. | 校園與居家安全; 戶外·網路與災害安全 | **Add.** Taiwan-specific value. |
| **物質與變化 Matter & change** (chemistry) | INa-Ⅱ-4, INc-Ⅱ-6, INe-Ⅱ-2/3/4, INe-Ⅲ-2/3/5 (5 lines, 0 topics today) | 2014 examples: "How do matches work?", "Why is it impossible to break a diamond?" | inside 科學與技術 | **Add**, or fold into kitchen and physics (see 3a-3) |
| 歷史與人文 History | 自然 INf-Ⅲ-1 (scientists' work) only | 2004 history questions were set aside as non-science; inventions are 1.7% for ages ≤8 | 歷史與人文 | Later. Sensitive (section 3c). |
| 數學與邏輯 Math | Not checked (I did not open the 數學 curriculum) | Unknown | 數學與邏輯 | Later. Hard to source at NASA/NOAA level. |

### 2b. Missing topics inside existing categories (top items)

- **space:** life beyond Earth; why Earth is round; day and night (Earth spins); Moon phases; constellations; black holes.
- **body:** dreams; why we need food (vegetables, fruit); cells; why we look like our parents (genes).
- **animals:** how birds fly; food chains; camouflage; migration (black-faced spoonbill); earthworms.
- **earth:** soil; groundwater; minerals.
- **weather:** forecasts; 梅雨 plum rains and fronts.
- **physics:** friction; magnifiers and refraction.
- **tech:** recycling.

---

## 3. Proposals

Ages: **S** = 4–6, **M** = 7–9, **U** = 10–12. "Source ✓" = I opened it and it says the claim.

### 3a. New categories

#### 3a-1. 植物 Plants (8 starter topics)

| # | id | zh / en | Ages | Why | Source ✓ | Scene idea |
|---|---|---|---|---|---|---|
| P1 | seed-sprout | 種子怎麼長成植物？ / How does a seed grow into a plant? | S–M | 生活 A-I-1; INb-Ⅱ-6 | Univ. of Illinois Extension, Great Plant Escape: "All seeds need water, oxygen, and proper temperature" <https://web.extension.illinois.edu/gpe/case3/c3facts3.html> | A bean in a clear cup swells; root goes down, shoot goes up; drag a "days" slider |
| P2 | photosynthesis | 葉子怎麼做食物？ / How do leaves make food? | M–U | INa-Ⅲ-9 | NASA Glenn glossary <https://www.grc.nasa.gov/www/k-12/Aero2000/studweb/glossary/photosyn.html>; TeachEngineering (Grade 5–7) <https://www.teachengineering.org/lessons/view/duk_photo_mary_less> | Sunbeams, water up the stem, CO₂ in through leaf pores, sugar and O₂ bubbles out |
| P3 | roots-water | 植物怎麼喝水？ / How do plants drink? | S–M | INb-Ⅱ-6, INc-Ⅱ-6 (capillary) | USGS, Capillary Action and Water: "Capillary action helps bring water up into the roots" <https://www.usgs.gov/special-topics/water-science-school/science/capillary-action-and-water> | Celery in coloured water; colour climbs the stalk (try-it: celery + food colour, cold water) |
| P4 | flowers-pollen | 花為什麼要找蜜蜂？ / Why do flowers need bees? | S–M | INb-Ⅱ-6; links to honeybee | Eden Project: "The pollen fertilises egg cells to make seeds" <https://www.edenproject.com/learn/for-everyone/what-is-pollination-a-diagram-for-kids> | A bee goes flower to flower; yellow dots ride along; the flower turns into a fruit |
| P5 | seed-travel | 種子怎麼去旅行？ / How do seeds travel? | S–M | INb-Ⅲ-7 (special structures) | Science Learning Hub (NZ Govt): "wind, water, animals, explosion and fire" <https://www.sciencelearn.org.nz/resources/103-seed-dispersal> | Dandelion parachutes, a coconut floating, a burr on a dog, a pod popping (no fire shown) |
| P6 | leaf-colours | 葉子為什麼會變黃變紅？ / Why do leaves turn yellow and red? | M | 生活 A-I-2 (change over time) | SUNY ESF: "The chlorophyll breaks down, the green color disappears" <https://www.esf.edu/ecenter/eis/leaves.php> | Green fades away and yellow shows through; Taiwan example: 楓香, 台灣欒樹 (Taiwan example not sourced yet) |
| P7 | mimosa | 含羞草為什麼一碰就合起來？ / Why does the sensitive plant fold up? | S–M | INe-Ⅱ-10 (react to stimuli); B-I-1 | BBC Science Focus (closing reduces leaf area for grazers) <https://www.sciencefocus.com/nature/why-do-mimosa-plants-close-when-touched/>. **Weak**: a magazine, and it does not give the water-pressure mechanism. Needs a botanic-garden source. | Tap a leaflet and the row folds like a fan |
| P8 | tree-rings | 樹的年輪會說話 / What tree rings tell us | M–U | INd-Ⅱ-3 (life span), INc-Ⅲ-4 (measuring) | NOAA NCEI: "it adds a new ring around its waistline each year"; wide rings in wet years <https://www.ncei.noaa.gov/news/how-can-tree-rings-teach-us-about-climate> | Slice a trunk; count rings; a dry year makes a thin ring |

**Strongest case against a Plants category:** plants move slowly, so the animated scenes are less lively than animals. Many 4-year-olds are less keen on them. The 2004 data show 72% of biology questions were about animals.
**Answer:** the curriculum names plants at every grade, and time-lapse scenes (sprouting, folding mimosa) fix the "slow" problem.

#### 3a-2. 安全與防災 Safety (7 starter topics)

Each topic is calm, has no blood, fire flames or injured people on screen, and ends with "what to do". The README rule says: "hazards … are calm and end with what to do".

| # | id | zh / en | Ages | Why | Source ✓ | Scene idea |
|---|---|---|---|---|---|---|
| S1 | quake-drill | 地震來了：趴下、掩護、穩住 / Earthquake: Drop, Cover, Hold On | S–U | INf-Ⅱ-6; 生活 E-I-1 | Ready.gov: "Drop where you are onto hands and knees… Cover your head and neck… Hold until the shaking stops" <https://www.ready.gov/earthquakes>; 臺中市教育局 page quoting 消防署 "趴下、掩護、穩住" and the in-bed advice <https://www.tc.edu.tw/page/eba0fe24-e3d1-4d56-9953-5fe5796f71d1/unit-doc-content?id=4580> | Gentle shake; a bear cub drops, gets under a table, holds a leg; tap to practise |
| S2 | fire-escape | 失火了怎麼逃？ / What to do if there is a fire | M–U | 生活 E-I-1 (避難逃生); 安全教育 | 火場求生常見錯誤觀念 PDF on 高雄市政府 server (exact publishing unit not shown): go down, not up; if smoke is outside, **close the door**; stay low under smoke; do not hide in the bathroom <https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/261/relfile/15858/150368/94dbd762-4f88-4ee3-bda2-1049be46efc8.pdf> | Grey smoke (no flames) along the ceiling; a child stays low and goes out; a closed door holds smoke back |
| S3 | rip-current | 海邊的離岸流 / Rip currents at the beach | M–U | 海洋教育 海E1 "重視水域安全" | NOAA Ocean Service: "don't fight it! Swim parallel to the shore" <https://oceanservice.noaa.gov/facts/ripcurrent.html>; NWS: "Only swim at a beach with lifeguards" <https://www.weather.gov/safety/ripcurrent> | A top-down beach; a calm "river" of water goes out; a swimmer goes sideways, waves an arm |
| S4 | heat-safety | 太熱了！怎麼不中暑 / Staying safe in hot weather | S–M | 生活 E-I-1; INf-Ⅱ-4 (seasons and life) | 衛福部 國民健康署 2024-06-20: 保持涼爽, 補充水分 (no big gulps of ice water or sugary drinks), avoid 10:00–14:00 <https://www.mohw.gov.tw/cp-16-79099-1.html> | A sun meter rises; a child moves to shade, sips water, puts on a hat |
| S5 | uv-sun | 看不見的紫外線 / Invisible UV light | M–U | INe-Ⅲ-7 (sunlight has many colours) | 中央氣象署 紫外線知識 PDF: UV is about 7% of sunlight; index ≤2 low … ≥11 danger (WHO scale) <https://www.cwa.gov.tw/V8/assets/pdf/fcst/data/MFC_uviknowledge.pdf> | Split the sunbeam into colours; a hidden purple band; the UV index dial changes with cloud |
| S6 | mosquito | 蚊子從哪裡來？巡倒清刷 / Where do mosquitoes come from? | S–M | INd-Ⅱ-3 (life cycle); INf-Ⅱ-5 | 疾管署 news 2023-08-31: 白線斑蚊 spreads dengue; "巡、倒、清、刷" removes standing water <https://mohw.gov.tw/cp-2704-75805-1.html> | Water in a plant saucer → wrigglers → mosquito; the child tips the water out and the cycle stops |
| S7 | cross-road | 安全過馬路 / Crossing the road safely | S | 生活 E-I-1, B-I-2 (traffic near home) | **Source unknown.** NHTSA returned 403. 交通部 168 site not opened. The CNA news article was only seen in search results. Needs a 交通部 or 警政署 page before writing. | A zebra crossing; stop, look left-right, listen; a turning car waits |

**Strongest case against a Safety category:** Wonder Book is a "wonder" app. Safety rules are not things children wonder about. Rules can feel like school, and scary scenes break the calm tone.
**Answer:** each topic can open with a real "why" (Why does smoke go up? Why does the beach water pull out?) and then end with the action. If Hank disagrees, put S1/S3/S4 inside earth/ocean/body as "what to do" topics instead.

#### 3a-3. 物質與變化 Matter & change (6 starter topics)

| # | id | zh / en | Ages | Why | Source ✓ | Scene idea |
|---|---|---|---|---|---|---|
| M1 | dissolving | 糖跑到哪裡去了？ / Where did the sugar go? | S–M | INe-Ⅱ-2, INe-Ⅱ-3 | USGS, Water, the Universal Solvent: water molecules "pull the sodium and chloride ions apart" <https://www.usgs.gov/special-topics/water-science-school/science/water-universal-solvent> | Zoom into a glass: water "hands" pull salt grains apart (try-it: salt or sugar in cold vs room-temperature water, no hot water) |
| M2 | three-states | 冰、水、水蒸氣 / Ice, water and steam | S–M | INa-Ⅱ-4, INc-Ⅱ-6 | NASA Glenn, Phases of Matter <https://www.grc.nasa.gov/www/k-12/airplane/state.html> | Particles hold hands (ice), slide (water), fly apart (gas). No kettle in the try-it: use an ice cube melting on a plate |
| M3 | paper-towel | 紙巾為什麼會把水吸上來？ / Why does a paper towel drink water? | S–M | INc-Ⅱ-6 毛細現象 | USGS, Capillary Action (as P3) | Water climbs a towel strip between two cups (safe try-it) |
| M4 | rust | 鐵為什麼會生鏽？ / Why does iron rust? | M–U | INe-Ⅲ-2 | RSC Education: "water and air (actually oxygen in the air) are essential for rusting" <https://edu.rsc.org/experiments/what-causes-iron-to-rust/434.article> | Three nails: dry, in water, in air and water; only one goes orange-brown |
| M5 | bread-rise | 麵包為什麼會膨起來？ / Why does bread dough puff up? | M | INe-Ⅱ-2, INe-Ⅲ-2 發酵 | **Source unknown.** Only magazine and recipe sites came up. Needs a university or museum page. | Tiny yeast eat sugar and blow CO₂ bubbles; the dough rises. No oven in the try-it. |
| M6 | cabbage-colours | 紫色高麗菜變魔術 / Purple cabbage colour magic | M–U | INe-Ⅱ-4, INe-Ⅲ-5 酸鹼 | **Source unknown.** The ACS page came back empty. | Drops of lemon juice turn it pink; baking soda turns it green. ⚠ The usual recipe boils cabbage. The try-it must use a grown-up-made juice or a cold blender method. |

**Strongest case for the other option (no new category):** 3 of the 6 fit inside existing categories (M2 and M3 into physics, M5 into kitchen). Fewer categories keep the home screen simple for 4-year-olds.
**Case for a category:** INe holds 5 chemistry lines and there are 0 topics today. A visible "Matter" shelf shows parents and teachers the curriculum is covered.

### 3b. 20 topics for existing categories

| # | Cat | id | zh / en | Ages | Why | Source ✓ | Scene idea |
|---|---|---|---|---|---|---|---|
| E1 | animals | bird-flight | 鳥為什麼會飛？ / How do birds fly? | S–U | **#1 question for both boys and girls** (Swirski 2018, Table 8); INb-Ⅲ-6 | Smithsonian NMNH Q?rius, About Birds: Locomotion: feathers "generate lift like airplane wings", flapping gives thrust, "thin-walled, hollow bones" <https://qrius.si.edu/taxonomy/term/12121> | A bird and a child side by side; wing vs arm; hollow bone cutaway; links to airplane and birds-are-dinosaurs |
| E2 | space | life-in-space | 外星有生命嗎？ / Is there life on other planets? | M–U | Most popular FAQ in 2007 and 2016; #6 boys 2014 | NASA Astrobiology: "where it might exist elsewhere"; Perseverance, Europa Clipper <https://science.nasa.gov/astrobiology/> | A rover sniffs Mars rocks; Europa's ice; answer "not found yet, we are looking" |
| E3 | space | earth-round | 地球為什麼是圓的？ / Why is Earth round? | S–M | #6–7 question 2014 | NASA Space Place: "A planet's gravity pulls equally from all sides" <https://spaceplace.nasa.gov/planets-round/en/> | Clay pieces pulled together from all sides into a ball |
| E4 | space | day-night | 為什麼有白天和黑夜？ / Why do we have day and night? | S–M | #8–10 question ("why/how does Earth rotate"); INc-Ⅱ-10 | NASA Earth facts: "completes one rotation every 23.9 hours" <https://science.nasa.gov/earth/facts/>. **Partial**: the page does not explain day/night directly. Add a second source. | Spin a globe under a lamp; Taiwan moves into the light |
| E5 | space | moon-phases | 月亮為什麼會變形？ / Why does the Moon change shape? | S–M | INc-Ⅱ-10 月亮有盈虧 | NASA Space Place, What Are the Moon's Phases? <https://spaceplace.nasa.gov/moon-phases/en/> | A month slider; the Moon circles Earth; lit half seen from Earth. (Extends the-moon fact 1 upper.) |
| E6 | space | constellations | 星座是什麼？ / What are constellations? | M | INc-Ⅲ-14 四季星空 | NASA Space Place, What Are Constellations? <https://spaceplace.nasa.gov/constellations/en/> | Join dots into shapes; the sky turns with the seasons. ⚠ Keep to astronomy and leave out horoscopes. |
| E7 | space | black-hole | 黑洞是什麼？ / What is a black hole? | M–U | Top astrophysics interest (Swirski 2018: black holes, Big Bang, stars) | NASA Space Place, What Is a Black Hole? <https://spaceplace.nasa.gov/black-holes/en/> | A star squeezes into a tiny dot; light bends around it. Calm tone: "far away, cannot reach us" |
| E8 | body | dreams | 我們為什麼會做夢？ / Why do we dream? | S–U | #8–10 question 2014 | **Source unknown.** NIH NINDS "Brain Basics: Understanding Sleep" returned 403; the KidsHealth dream page is gone. Could become a 4th fact of `sleep`. | Sleep stages as a night-time train; REM carriage has pictures |
| E9 | body | why-eat | 為什麼要吃蔬菜水果？ / Why do we need vegetables and fruit? | S–M | "Why do we need food / water?" #3–4 for both genders; 生活 E-I-2 (healthy eating) | 國民健康署 健康飲食標準 (1 serving of vegetables ≈ 100 g raw) <https://www.hpa.gov.tw/Pages/Detail.aspx?nodeid=543&pid=8382>. **Partial**: no child amounts. | A plate fills with colours; each colour sends a helper to a body part |
| E10 | body | cells | 細胞：身體的小積木 / Cells: your body's tiny blocks | M–U | INb-Ⅲ-5 | NHGRI glossary, Cell <https://www.genome.gov/genetics-glossary/Cell> | Zoom from a hand to skin to cells like bricks |
| E11 | body | genes | 我為什麼像爸爸媽媽？ / Why do I look like my parents? | M–U | INd-Ⅲ-4; "Why are people different?" (#5 girls) | NHGRI glossary, Gene: "Genes are passed from parents to offspring" <https://www.genome.gov/genetics-glossary/Gene> | Mix-and-match cards for eye and hair. ⚠ Adopted children and other family types: say "many families look different" and avoid "you must look like your parents". |
| E12 | animals | food-chain | 誰吃誰？食物鏈 / Who eats whom? Food chains | M–U | INa-Ⅲ-10, INc-Ⅲ-9 | NOAA, Aquatic food webs: "Food webs describe who eats whom" <https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs> | Sun → algae → krill → whale; arrows light up. Show eating as arrows, not hunting. |
| E13 | animals | camouflage | 動物怎麼躲起來？保護色 / How animals hide | S–M | INb-Ⅱ-7; 生活 B-I-1 | Frontiers for Young Minds (peer-reviewed for kids), 2025-10-15: background matching, disruptive colour, masquerade, countershading <https://kids.frontiersin.org/articles/10.3389/frym.2025.1505014> | Find-the-animal game: a stick insect, a leaf frog, a penguin from above and below |
| E14 | animals | spoonbill | 黑面琵鷺來過冬 / Black-faced spoonbills come for the winter | M | INe-Ⅲ-12; Taiwan species (like black-bear, leopard-cat) | 台江國家公園 獎勵作業要點 總說明: Taijiang is the "全球最大度冬棲地" of the black-faced spoonbill, and drained fish ponds feed migrants <https://www.nps.gov.tw/uploads/files/07d3ea9c6f5be0c8ab6af3543e4c79af.pdf>. **Partial**: need a page for bill-sweeping and the route. | A flock flies south; it sweeps its spoon bill side to side in shallow water |
| E15 | animals | earthworm | 蚯蚓在土裡做什麼？ / What do earthworms do in soil? | S–M | INc-Ⅱ-9; worms in parent survey | Penn State Extension, Earthworms: burrows let water in; casts are richer in N, P, K, Ca <https://extension.psu.edu/earthworms> | A cutaway of soil; the worm tunnels, rain flows down its tunnel |
| E16 | earth | soil | 土是怎麼來的？ / Where does soil come from? | M–U | INd-Ⅲ-8, INc-Ⅱ-9 | Soil Science Society of America, Soils 4 Teachers: climate, living things and land shape change rock into soil; an inch of topsoil can take over 500 years <https://www.soils4teachers.org/lessons-and-activities/teachers-guide/soil-formation> | A rock cracks; rain, roots and worms; time-lapse into layered soil |
| E17 | earth | groundwater | 地底下的水 / Water under the ground | M–U | INc-Ⅲ-12 | USGS, Groundwater: What is Groundwater? (water fills pores below the water table) <https://www.usgs.gov/special-topics/water-science-school/science/groundwater-what-groundwater> | A sponge-like cutaway; rain soaks down to a well. Links to tap-water and reservoir. |
| E18 | earth | minerals | 岩石和礦物有什麼不同？ / Rocks vs minerals | M–U | INc-Ⅲ-11 | USGS FAQ, What is the difference between a rock and a mineral? <https://www.usgs.gov/faqs/what-difference-between-a-rock-and-a-mineral> | A granite "cookie" with mineral "chocolate chips" |
| E19 | weather | forecast | 天氣預報怎麼做出來的？ / How is a weather forecast made? | M–U | INd-Ⅱ-7, INd-Ⅲ-7 | 中央氣象署 氣象預報中心: data from satellites and networks, then the 數值天氣預報系統, then forecasters decide <https://www.cwa.gov.tw/V8/C/A/organ/WFC.html> | Satellite, radar, balloon → computer → forecaster → TV map with high/low and front symbols |
| E20 | weather | plum-rain | 梅雨是什麼？ / What is the plum rain season? | M–U | INd-Ⅲ-7 (鋒面); Taiwan-specific | 國家災害防救科技中心 電子報 253 (2026/08), 2026 年臺灣梅雨季概述: May–July monsoon change and fronts make East Asia's "梅雨" <https://ncdr.nat.gov.tw/UploadFile/Newsletter/42e52c9bda3644fb8ab03e755075e979.pdf> | A long cloud band (the front) parks over Taiwan; rain fills reservoirs |

Reserve options (verified source, lower priority):
- **physics / friction** 摩擦力: INb-Ⅲ-3. NASA STEMonstrations: Friction, grades 5–8, static/kinetic/fluid <https://www.nasa.gov/stem-content/stemonstrations-friction>.
- **tech / recycling** 資源回收: INg-Ⅱ-3, 生活 B-I-3. US EPA Reduce, Reuse, Recycle <https://www.epa.gov/recycle>. That page is general; a 環境部 page would be better (not opened).
- **physics / magnifier** 放大鏡: INe-Ⅲ-8. Florida State Univ. Molecular Expressions, Simple magnification <https://micro.magnet.fsu.edu/primer/java/scienceopticsu/lenses/magnify/index.html>. Only partial support. ⚠ **Kid-unsafe risk:** a magnifier in sunlight can burn things. The try-it must say "never point it at the sun" and must not show a burning spot.

### 3c. Sensitive or unsafe flags

| Item | Risk | Suggestion |
|---|---|---|
| "Why do we die?" (#2 question in 2014; 4.9% for ages 12–14) | Grief; religion | Do not add as a topic now. If added later, frame it as "why living things have a life span" (INd-Ⅱ-3), with parent notes. Ask Hank. |
| History category | Wars, colonial rule, national identity, borders on maps | If added, start with "how people lived long ago" and inventions (paper, the wheel, clocks). No wars, no political maps. README rule: "no country borders". |
| E14 spoonbill migration map | Maps of East Asia show borders | Draw coastlines only, no borders. |
| S2 fire, S1 earthquake, S3 rip current | Fear | Grey smoke (no flames), no injured people, calm voice, end with action. |
| M6 cabbage, M5 bread, magnifier | Heat; sun-burning | Try-it must avoid heat. Grown-up step marked. |
| E11 genes | Adopted families; skin-colour talk | Mirror the existing skin-colour topic's tone. |
| E6 constellations | Horoscope confusion | Astronomy only. |
| S6 mosquito, dengue | Illness | Name the disease once and focus on tipping out water. |
| Math category | Not sourced | I did not open the 數學 curriculum. Unknown. |

---

## 4. Ranking: top 10 to do first

Score = curriculum strength + question evidence + source quality + fit with existing scenes − risk.

| Rank | Topic | Reason |
|---|---|---|
| 1 | **E1 bird-flight 鳥為什麼會飛？** | The #1 question for both boys and girls (194 + 227 asks). Smithsonian source. Links to the airplane and birds-are-dinosaurs topics. |
| 2 | **P1 seed-sprout 種子怎麼長成植物？** | Opens the Plants category. Named in 生活 A-I-1 (1–2 年級) and INb-Ⅱ-6. Suits age 4+. Easy safe try-it (bean in a cup). |
| 3 | **S1 quake-drill 趴下、掩護、穩住** | Opens the Safety category. INf-Ⅱ-6 plus 生活 E-I-1. Taiwan has drills every year. Two verified sources. Reuses the earthquake scene. |
| 4 | **P2 photosynthesis 葉子怎麼做食物？** | INa-Ⅲ-9, the core plant idea for 5–6 年級. NASA and TeachEngineering sources. |
| 5 | **E2 life-in-space 外星有生命嗎？** | The most popular question in 2007 and 2016. NASA source. Fits the Mars rover topics. |
| 6 | **E12 food-chain 食物鏈** | INa-Ⅲ-10 and INc-Ⅲ-9. NOAA source. Links the ocean topics (krill → blue whale). |
| 7 | **E3 earth-round 地球為什麼是圓的？** | A top-10 question for both genders. NASA source. Simple scene. Suits ages 4–9. |
| 8 | **M1 dissolving 糖跑到哪裡去了？** | Opens the Matter category. INe-Ⅱ-3. USGS source. Safe cold-water try-it. |
| 9 | **E9 why-eat 為什麼要吃蔬菜水果？** | "Why do we need food?" is #3–4 for both genders. 國健署 source (partial). Body is the strongest category. |
| 10 | **S3 rip-current 離岸流** | 海洋教育 issue. Taiwan is an island, so beach safety is real. Two NOAA/NWS sources. Ends with a clear action. |

Next in line: P3 roots-water, E5 moon-phases, E16 soil + E15 earthworm, E19 forecast, S4 heat-safety, E13 camouflage.

**Strongest case for a different order (body first):** body topics are Wonder Book's proven strength (37 topics), and "why do we dream / need sleep / grow up" are top questions too. Adding body topics is cheaper because the scene style already exists.
**Why I still lead with birds, plants and safety:** they fill gaps that a parent or teacher will notice. Body is already deep.

---

## 5. Sources opened in this session

Curriculum: NAER 自然科學 PDF; NAER 生活課程 ODT (URLs in 1a, 1b).
Research: Swirski et al. 2018 PDF; Frazier et al. 2009 (PMC); The Conversation Curious Kids listing; Wonderopolis closure notice; Scripps News survey report.
Topic sources: every URL marked in the tables above.

Pages that failed (not cited as support): pubmed 17394580 (cookies), scijinks.gov (DNS), NINDS sleep (403), fs.usda.gov pages (403), myplate.gov (DNS), NHTSA (403), ACS cabbage page (empty), NPS leaf article (500), USGS erosion (404), Smithsonian SSEC photosynthesis blog (403), informalscience.org abstracts (opened, but no topic numbers).
