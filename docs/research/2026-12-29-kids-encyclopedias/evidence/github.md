# Open-source kids' encyclopedias and science explainers: a strict scan

Date of scan: 2026-12-29. Method: `gh search repos`, `gh api repos/...` (stars, licence, last commit from `/commits?per_page=1`), README and LICENSE files read through `gh api .../contents`, Kiwix OPDS catalogue (`library.kiwix.org/catalog/v2/entries`), WebFetch and WebSearch for licence pages.

Rules for this report:
- "Last commit" is the committer date of the newest commit on the default branch, from the GitHub API.
- "Abandoned" means no commit for more than 2 years (before 2024-12-29).
- "unknown" means I did not verify the item. Nothing here comes from memory.

## Summary table

| # | Name | Kind | Stars | Last commit | Status | Code licence | Content licence | zh-TW? | Reuse for us |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [PhET Interactive Simulations](https://github.com/phetsims) | simulation set | 18 (chipper); repos have 0-18 | 2026-10-09 ("Sunset polyrepo") | public repos frozen; work moved to a private monorepo | GPL-3.0 (sim repos, e.g. states-of-matter, before the sunset commit); MIT (chipper, babel) | sims before 2026-03-29: CC BY 4.0, commercial allowed; newer: commercial use needs a licence | yes, `zh_TW` strings in `phetsims/babel` | yes, old sims with attribution; check post-2026 terms |
| 2 | [GCompris](https://github.com/KDE/gcompris) (mirror of invent.kde.org) | activity suite, ages 2-10 | 65 | 2026-12-28 | active | AGPL-3.0 (publiccode.yml) | mixed per file (REUSE.toml; CC BY-SA 4.0, CC0, CC BY ...) | yes, `po/zh_TW` | code is copyleft (AGPL); assets per file |
| 3 | [Kiwix](https://github.com/kiwix/kiwix-js) + [openzim/mwoffliner](https://github.com/openzim/mwoffliner) | offline reader + ZIM content dumps | 518 / 506 | 2026-12-28 / 2026-12-11 | active | GPL-3.0 | per ZIM (Wikimedia: CC BY-SA) | Chinese Wikipedia ZIMs exist; no Chinese kids ZIM found | content dumps: yes with share-alike |
| 4 | [Kolibri](https://github.com/learningequality/kolibri) | offline learning platform | 1226 | 2026-12-27 | active | MIT | per channel (unknown) | unknown | platform yes; content per channel |
| 5 | [图解万物 tujie-wanwu](https://github.com/1172929714-design/tujie-wanwu) | encyclopedia (Simplified Chinese) | 1 | 2026-09-24 | active (young) | CC BY-NC-SA 4.0 (whole project) | CC BY-NC-SA 4.0 | no, Simplified + pinyin | non-commercial only |
| 6 | [Wowee](https://github.com/sudoSanguinor/wowee) | encyclopedia ("worlds") | 0 | 2026-12-11 | active (young) | MIT | text CC BY-SA 4.0; media per CREDITS.md | no | yes: code MIT, text share-alike |
| 7 | [Wondarta](https://github.com/Anya-Louni/wondarta) | 3D walkable encyclopedia | 1 | 2026-12-13 | active (young) | proprietary, "All rights reserved" | proprietary | no (EN/FR/AR) | NO, ideas only |
| 8 | [Wikijunior](https://en.wikibooks.org/wiki/Wikijunior) (Wikibooks) | open books, ages 0-12 | n/a (wiki) | unknown | unknown | n/a | CC BY-SA | Chinese edition "维基儿童" linked (script not checked) | yes, share-alike |
| 9 | Vikidia (via [Kiwix ZIM](https://library.kiwix.org)) | wiki encyclopedia, ages 8-13 | n/a (wiki) | ZIM en 2026-12-13 | active | MediaWiki | CC BY-SA (version not confirmed) | no Chinese edition seen | yes, share-alike |
| 10 | [Human Atlas](https://github.com/ashemag/human-atlas) | single-topic 3D anatomy | 4793 | 2026-09-06 | active | MIT | BodyParts3D 4.0, README says CC BY 4.0 | no | yes; adult/medical, not kid-level |
| 11 | [oen1day/solar-system](https://github.com/oen1day/solar-system) | single-topic 3D solar system | 3 | 2026-08-05 | active | MIT (LICENSE file; API says NOASSERTION) | textures: Solar System Scope CC BY 4.0, NASA | YES, 繁體中文 UI | yes, with attribution |
| 12 | [sanderblue/solar-system-threejs](https://github.com/sanderblue/solar-system-threejs) | single-topic 3D, to scale | 411 | 2020-04-28 | ABANDONED | Apache-2.0 | unknown | no | code yes; old |
| 13 | [Stellarium Web Engine](https://github.com/Stellarium/stellarium-web-engine) | planetarium engine | 676 | 2026-12-01 | active | AGPL-3.0 (LICENSE-AGPL-3.0.txt) | unknown | unknown | copyleft; CLA to contribute |
| 14 | [DinoSpace](https://github.com/Karthikeya0923/dinospace) | encyclopedia, dinosaurs + space | 2 | 2026-08-19 | active | GPL-3.0 | unknown | no | copyleft |
| 15 | [小宇宙百科 xiaoyuzhou-kids](https://github.com/etone77/xiaoyuzhou-kids) | curated video link page | 0 | 2026-12-07 | young (11 commits) | none | links to 小公視 YouTube | YES, `zh-Hant-TW` | no licence, so no reuse |
| 16 | [Idyll](https://github.com/idyll-lang/idyll) | explorable-explanation framework | 2045 | 2022-07-15 | ABANDONED | unknown (not checked) | n/a | n/a | tooling only |

## 1. PhET Interactive Simulations

- URL: https://github.com/phetsims (217 public repos, `gh api orgs/phetsims`).
- Stars: low per repo (chipper 18, babel 7, density 0).
- Last commit: `phetsims/states-of-matter` 2026-10-09T14:33:16Z, message "Sunset polyrepo, see https://github.com/phetsims/totality/issues/238". `phetsims/babel` (translations) 2026-12-26.
- Status: the `phetsims/density` README says: "This repository is out of date and no longer actively maintained ... consolidated ... into a single monorepo ... The monorepo is not publicly available at this time". So the public code is a frozen snapshot.
- Code licence: GPL-3.0 in the sim repo before the sunset commit (states-of-matter LICENSE at the previous commit). `chipper` and `babel` are MIT (API).
- Content licence: the historical agreement (https://phet.colorado.edu/sk/licensing/html) covers sims "released prior to March 29, 2026": CC BY 4.0, commercial use allowed, attribution "Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu)". The FAQ (https://phet.colorado.edu/el/faqs) now says "all commercial use of PhET simulations requires a commercial license". A WebSearch snippet of the 2025 Impact Report mentions a "Shift to CC BY-NC License" (PDF not opened). The current licensing page did not render for me.
- What: simulation set (physics, chemistry, math, biology, earth science).
- Ages: unknown (not checked on site).
- Languages: `phetsims/babel/density` holds `density-strings_zh_TW.json` and `zh_CN`. Kiwix `phet_mul_all` lists `zho` among many languages.
- Size: Kiwix `phet_en_all` 129 entries; `phet_mul_all` 8517 entries (all languages), updated 2026-11-23.
- Tech: TypeScript, Scenery (own scene graph); `tambo` repo for sonification.
- Formats: interactive simulations; audio sonification; no narration or encyclopedia text checked.
- Sources per fact: n/a.
- Offline: yes. FAQ: "All versions of our apps allow native, offline use of all of our HTML5 sims". Kiwix ZIMs exist.
- Strength: the largest open science-sim set with zh-TW strings. Weakness: the code is now frozen and private, and the licence for new sims changed in 2026.
- Reuse: embed or bundle sims released before 2026-03-29 under CC BY 4.0 with the exact attribution. Do not use the PhET name or logo for promotion ("requires a separate license agreement"). Check terms for newer sims before any commercial use.

## 2. GCompris

- URL: https://github.com/KDE/gcompris (read-only mirror; upstream `invent.kde.org/education/gcompris-qt`, from REUSE.toml).
- Stars 65. Last commit 2026-12-28T02:18:02Z. Active.
- Code licence: `publiccode.yml` says `license: AGPL-3.0`. `LICENSES/` holds 21 licence texts; REUSE.toml sets licences per file (for example `android/**.png` CC BY-SA 4.0). The same file shows `softwareVersion: '27.0'`, `releaseDate: '2027-02-18'` (a planned date, as written).
- What: suite of educational activities. README: "more than 100 activities ... for children aged 2 to 10". `src/activities` has 208 entries.
- Science-like activities seen: `solar_system`, `watercycle`, `gravity`, `analog_electricity`, `digital_electricity`, `explore_farm_animals`, `explore_world_animals`, `explore_monuments`, `land_safe`.
- Languages: `po/zh_TW` and `po/zh_CN` exist.
- Tech: Qt / QML, C++.
- Formats: interactive games, quizzes (solar_system has `QuizScreen.qml`), voices (not checked per language).
- Offline: yes, desktop and Android app (flatpak, snap manifests in repo).
- Strength: mature, ages 2-10, Traditional Chinese. Weakness: not an encyclopedia; science content is thin (solar_system goal text sends users to KStars or Stellarium).
- Reuse: AGPL code; assets per REUSE.toml entry.

## 3. Kiwix and openzim (offline content dumps)

- Repos: https://github.com/kiwix/kiwix-js (518 stars, last commit 2026-12-28, GPL-3.0); https://github.com/kiwix/kiwix-desktop (1643 stars, GPL-3.0); https://github.com/openzim/mwoffliner (506 stars, last commit 2026-12-11, GPL-3.0; "MediaWiki scraper ... in one highly compressed ZIM file").
- Kids-relevant ZIMs seen in the catalogue (name, entries, updated):
  - `vikidia_en_all` 11922, 2026-12-13; `vikidia_fr_all` 87727; `vikidia_es_all` 12750.
  - `klexikon_de_all` 5749, 2026-11-05 ("Klexikon ist die Wikipedia für Kinder").
  - `wikipedia_en-simple_all` 400061, 2026-09-27.
  - `phet_en_all` 129; `phet_mul_all` 8517.
  - `ted_mul_solar-system` 42, includes `zho`.
  - Chinese: `wikipedia_zh_all` (about 3.5 M), `wikibooks_zh_all` 8510, topic sets (`wikipedia_zh_physics`, `_chemistry`, `_geography`, ...). None is for children.
- Not found in the catalogue: Wikipedia for Schools, Wikijunior as its own ZIM, StoryWeaver, CK-12.
- Formats: text and images; the reader is offline and self-hostable (kiwix-serve).
- Strength: ready offline packs of open kids' wikis. Weakness: no Chinese children's wiki exists to package.
- Reuse: each ZIM keeps the source wiki's licence (CC BY-SA for Wikimedia and Vikidia; Klexikon licence not verified).

## 4. Kolibri

- URL: https://github.com/learningequality/kolibri. 1226 stars. Last commit 2026-12-27. MIT. Python.
- README: "the offline-first platform for teaching and learning with technology without requiring the Internet".
- Content library, channels, ages and languages: unknown (library page returned 404).
- Strength: proven offline platform with content curation tool (`learningequality/studio`, 222 stars, MIT). Weakness: a platform, not a kids' encyclopedia.

## 5. 图解万物 tujie-wanwu (Simplified Chinese kids' encyclopedia)

- URL: https://github.com/1172929714-design/tujie-wanwu. 1 star. Last commit 2026-09-24. Release v1.0.0 (2026-09-24).
- Licence: CC BY-NC-SA 4.0 for the whole project (README and LICENSE.txt). Reason given: illustrations made with FLUX.2 Klein (non-commercial licence).
- What: offline kids' encyclopedia built by a parent.
- Size (README): 960 entries, 13 domains, 89 topics, 960 illustrations, 2880 narration clips (IndexTTS), 1263 quiz questions, 1853 diagram callouts.
- Ages / reading levels: three levels per entry: L1 (幼兒), L2 (低年級), L3 (高年級).
- Languages: Simplified Chinese with per-character pinyin toggle. No Traditional Chinese.
- Tech: static front end, no dependencies; Python build tools (pypinyin). Media (7.3 GB) in Release attachments.
- Sources: schema `knowledge.schema.json` requires a `source` field and `sources_ok` ("≥2 independent sources, including an authoritative one"). Doc `08_开源知识源清单与校准方案.md` describes Wikidata machine checks (17 of 84 numeric claims checked; 3 wrong numbers found).
- Offline: yes ("纯前端、零依赖、断网可用"; LAN server script).
- Strength: closest match to Wonder Book (levels, narration, quizzes, sourced facts, offline). Its doc 08 also says Chinese open kids' sources are "极度稀缺". Weakness: NC licence and Simplified only; AI illustrations.
- Reuse: only non-commercial, with attribution and share-alike. Its research docs are useful to read.

## 6. Wowee

- URL: https://github.com/sudoSanguinor/wowee. 0 stars. Last commit 2026-12-11. Young.
- Licence: code MIT (LICENSE); text CC BY-SA 4.0 (LICENSE-CONTENT); photos and sounds per `worlds/<world>/CREDITS.md`.
- What: "A kids' explorer encyclopedia"; 8 worlds (ocean, long ago, history, space, land animals, physical science, music and art, human body). Each world started as a Claude artifact.
- Ages: unknown. DESIGN.md cites research on attention and learning differences (dyslexia, autism).
- Formats: text, photos, sounds, quizzes with second try, read-aloud with highlighting, "calm" settings.
- Offline: yes (`Wowee.zip`, "works offline"); Docker; Capacitor app plan.
- Sources: media credits verified by `scripts/verify.mjs`; fact citations not checked.
- Strength: reusable code and text; checklist design. Weakness: English only, 0 stars, one maintainer.

## 7. Wondarta (do not reuse)

- URL: https://github.com/Anya-Louni/wondarta. 1 star. Last commit 2026-12-13.
- Licence: "All rights reserved ... proprietary. No part may be copied".
- What: walkable 3D encyclopedia, 11 category portals; React Three Fiber (`.tsx`), Vite.
- Languages: English, French, Modern Standard Arabic (Piper voices in-browser).
- Sources: content is in `facts.json` per scene, tagged `curated`, `ai-grounded` or `ai-generated`; every card shows "Fact-checked", "AI, from a source" or "AI chat". AI answers must use only numbers found in the Wikipedia source.
- Offline: curated content works without keys; AI features need keys.
- Strength: a clear model for showing where each fact comes from. Weakness: proprietary.

## 8. Wikijunior (Wikibooks)

- URL: https://en.wikibooks.org/wiki/Wikijunior.
- What: "age-appropriate non-fiction books for children from birth to age 12"; 16 covers shown (Solar System, Human Body, Dinosaurs, The Elements, How Things Work, ...).
- Licence: page footer "Creative Commons Attribution-ShareAlike License".
- Languages: 34 versions listed; Chinese: "Wikijunior:维基儿童" on zh.wikibooks (size and script not checked).
- Strength: open, kid-level text. Weakness: small; update dates unknown.

## 9. Vikidia

- Access: Kiwix ZIMs (see 3); site returned 403 to my fetch.
- Ages 8-13 and CC BY-SA from search results (Meta-Wiki says GFDL + CC BY-SA 3.0). Language list from search: FR, DE, ES, IT, EN, CA, EU, RU, SCN, EL, HY, PT, OC, AR. No Chinese.
- Strength: largest kids' wiki in French (87727 entries in ZIM). Weakness: no Chinese; licence version not confirmed.

## 10. Human Atlas (3D anatomy)

- URL: https://github.com/ashemag/human-atlas. 4793 stars. Last commit 2026-09-06. MIT.
- What: React + Three.js; "2,234 individually selectable meshes", 15 systems; about 33 MB geometry.
- Data: README says BodyParts3D 4.0, CC BY 4.0. Note: `jixiangying/anatomy` (81 stars, Chinese/English labels) states BodyParts3D as CC BY-SA 2.1 JP, so check the source licence.
- Strength: strong 3D base for a body topic. Weakness: adult reference anatomy; "not a diagnostic or surgical tool", not written for kids.

## 11. oen1day/solar-system (Traditional Chinese UI)

- URL: https://github.com/oen1day/solar-system. 3 stars. Last commit 2026-08-05. LICENSE file is MIT.
- What: Three.js solar system; UI in 简体中文, 繁體中文, English, Русский; textures from Solar System Scope (CC BY 4.0) and NASA; milestones (Apollo 11, Chang'e 4, Voyager, New Horizons); offline support with local fallback.
- Strength: zh-TW, MIT, static. Weakness: tiny project; facts not cited.

## 12. sanderblue/solar-system-threejs

- 411 stars. Last commit 2020-04-28. Abandoned. Apache-2.0. Planets "modeled to scale based on real astronomical data".

## 13. Stellarium Web Engine

- 676 stars. Last commit 2026-12-01. AGPL-3.0 (LICENSE-AGPL-3.0.txt). C to WebAssembly; Gaia star data. Contribution needs a CLA. A sky engine, not a kids' explainer.

## 14. DinoSpace

- https://github.com/Karthikeya0923/dinospace. 2 stars. Last commit 2026-08-19. GPL-3.0. C#.
- 100 entries (50 prehistoric creatures, 50 space objects), quizzes with explanations, parent PIN, "Fully offline". On Google Play. Languages: English only seen.

## 15. 小宇宙百科 xiaoyuzhou-kids

- https://github.com/etone77/xiaoyuzhou-kids. 0 stars. Last commit 2026-12-07. No licence.
- One `index.html` (28758 bytes), `lang="zh-Hant-TW"`, PWA. "專為 6–12 歲設計"; links to 小公視《下課花路米》 YouTube lists; five-step routine (看影片, 說發現, 問問題, 畫下來, 完成).
- The only zh-TW kids' "百科" repo found, but it is a link page with no own content.

## 16. Idyll

- https://github.com/idyll-lang/idyll. 2045 stars. Last commit 2022-07-15. Abandoned. Markup for explorable explanations. Licence not checked.

## Other repos seen (low relevance)

- `Hi-Murphy/curiola`: "concept + repo bootstrap. No code yet" (last commit 2026-12-27).
- `thecraigd/dino-dex`: 309 dinosaurs, 1 commit (2026-01-28), no licence.
- `coreykyza/kids-encyclopedia`, `shreya2356u/kids-encyclopedia-solar-system`, `Hossain79/kidEncyclopedia` (2020): 0 stars, not opened.
- `sugarlabs/sugar` (320 stars, GPL-3.0, last commit 2026-12-09): a desktop shell; its science activities were not checked.
- `Madkyotiger/little-explorer` (MIT): Chinese PWA of parent-picked Bilibili embeds; not opened.

## Legally reusable, with terms

| Source | Terms |
|---|---|
| PhET sims released before 2026-03-29 | CC BY 4.0, exact attribution, no use of PhET brand for promotion |
| PhET sim code (frozen repos) | GPL-3.0 (sims), MIT (common libs) |
| Wowee | code MIT; text CC BY-SA 4.0; media per credits |
| Wikijunior, Vikidia, Simple English Wikipedia, zh Wikipedia/Wikibooks | CC BY-SA: attribution + share-alike |
| oen1day/solar-system | MIT; textures CC BY 4.0 (Solar System Scope) |
| Human Atlas | MIT; BodyParts3D data licence to confirm (CC BY 4.0 vs CC BY-SA 2.1 JP) |
| sanderblue/solar-system-threejs | Apache-2.0 |
| GCompris, Stellarium Web Engine | AGPL-3.0 (copyleft, network use counts) |
| tujie-wanwu | CC BY-NC-SA 4.0: non-commercial only |
| Wondarta, xiaoyuzhou-kids, dino-dex | no reuse (proprietary or no licence) |

## Searches run

`gh search repos`: "kids encyclopedia", "children encyclopedia" (0), "encyclopedia for kids", "kids science app", "儿童百科", "少儿百科" (noise only), "兒童百科", "solar system for kids", "human body kids", "phet simulations", "explorable explanations", "interactive science children" (0), "kids wiki", "wikipedia for schools" (0), "vikidia", "klexikon", "science for kids", "kids science", "children science education" (0), "科普 儿童" (0), "十万个为什么" (noise), "kids space app" (0), "human body anatomy kids" (0), "kids planet", "children learning science offline" (0), "solar system three.js", "solar system threejs", "anatomy 3d open source" (0), "z-anatomy", "bodyparts3d", "stellarium-web-engine", "simple wikipedia kids" (0), "kids science encyclopedia" (0), "educational simulations html5 open source" (0), "科普 动画", "儿童 科普".

Kiwix catalogue: vikidia, wikijunior, for-schools, klexikon, wikipedia_en_simple, wikimini, phet, lang=zho, simple, schools, wikibooks, storyweaver, ck12, africanstorybook, solar.

Web: PhET licensing pages and FAQ, Wikijunior page, Vikidia licence search.

## Noteworthy misses and what I could not check

- No open Traditional Chinese kids' encyclopedia with its own content was found. The only zh-Hant-TW repo is a link page (xiaoyuzhou-kids).
- No Chinese kids' wiki ZIM in Kiwix. Vikidia has no Chinese edition.
- Gitee: the search API returned `[]` for every query (likely needs a token); the web search page redirected. Gitee was not checked.
- GitLab and Codeberg: not searched.
- PhET current licence page did not render; post-2026-03-29 terms not read directly. The "Shift to CC BY-NC" claim comes from a search snippet of the 2025 Impact Report, not from the PDF.
- Kolibri content library: page 404; channel licences unknown.
- Vikidia site: 403; licence version and age range come from search results only.
- Wikipedia for Schools: not found as a current ZIM.
- CK-12, OpenStax: not checked (OpenStax targets high school and college).
- Klexikon licence: not verified.
- Target ages for PhET, Wowee, Human Atlas: not checked.
