# 好奇百科 Wonder Book

An animated encyclopedia for children aged 4–12, in Chinese and English. Part of Kids Playground
(`../portal`). Each topic has an animated scene, a few facts with a source each, and a two-choice quiz.

Live: https://wonder-book-kids.pages.dev

Twelve categories, 184 topics (Hank's choices, 2026-12-17 to 2026-12-30; `src/content.test.ts` keeps the
counts): 人體 Body has thirty-eight; 宇宙 Space has twenty-two (twelve on the shelf, ten inside 太空站, 火星 and
火箭); 生活科技 How things work has twenty-seven (twenty on the shelf, seven inside 橋); 天氣 Weather has sixteen;
海洋 Ocean has fourteen; 動物 Animals has fourteen; 地球 Earth has eleven; 物理 Physics has ten; 蓋房子 Building things
has nine; 廚房 Kitchen has nine; 植物 Plants has eight, in a 3D garden; 恐龍 Dinosaurs has six. 動物 also has a page of nine picture cards, 魚缸裡的朋友. Eleven topics started as questions from the "What If"
YouTube channel, rewritten calmly from NASA, NIH and museum sources; that channel's videos are not used. Only 太陽和行星 has a 3D scene too, to compare the two kinds of
animation. The 生活科技 shelf page opens on a 3D street: each thing on it is a topic, and a child taps the thing
or its bubble to open it. The tile list stays under the street. Under the road, cut open like a cake, are
the pipes, a utility tunnel and the MRT. A suspension bridge carries the road over a river from the
reservoir. Where the road ends, an apartment building going up is cut open to show its steel skeleton, with
its piles in the cut ground down to the rock, and a tower crane beside it turns its jib and lifts steel beams. The 宇宙 shelf opens on a solar system (not to scale): the planets
go round slowly and stop while a finger or the mouse is on the picture, so a child can tap a bubble. The 海洋
shelf opens on the sea cut open like a fish tank, from a reef by an island down to the dark deep, with an
Antarctic corner of paler, colder water at the far end: sea ice with penguins and a seal, and krill below. The 恐龍
shelf opens on a valley long ago, with a fossil in the rock cut open below. The 地球 shelf
opens on a turning globe with a slice cut out to show the layers inside; its land shapes are Natural
Earth's (public domain, from the `world-atlas` package). The 天氣 shelf opens on a town by the sea under a big sky, day
on one side and night on the other. The 人體 shelf opens on a see-through kid in a bedroom, with a tooth cut
in half, a big blinking eye, a bed, an ear and an arm on stands, a loop of blood, a cut-open block of skin, a hair growing from its root, a cut-open fingertip with its nail, five friends
with different skin tones, and a play corner. The 動物 shelf opens on an animal park with a meadow, a pond, an Asian
forest with a giant panda among the bamboo, an African savanna, and Australia's red earth with a kangaroo and a koala; its insects are drawn much bigger than life. Topics with a real sound (垃圾車 plays 給愛麗絲, the walk signal's 布穀,
the EasyCard 嗶) play it softly once when the page opens; `src/music.ts` makes the notes, so there are no
recordings, and a 聲音 button turns it off. When a video ends, the player closes and our own thumbnail
comes back, so YouTube shows no next videos (`src/VideoCard.tsx`).

## How it is built

- React + Vite + TypeScript.
- Routes: `#<category>` opens a category, `#<topic>` opens a topic, no hash is the home page.
- Card pages: a shelf can also list a page of short picture cards after its topics (`src/content/cards.ts`,
  `src/CardsPage.tsx`). 動物 has 魚缸裡的朋友 Fish-tank friends: one card per fish-tank shop item of My Little
  Places, with the shop item's id. `#fish-tank-friends` opens the page; `#fish-tank-friends/<card id>`
  (for example `#fish-tank-friends/goldfish`) opens it at that card and rings it in gold. My Little Places
  links its fact cards there, so keep the card ids.
- Flat scenes: SVG animated with [Motion](https://motion.dev), one file per topic in
  `src/scenes/<category>/`, listed in that folder's `index.ts` and merged in `src/scenes/registry.ts`.
- 3D scenes: three.js through `@react-three/fiber` (`src/scenes/space/SolarSystem3D.tsx`, and the 生活科技
  street `src/scenes/tech/Street3D.tsx`, the 宇宙 solar system `src/scenes/space/Space3D.tsx`, the 海洋 sea `src/scenes/ocean/Ocean3D.tsx`, the 恐龍 valley
  `src/scenes/dinosaurs/Dino3D.tsx`, the 地球 globe `src/scenes/earth/Earth3D.tsx`, the 天氣 town under the sky
  `src/scenes/weather/Weather3D.tsx`, the 人體 see-through kid `src/scenes/body/Body3D.tsx`, the 動物 animal park
  `src/scenes/animals/Animals3D.tsx`). They load only
  when a child picks 3D or opens that shelf, so other pages stay small. Shelf worlds share their bubbles and
  tapping (`src/scenes/world3d.tsx`); a shelf with short bubble names in `src/scenes/worldNames.ts` gets a world.
  A new topic on such a shelf needs a thing in its world and a bubble name; without one it shows only in the
  tile list.
- Content: `src/content/<category>.ts`, five topics each, three facts per topic. Each fact names the scene part it is about (`focus`), and the scene highlights
  that part while the fact is shown. Each fact also has a `source` link.
- Reading levels: every fact is written three times, 小小 (4–6), 中 (7–9) and 大 (10–12), in Chinese and
  English. The child picks a level once; the browser remembers it (`src/level.ts`). Text is written by us
  from primary sources such as NASA and NOAA, never copied from other encyclopedias.
- `src/readability.test.ts` checks sentence count and length per level. It cannot judge hard words, so a
  person still reads every level.
- Reduced motion: when the device asks for it, orbits and loops stop.
- Voices: AI voice clips made once, one per sentence, in `public/voice/` with the list
  `public/voice/clips.json`. English is OpenAI (coral), Chinese is Gemini (Leda), the same voices as
  SpeakEnglishStory and mathStudy. Each clip is transcribed back and remade if it does not match.
  `src/speech.ts` plays them. There is no browser voice: a sentence without a clip has no 聽一聽 button.
  At the 小小 level each fact is read aloud when it opens, because those children cannot read yet.
- Videos: one YouTube video per language per topic, in `src/content/videos.ts` (84 English, 65 Chinese;
  Chinese shows first). Thumbnails are our own copies in `public/video/`, so the page contacts no YouTube
  server until a child taps play. Then it plays in privacy-enhanced mode (`youtube-nocookie.com`, `rel=0`).
  The videos were chosen from title, channel and description; a grown-up should watch each one. The review
  page with every video's notes: https://claude.ai/artifact/K8ah59VVFJxLtGNyqdDEG9

## 注音

At 小小 (ages 4–6), each topic's title, facts and quiz, and the picture cards, show 注音 beside every
character (Hank, 2026-12-30). A "ㄅ 注音" button turns it off and on; the choice is remembered. The font is
注音粉圓 (BpmfHuninn, OFL), cut down to our characters (`public/fonts`). A 破音字 shows the reading stored
in `src/zhuyin/readings.json`, checked against the MOE dictionary; see `src/zhuyin/zhuyin.ts`.

The font lacks a few MOE readings, so it shows the nearest one (accepted by Hank, 2026-12-30): the neutral
˙ㄕㄤ of 地上, 晚上 and 早上 shows ㄕㄤˋ; 差不多's ㄔㄚˋ shows ㄔㄚ; 看看's ˙ㄎㄢ shows ㄎㄢˋ; and the everyday
ㄅㄠˊ of 薄 ("thin") shows ㄅㄛˊ, which is also an MOE reading.

## PhET sims

At 中 and 大, five physics topics (磁鐵, 聲音, 浮和沉, 電, 槓桿和滑輪) have a "試試看 Try it" card with a PhET
simulation (Hank, 2026-12-30). The files in `public/phet/` are our copies of PhET's last builds under CC BY
4.0; PhET's later builds are CC BY-NC, so never replace them with a newer build. A sim loads only after a
tap, in Chinese, with `yotta=false` and `allowLinks=false`, so it contacts no other server; `public/_headers`
gives `/phet/*` its own policy. Keep the PhET logo and the credit line (`src/content/sims.ts`), and do not
use the PhET name or logo to promote the app. The study: `docs/research/2026-12-29-kids-encyclopedias/`.

## Commands

- `npm run dev`: run locally
- `npm test`: content and reading-level checks (Vitest)
- `npm run lint`: oxlint
- `npm run build`: type check and build to `dist/`
- `npm run e2e`: browser tests in the local Chrome (Playwright)
- `SHOTS=<folder> npx playwright test e2e/shots.spec.ts`: save a picture of every scene, to look at
- `ENV_FILE=../SpeakEnglishStory/.env npm run gen:voice -- --count`: count missing voice clips. Without
  `--count` it makes them (`--limit N` makes only N; `--prune` deletes clips no text uses any more).
  Run it after every text change, or the changed sentences lose their 聽一聽 button.
- `npm run deploy`: build and upload to the Cloudflare Pages project `wonder-book-kids`

## Adding a topic

1. Write the topic in `src/content/<category>.ts`: three facts, each at three levels in both languages,
   with a source page that says every claim.
2. Draw its scene in `src/scenes/<category>/` and list it in that folder's `index.ts`.
3. Run `npm test`, then make its voice clips. `src/content.test.ts` lists the planned number of topics per
   category (`PLANNED`), so change that number on purpose when the plan grows.
4. Add its videos to `src/content/videos.ts` and copy each thumbnail to `public/video/<id>.jpg`.
5. Check the 注音 of its 小小 texts (title, little facts, quiz). `src/zhuyin/zhuyin.test.ts` lists each new
   text with its 破音字 and the readings the font knows. Look each word up in the MOE 重編國語辭典, mark
   一 and 不 with their base tone, and add the readings to `src/zhuyin/readings.json` in order. If the test
   says a character is missing from the font, run `node scripts/zhuyin-font.mjs` (see the script).
- Kid-safe rules for new topics: only things a child can see or feel; try-it ideas use paper, water, a torch
  or a fridge magnet, never sockets, fire, heat or knives; hazards (earthquakes, volcanoes, electricity) are
  calm and end with what to do; no country borders.
- After a deploy, Cloudflare's edge can serve the old page for a few seconds; reload before judging it.
