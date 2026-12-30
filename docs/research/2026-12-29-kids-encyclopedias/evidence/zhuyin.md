# 注音 (zhuyin) for Wonder Book 小小 texts: research report

Date: 2026-12-29. Read-only research. No project file was changed.
Scratch files used for the tests are in (a scratch file from the study, not kept).

Terms used once:
- **Zhuyin (注音, Bopomofo)**: the Taiwan phonetic letters ㄅㄆㄇㄈ, with tone marks ˊ ˇ ˋ ˙.
- **Polyphone (破音字)**: a character with more than one reading, for example 長 ㄔㄤˊ / ㄓㄤˇ.
- **IVS (Ideographic Variation Sequence)**: an invisible Unicode character after a Han character. A font can use it to pick a glyph. Zhuyin fonts use it to pick a reading.
- **Ruby**: small annotation text beside base text, HTML `<ruby>` / `<rt>`.

---

## 1. Recommendation

**Store hand-checked zhuyin for each 小小 text (option b), and draw it with the OFL zhuyin font 注音粉圓 (BpmfHuninn), subset to our characters.**

1. A build-time script makes a first draft of the readings. It uses MOE word readings (from 萌典 / moedict data) and the bpmfvs polyphone table.
2. A person checks the draft once. The checked readings are stored in the content, next to each `little.zh`.
3. At render time, the app turns each stored reading into the font's IVS code. Only the displayed string gets IVS codes. `t.zh` stays clean, so `say()` and the voice clips do not change (`src/TopicPage.tsx:53-54`).
4. A Vitest test guards the data (see section 4).

Why:
- Chrome and Firefox do not support `ruby-position: inter-character`. Safari supports it only in part, and it places tone marks wrongly (MDN browser-compat-data, section 3.1).
- The font draws Taiwan textbook-style vertical zhuyin with correct tone placement in every browser. I rendered it in Chromium 161 (section 3.2).
- No library gives correct Taiwan readings for our text without a person checking it. `pinyin-pro` gave wrong readings for Traditional characters (section 2.1).
- 520 sentences is small. One human check is cheap, and stored data cannot drift when a library updates.

**Strongest case for the alternative (own HTML/CSS layout, no zhuyin font):**
- No extra font download (the subset font is about 211 KB woff2).
- The zhuyin size is set apart from the Han size. In the font, zhuyin is about one fifth of the font size (estimated from my screenshot). At the current 23 px (`src/index.css:78`), that is about 5 px, too small. The font route needs the 小小 fact text at about 40–48 px, so a 16-character sentence wraps to 2–3 lines on a phone.
- The Han characters keep the current UI font. The font route changes them to 粉圓 (a rounded style, which does fit the Nunito UI).
- When Chrome ships `inter-character` (tracked at https://crbug.com/40201012), plain `<ruby>` becomes the standard way.
- It does not tie us to one font's IVS reading order.
- Against it: my quick CSS prototype (`zy/css.png`) showed real problems. Tone marks hit the next character, and ㄧ shows as a horizontal stroke. In vertical zhuyin, ㄧ must be vertical. A good result needs real layout work and tests in three browsers.

The storage decision (b) is the same for both display routes. So we can build (b) first and pick the display route after Hank sees both in a mockup.

**Decision for Hank:** how to mark 一 and 不. MOE 重編國語辭典 marks the base tone (一個 = ㄧ ˙ㄍㄜ). The bpmfvs table, which follows the MOE 一字多音審訂表 draft, marks the changed tone (一個 = ㄧˊ …). I could not verify which one Taiwan first-grade textbooks use.

---

## 2. Evidence: getting correct Taiwan readings

### 2.1 Libraries I tested on real words

Test scripts: `zy/t.mjs`, `zy/t2.mjs`, `zy/hp.mjs`. MOE readings come from the 萌典 API (`https://www.moedict.tw/a/<word>.json`).

| Word | MOE (萌典) | pinyin-pro 3.29.5, Traditional input | pinyin-pro after OpenCC tw→cn | `pinyin` (npm) 4.0.0 |
|---|---|---|---|---|
| 銀行 | ㄧㄣˊ ㄏㄤˊ | yín **xíng** ✗ | yín háng | yín háng |
| 長大 | ㄓㄤˇ ㄉㄚˋ | **cháng** dà ✗ | zhǎng dà | **cháng** dà ✗ |
| 還有 | ㄏㄞˊ ㄧㄡˇ | **huán** ✗ | hái | **huán** ✗ |
| 看著 | ㄎㄢˋ ˙ㄓㄜ (chewing) | **zhù** ✗ | zhe | **zhù** ✗ |
| 慢慢地 | (no word entry) ˙ㄉㄜ expected | **dì** ✗ | **dì** ✗ | **dì** ✗ |
| 跑得快 | (no word entry) ˙ㄉㄜ expected | **dé** ✗ | **dé** ✗ | **dé** ✗ |
| 垃圾 | ㄌㄜˋ ㄙㄜˋ | lā jī (China) ✗ | lā jī ✗ | lā jī ✗ |
| 企鵝 | ㄑㄧˋ ㄜˊ | qǐ é (China) ✗ | qǐ é ✗ | qǐ é ✗ |
| 星期 | ㄒㄧㄥ ㄑㄧˊ | qī (China) ✗ | — | — |
| 危險 | ㄨㄟˊ ㄒㄧㄢˇ | wēi (China) ✗ | — | — |
| 頭髮 | ㄊㄡˊ ㄈㄚˇ | fà / fa ✗ | fa ✗ | fà ✗ |
| 一個 | ㄧ ˙ㄍㄜ | yí gè (tone change applied) | — | — |

Findings:
- `pinyin-pro` word rules work on Simplified only. On Traditional text it falls back to single-character readings.
- Every pinyin library gives China (Putonghua) readings, not Taiwan (國語) readings.
- No library handles structural particles 地 / 得 in context.
- Conclusion: a pinyin library is not a safe source for Taiwan zhuyin. Note: `pinyin-pro` is already a devDependency. It is used only to compare speech by sound in `scripts/gen-voice.mjs:20,137`. That use is fine, because the comparison ignores tones.

### 2.2 Sources compared

| Source | What it gives | Taiwan readings | Polyphones | Licence | Size | Maintenance |
|---|---|---|---|---|---|---|
| MOE 重編國語辭典修訂本, 國語辭典簡編本, 國語小字典 | Word and character entries with zhuyin | Yes (the standard) | By word entry | CC BY-ND 3.0 TW. Commercial use allowed. Attribution needed. "No derivatives" applies to the text. | unknown | Data versions dated 20260929. Licence page updated 115-10-1 (2026-10-01). https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/index.html |
| 萌典 moedict (g0v) data | JSON of 重編國語辭典修訂本. API `/a/<word>.json` | Yes (verified: 垃圾, 企鵝, 星期, 銀行…) | Word level. Single characters list all readings. | MOE text: CC BY-ND 3.0 TW. MOE says format conversion is allowed. Conversion work: CC0. https://github.com/g0v/moedict-data | unknown | moedict-data last push 2026-07-11. moedict-webkit last push 2026-11-01 (GitHub API). |
| bpmfvs `ime/poyin_db.txt` (ButTaiwan) | Each polyphone's readings, in the same order as the font IVS codes, plus context words (e.g. 行 ㄏㄤˊ: 銀*, *列) | Yes. Based on MOE 國語一字多音審訂表 (draft), per its README | Context-word rules. Its README says it guesses poorly for 一/不, 兒, 和, one-syllable verbs | Repo code Apache-2.0. Data licence not stated separately: unknown | 127 KB | Repo last push 2026-03-27. https://github.com/ButTaiwan/bpmfvs |
| libchewing data (`tsi.csv`, `word.csv`) | Phrase list with zhuyin, from the 新酷音 input method | Yes (verified: 銀行, 長大, 還有, 看著 ˙ㄓㄜ, 垃圾 ㄌㄜˋ ㄙㄜˋ) | Phrase-level. It also holds "tolerant" input variants (一個: ㄧ ㄍㄜˋ / ㄧ ㄍㄜ˙ / ㄧˊ ㄍㄜ˙), so it is not a standard. | LGPL-2.1-or-later (header of `tsi.csv`) | tsi.csv 5.2 MB, word.csv 0.4 MB | Data dated 2025.11.17. GitHub repo archived 2026-03-24, moved to Codeberg. libchewing main repo last push 2026-12-28. |
| `pinyin-pro` (npm) | Hanzi → pinyin | No (China readings) | Word rules, Simplified only | MIT | 950 KB unpacked | 3.29.5, 2026-10-10 |
| `pinyin` (npm, hotoo) | Hanzi → pinyin | No | Weak on Traditional | MIT | 62 MB unpacked | 4.0.0, 2025-05-21. Repo push 2026-12-26 |
| `opencc-js` | Traditional ↔ Simplified | n/a | n/a | MIT AND Apache-2.0 | 6.1 MB unpacked | 1.4.2, 2026-08-22 |
| `zhuyin` (npm) | Zhuyin ↔ pinyin only | n/a | none | ISC | 31 KB | 1.14.0, 2020-11-25 (stale) |
| `pinyin-zhuyin` (npm) | Pinyin → zhuyin only | n/a | none | MIT | 10 KB | 1.0.4, 2021-11-25 (stale) |
| `bopomofo` (npm) | Study tool | n/a | unknown | AGPL-3.0-or-later (avoid) | 1.9 MB | 4.1.0, 2023-11-13 |
| jieba zh-TW dict (`ldkrsi/jieba-zh_TW`) | Word segmentation only, no readings | n/a | n/a | MIT | not checked | Last push 2016-07-15 (stale) |

Taiwan vs China differences, verified in 萌典: 垃圾 ㄌㄜˋ ㄙㄜˋ, 企鵝 ㄑㄧˋ ㄜˊ, 危險 ㄨㄟˊ, 星期 ㄑㄧˊ, 微波 ㄨㄟˊ ㄅㄛ, 研究 ㄧㄢˊ ㄐㄧㄡˋ, 熊貓 ㄇㄠ, 頭髮 ㄈㄚˇ, 暖和 ㄋㄨㄢˇ ˙ㄏㄨㄛ.
For 和, 萌典 lists 6 readings: ㄏㄜˊ, ˙ㄏㄨㄛ, ㄏㄜˋ, ㄏㄨㄛˋ, ㄏㄢˋ, ㄏㄨˊ. The conjunction 和 = ㄏㄢˋ is an accepted Taiwan reading. Pick one rule and apply it the same way everywhere.

### 2.3 Size of the job in our content

Measured with `zy/poly.py` and `zy/lm.py`:
- 520 `little` texts (not about 700). 5,814 Han characters, 891 different ones.
- 187 of the 891 characters are polyphones in the bpmfvs font. 2,044 character uses (35 %) are polyphones. 515 of 520 sentences contain at least one.
- A longest-match against the chewing phrase list still left 1,302 characters (22 %) with more than one candidate. The top ones were 的 230, 會 63, 把 54, 有 44, 在 41, 裡 38, 和 25, 了 13, 長 11, 得 10.
- So a human check is needed. But most cases are the same few patterns. A reviewer can approve "的 = ˙ㄉㄜ" once for all 230 uses.

---

## 3. Evidence: displaying it

### 3.1 HTML `<ruby>` with `ruby-position: inter-character`

From MDN browser-compat-data `css/properties/ruby-position.json` (fetched 2026-12-29):

| Browser | `ruby-position` (over/under) | `inter-character` |
|---|---|---|
| Chrome / Edge | 84+ | **No.** https://crbug.com/40201012 |
| Firefox | 38+ | **No** |
| Safari / iOS Safari | 18.2+ | **Partial, 18.2+.** Note: "does not correctly position tone marks for bopomofo (Zhuyin Fuhao) annotations." |

caniuse (https://caniuse.com/mdn-css_properties_ruby-position_inter-character) shows the same: Chrome ≤162 and Firefox ≤165 no, Safari 18.2+ partial.
MDN page https://developer.mozilla.org/en-US/docs/Web/CSS/ruby-position (modified 2026-07-26) says `inter-character` "is intended for bopomofo".
In my Chromium 161 test, `inter-character` fell back to zhuyin above the characters (`zy/ivs.png` first test).
W3C/r12a notes (https://r12a.github.io/scripts/bopomofo/ontheweb, 2015): put the tone in `<rt>`, put ˙ first, and tone placement needs font or browser rules.

Result: today, `<ruby>` gives Taiwan-style layout only in Safari, and even there tone marks are wrong. A cross-browser result needs custom CSS (see the prototype problems in section 1) or a zhuyin font.

Old helper libraries: `han-css` 3.3.0 (2016, stale). `react-bpmf` (last push 2019, 1 star). Neither is a good base.

### 3.2 Zhuyin fonts (bpmfvs family by ButTaiwan / 字嗨)

Spec and fonts: https://github.com/ButTaiwan/bpmfvs (release v1.500, 2025-05-30). Fontsource repackages them (package 6.0.0, updated 2026-11-14): https://fontsource.org/fonts/bpmf-huninn/about, https://fontsource.org/fonts/bpmf-zihi-kai-std/about.

| Font | Style | Licence | Full TTF |
|---|---|---|---|
| 注音粉圓 BpmfHuninn | rounded (fits Nunito UI) | OFL-1.1 (`LICENSE-Huninn.txt`, no Reserved Font Name found). Spec Apache-2.0. Base font Huninn by justfont, OFL. | 4.6 MB |
| 字嗨注音標楷 BpmfZihiKaiStd | MOE-standard 楷書 (textbook look) | OFL-1.1 (Fontsource) | 17 MB |
| 源泉注音圓體 and others | various | Apache-2.0 + OFL-1.1 (FreshPorts listing). Not checked in the file. | 20–43 MB zips |

How polyphones work (verified with fontTools and a Chromium render, `zy/ivs.png`):
- No IVS = reading 1. U+E01E1 = reading 2, U+E01E2 = reading 3, and so on. U+E01E0 = the character with no zhuyin.
- The reading order matches `ime/poyin_db.txt`. Example: 行 = ㄒㄧㄥˊ, ㄏㄤˊ, ㄒㄧㄥˋ, ㄏㄤˋ. This is how stored zhuyin maps to the IVS code.
- The font also has `ss01`–`ss05` stylistic sets. It has **no `calt` (contextual) rules**, so it never picks a reading from the nearby characters. Without an IVS you always get reading 1. Example: 銀行 shows ㄒㄧㄥˊ, which is wrong.
- Default readings are Taiwan readings: 垃圾 ㄌㄜˋ ㄙㄜˋ, 期 ㄑㄧˊ.
- Subset size: `pyftsubset` to our 891 characters + all IVS + zhuyin gives **211 KB woff2** (`zy/huninn-little.woff2`, 2,823 glyphs, 1,128 IVS entries). OFL allows subsetting.
- IVS renders correctly in Chromium 161 (tested). Safari and Firefox: **not tested** (only Chromium is installed here).

Other fonts:
- ToneOZ: `toneoz-font-zhuyin-wenkai` is OFL-1.1 (GitHub API, last push 2022-01-29). `toneoz-font-zhuyin` has no licence the API can detect (last push 2024-03-02). I did not test either.
- justfont commercial zhuyin sets: a justfont post says they ship as one font per reading set (https://blog.justfont.com/?p=17053). Web licence: unknown.
- "教育部注音" font: I found no MOE zhuyin web font. Unknown.

---

## 4. Evidence: accuracy approach

| | (a) Generate at build + human check | (b) Store hand-checked zhuyin per text (recommended) |
|---|---|---|
| First result | Same draft for both | Same draft for both |
| After a library/data update | Output can change without anyone seeing | Nothing changes |
| When a text is edited | New text is covered at once, but unchecked | Test fails until someone adds the reading |
| Review effort | Must re-review on every change, or trust the tool | Review once, then only edited texts |
| Runtime cost | Library or data at build time | None. About 520 short strings. |
| Data licence | Needs dictionary data in the build | MOE readings stored as facts per our text. ND risk is low (my reading, not legal advice). |

Proposed data shape: for each `little` text, a zhuyin string with one syllable per Han character, space-separated, for example
`{ zh: '蜂后負責產卵。', zy: 'ㄈㄥ ㄏㄡˋ ㄈㄨˋ ㄗㄜˊ ㄔㄢˇ ㄌㄨㄢˇ', … }` (`src/content/animals.ts:112`; readings not yet checked against MOE).

Tests to add (Vitest, beside `src/content/style.test.ts`):
1. Every `little` text has a `zy` field.
2. The number of syllables equals the number of Han characters, after the same rule as `zhLength`. Digits need a rule: 1 → spell out, or forbid digits at 小小.
3. Each syllable is valid zhuyin: letters ㄅ–ㄩ, at most one tone, ˙ only first.
4. Each syllable is one of that character's known readings, from a small committed table built from 萌典 / poyin_db. This catches typos and stale readings.
5. Each polyphone reading can map to an IVS code in the font (font route only).
6. Every Han character in `little` text is in the subset font (no missing glyph).

---

## 5. Examples of zhuyin on the web

- bpmfvs 讀音選擇工具 (https://buttaiwan.github.io/bpmfvs/, HTTP 200): a web tool that uses the zhuyin font plus IVS in the browser. It guesses polyphones and lets a person fix them. That is the same "draft + human check" flow.
- 萌典 (https://www.moedict.tw/): shows zhuyin per entry as text. It is not a children's reader.
- 臺中市 閱讀認證 (https://read.tc.edu.tw/bulletin/20240910141355.pdf): its notice says the system shows zhuyin on questions for young readers. How it draws them: unknown.
- 教育部國語小字典 (https://dict.mini.moe.edu.tw/): zhuyin as plain text, no ruby found on the home page.
- I found no zh-TW children's site that I could confirm draws inter-character zhuyin with ruby CSS. Unknown.

---

## 6. What I could not check

- Safari and Firefox rendering of the IVS font. Only Chromium 161 headless was available.
- iOS Safari partial `inter-character` support in a real browser. This is from MDN data only.
- Whether Taiwan first-grade textbooks mark 一/不 tone changes (一個 ㄧˊ or ㄧ). Searches found no primary source.
- Whether VoiceOver/TalkBack read IVS characters cleanly. The plan keeps a clean text for speech and a visually hidden label, but this is untested.
- The licence of the bpmfvs `poyin_db.txt` data, apart from the repo's Apache-2.0 code licence.
- The licence text of 源泉注音圓體, ToneOZ zhuyin fonts and justfont zhuyin fonts.
- The exact MOE dictionary download file formats and sizes.
- The zhuyin-to-Han size ratio of the font. It was estimated from a screenshot, not measured from font metrics.
- I did not check that all 520 texts follow the 16-character limit, or how digits in 小小 text should be read.
