# PhET simulations for the Wonder Book 好奇百科 physics shelf

Research date: 2026-12-29. Read-only: no project file was changed. This is not legal advice.

## Recommendation

**Use option C, in a small form.** Self-host the **last CC BY 4.0 build** of about 5–6 sims on our own origin. Load each sim only after a child taps "試試看 Try it". Open it with `?locale=zh_TW&yotta=false&allowLinks=false`. Show the PhET attribution beside it.

Why:

- **Licence.** PhET now publishes sims under CC BY-NC 4.0. Older builds, published before 2026-03-29, stay under CC BY 4.0, and CC BY allows commercial use. A later paid product can keep those copies. It cannot keep the latest builds without a PhET commercial licence (evidence E1–E3).
- **Privacy.** On PhET's server, or with default settings, a sim loads Google Tag Manager and sends pings to phet.colorado.edu. With `yotta=false`, a self-hosted copy made **0 outside requests** in a Chrome test (E7). This matches the rule for our videos: no third-party server until a tap, and in this case none after the tap either.
- **Fit.** About half of our 10 topics have a good PhET match for ages 7–12 (table below). Light-and-shadow, gravity and pulleys have no good match, so skip them.

Rules to keep (E2): leave the PhET logo visible and unchanged. Put the exact attribution text near the sim. Do not use the PhET name or logo in promotion or marketing.

**The strongest case for the other option (A: a link card to the latest sim on phet.colorado.edu):**

- Option A costs almost nothing: no 3–6 MB files, and no frozen copies.
- The historical licence page calls old builds "outdated and no longer maintained" (E3). A link always opens the newest build, with the newest bug fixes and zh_TW wording.
- Wonder Book is free and has no ads today. Linking to the latest build is plain non-commercial use, and it needs no extra work.
- A link can go straight to the sim file, for example `…/magnet-and-compass/latest/magnet-and-compass_zh_TW.html?yotta=false`. That skips the PhET website page, which loads Google Tag Manager (E6).
- Option A has two limits. If the site becomes paid, PhET's Terms of Use forbid even linking "for commercial activities without a separate commercial agreement" (E4). Option A also still contacts phet.colorado.edu and Cloudflare after the tap.

**The strongest case for D (no PhET):** each of our topics already has its own animated scene. PhET sims are built for inquiry with sliders and numbers, usually with a teacher, and the "Basics" sims start at Grade K–5 at the youngest. The legal picture for a future paid product has open questions: the trademark rules and the Terms of Use clause about linking (E4). Adding no sims avoids all of this.

## Topic → sim table

Data comes from PhET's metadata service (E5) and from the files themselves. The grade-level numbers are 0–3. I read them as 0 = Elementary (K-5), 1 = Middle (6-8), 2 = High (9-12), 3 = University. That reading is **inferred**: the numbers follow the order of PhET's grade-level labels, and the site page was not checked. "zh_TW" means the metadata lists a zh_TW translation. Every sim below has one.

"Last CC BY build" is the newest version whose file header says "licensed under Creative Commons Attribution 4.0". Its build date is from `buildTimestamp` in the file. All builds were checked by download.

| Our topic | Best PhET sim (zh_TW title) | Latest (CC BY-NC), size of `_all.html` | Last CC BY 4.0 build, built, size | Grades (inferred) | Ages 7–12 alone? (my judgement) |
|---|---|---|---|---|---|
| 磁鐵 magnets | [Magnet and Compass](https://phet.colorado.edu/sims/html/magnet-and-compass/latest/magnet-and-compass_all.html) (磁鐵與羅盤) | 1.0.9, 2.89 MB | **1.0.5**, 2026-02-09, 2.86 MB | K-5 → Uni | **Yes.** Drag the magnet and watch the compass. Rendered in zh_TW (screenshot test). |
| 磁鐵 (alt) | [Magnets and Electromagnets](https://phet.colorado.edu/sims/html/magnets-and-electromagnets/latest/magnets-and-electromagnets_all.html) (磁鐵與電磁鐵) | 1.0.9, 2.93 MB | 1.0.5, 2026-02-09, 2.90 MB | K-5 → Uni | Ages 9+: it adds a coil and a battery. |
| 光和影子 light-shadow | [Geometric Optics: Basics](https://phet.colorado.edu/sims/html/geometric-optics-basics/latest/geometric-optics-basics_all.html) (幾何光學：基礎) | 1.3.18, 3.88 MB | 1.3.14, 2026-02-09, 3.72 MB | K-5 → High | **Weak match.** It is about lenses and mirrors, not shadows. PhET has no shadow sim in its HTML5 list. Skip. |
| 聲音 sound | [Waves Intro](https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro_all.html) (波的介紹), Sound screen | 2.1.2, 3.78 MB | **1.1.21**, 2026-02-09, 3.26 MB | K-5 → 6-8 | **Yes**, on its Sound screen. Note: 1.1.22–1.1.24 are already NC. |
| 重力 gravity | [Gravity Force Lab: Basics](https://phet.colorado.edu/sims/html/gravity-force-lab-basics/latest/gravity-force-lab-basics_all.html) (萬有引力實驗室：基礎) | 1.1.29, 6.00 MB | 1.1.23, 2026-02-09, 5.85 MB | K-5 → 6-8 | **Weak.** It shows the force between two masses in newtons, not "things fall". [Gravity and Orbits](https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html) (1.6.26 CC BY, 4.95 MB, K-5 → Uni) fits ages 9+. Probably skip. |
| 浮和沉 float-sink | [Density](https://phet.colorado.edu/sims/html/density/latest/density_all.html) (密度) | 1.2.12, 5.30 MB | **1.2.8**, 2026-02-15, 5.25 MB | K-5 → Uni | **Yes**, ages 8+: drop blocks in water. |
| 浮和沉 (alt) | [Buoyancy: Basics](https://phet.colorado.edu/sims/html/buoyancy-basics/latest/buoyancy-basics_all.html) (浮力：基礎) | 1.2.13, 5.27 MB | 1.2.8, 2026-02-14, 5.20 MB | 6-8 → High | Ages 10+; it uses force arrows. |
| 電 electricity | [Balloons and Static Electricity](https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity_all.html) (氣球和靜電引力) | 1.5.28, 5.25 MB | **1.5.21**, 2026-02-15, 5.19 MB | K-5 → Uni | **Yes.** Rub the balloon on a sweater. |
| 電 (alt) | [Circuit Construction Kit: DC](https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html) (電路組裝套件：直流電) | 1.5.4, 3.95 MB | 1.4.3, 2026-02-09, 3.44 MB | K-5 → Uni | Ages 9+: build a circuit with a bulb. Note: 1.4.4 is already NC. |
| 槓桿和滑輪 simple-machines | [Balancing Act](https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html) (zh_TW title "平衡動作") | 1.3.9, 3.52 MB | **1.3.5**, 2026-02-08, 3.49 MB | K-5 → Uni | **Yes**, for the lever (seesaw) part. PhET has no pulley sim in its HTML5 list. |
| 熱 heat | [States of Matter: Basics](https://phet.colorado.edu/sims/html/states-of-matter-basics/latest/states-of-matter-basics_all.html) (物質三態：基礎) | 1.2.25, 2.71 MB | **1.2.21**, 2026-02-10, 2.64 MB | K-5 → High | Ages 9+: heat and cool the particles. [Energy Forms and Changes](https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html) (1.4.22 CC BY, 4.33 MB, K-5 → Uni) is a second choice, with blocks heated on a burner. |
| 氣壓 air-pressure | [Gases Intro](https://phet.colorado.edu/sims/html/gases-intro/latest/gases-intro_all.html) (氣體概念介紹) | 1.1.9, 2.94 MB | **1.1.5**, 2026-02-27, 2.89 MB | K-5 → 6-8 | Ages 9+: pump gas in and read the pressure gauge. |
| 水壓 water-pressure | [Under Pressure](https://phet.colorado.edu/sims/html/under-pressure/latest/under-pressure_all.html) (壓力之下) | 1.1.38, 1.66 MB | **1.1.34**, 2026-02-11, 1.60 MB | 6-8 → Uni | Ages 10+: a gauge in a pool, with numbers in kPa. Its Atmosphere switch also fits air pressure. |

Suggested first set (5): magnets, sound, float-sink (Density), electricity (Balloons), simple-machines (Balancing Act). Add heat, air-pressure and water-pressure later if Hank wants sims for older children.

Each `_all.html` holds every language, and `?locale=zh_TW` or `?locale=en` picks one. The PhET server also has a per-locale file, `<sim>_zh_TW.html`. The table lists `_all.html` sizes, which are 1.6–6.0 MB. The magnet-and-compass file compresses to 0.88 MB with gzip and 0.72 MB with brotli. Cloudflare Pages allows 25 MiB per file (E9).

## Evidence

**E1. Current licence: CC BY-NC 4.0.** Source: https://phet.colorado.edu/en/licensing. The page is a JavaScript app, so I read its text from the site's own JS bundle (`/_m/e09ca51c….js`):

- "The Regular HTML Simulation Files ("PhET simulations") are published under the Creative Commons Attribution–NonCommercial license (CC BY-NC 4.0), which permits free use and redistribution for non-commercial purposes in accordance with the license and the PhET Website and Content Terms of Use."
- Commercial use: "PhET defines "commercial use" as any use that provides commercial advantage or monetary compensation. Commercial use may include, but is not limited to:" "Incorporating simulations into paid or subscription-based products", "Including simulations on ad-supported websites or monetized YouTube channels", "Using simulations or their screenshots in marketing or advertising", "Non-profits using or distributing simulations as part of a paid, fee-based, or fundraising product or service", "Government or institutional distribution programs". Also: "all commercial use of PhET simulations requires a commercial license from the University of Colorado Boulder." Contact: phet-partnerships@colorado.edu (from the Substack post).
- Every one of PhET's 128 HTML sims lists `licenseUrls` of `by-nc/4.0` and `GPL/2.0` in the metadata (E5).

**E2. Attribution, name and logo.** Source: https://phet.colorado.edu/en/licensing.

- Current builds: "Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY-NC 4.0 (https://phet.colorado.edu)."
- Historical builds: "Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu)." (source: E3)
- Placement: "Attribution must appear as close as possible to the point of use and be human-readable." "Translations of the attribution text are permitted; other modifications are not permitted." "Inclusion of this attribution does not by itself make the use non-commercial, fair, or permitted."
- Logo: "The PhET logo must remain visible, unobstructed, and unaltered. It may not be concealed or replaced."
- Trademark: "Any use of the PhET brand or likeness—including the name, logo, icons, or simulations—for promotional, marketing, or advertising purposes requires a separate license agreement."

**E3. Historical CC BY 4.0 terms.** Source: https://phet.colorado.edu/en/licensing/html. This URL is in each old file's header; I read the text from the site bundle. It is titled "Historical Software Agreement … For PhET Regular HTML Simulation File versions published prior to March 29, 2026".

- "Historical PhET Simulations were published under the Creative Commons Attribution 4.0 License (CC BY 4.0)."
- "Historical PhET Simulations may be freely used and/or redistributed by third parties (e.g., students, educators, school districts, museums, publishers, vendors, etc.) for non-commercial or commercial purposes."
- How to check a build: open the About dialog. "Simulations with a publication date prior to 2026-03-29 are Historical PhET Simulations."
- Warning on that page: "You are viewing licensing information linked from an outdated and no longer maintained simulation version."
- File check: the header of `magnet-and-compass/1.0.5/…_all.html` says "This file is licensed under Creative Commons Attribution 4.0" and points to `/en/licensing/html`. Version 1.0.6 was built 2026-03-27 but says CC BY-NC. So **always check the file header**, not only the build date.
- Substack, 2026-03-30, https://phetsims.substack.com/p/a-small-change-to-support-a-big-mission: the post says PhET moved "its entire simulation library" to CC BY-NC. It does not mention copies that people already downloaded.
- 2025 Impact Report, https://phet.colorado.edu/publications/PhET_Impact_Report_2025.pdf: its table of contents has "Shift to CC BY-NC License". The text says: "We are also transitioning our core simulation collection from a CC BY to a CC BY-NC license — this will further enable PhET to generate revenue from products and services built around our simulations."

**E4. Terms of Use** (Version 1.0, effective 2026-09-20). Source: https://phet.colorado.edu/en/terms-of-use, read from the site bundle.

- "Use, link to, or direct traffic to any Content, the Site, or any other content owned or provided by PhET, whether publicly available or available through a separate license from PhET, for commercial activities without a separate commercial agreement." This item is prohibited.
- "Frame the Site, place pop-up windows over its pages, or otherwise affect the display of its pages" is also prohibited. This refers to the website. PhET itself offers "Display code to embed the simulation" on each sim page, so an iframe of a sim file is an offered use. **Not verified:** whether this Terms clause covers self-hosted CC BY copies.

**E5. Sim metadata.** Source: https://phet.colorado.edu/services/metadata/1.3/simulations?format=json&type=html (6.9 MB JSON). It gives each sim's version, `lowGradeLevel`/`highGradeLevel`, the `localizedSimulations` keys (where I found zh_TW) and `licenseUrls`. Almost every sim's `updateTime` is 2026-10-28/29.

**E6. Privacy policy** (Version 1.3, effective 2025-05-16). Source: https://phet.colorado.edu/en/privacy-policy, read from the bundle.

- "no PII is ever collected when a user runs a PhET simulation, whether directly from our website, … embedded in other websites or products, or downloaded on a device."
- "Limited non-personally identifiable information is collected when a simulation is run (simulation name, simulation version, simulation language, timestamp, domain, URL, referrer, simulation type, type of device, browser information, and anonymized IP address)…"
- "the PhET website and PhET simulations collect non-personally identifying information through the use of Google Analytics tracking services…"
- The website HTML, for example `/en/licensing`, loads `googletagmanager.com` (GTM-WLNGBXD).

**E7. What a sim file contacts (my test).** I downloaded `magnet-and-compass_zh_TW.html` (latest) and `magnet-and-compass/1.0.5/…_all.html`. Playwright with the local Chrome served each file from a fake origin and blocked and logged every other request. The test ran for 20 s with no clicks.

- Latest file, no query: **4 outside requests**: `GET https://www.googletagmanager.com/gtm.js?id=GTM-WLNGBXD`, `GET https://phet.colorado.edu/yotta/immediate.gif?…` (with project, version, locale, domain, href, referrer), `GET …/yotta/sanity.gif?…`, and `POST https://phet.colorado.edu/services/check-html-updates`.
- Latest file with `?yotta=false&allowLinks=false`: **0 outside requests**.
- 1.0.5 (CC BY) with `?locale=zh_TW&yotta=false&allowLinks=false`: **0 outside requests**, and the sim showed a zh_TW interface (條狀磁鐵, 羅盤, 磁場計) with the PhET logo.
- Why: in the code, the analytics script starts with `if(!phet.chipper.queryParameters.yotta)return;`. The update check is on only when `queryParameters.yotta` is true. `yotta` is a public query parameter (`defaultValue:!0,public:!0`). `ga4` is loaded only when a `ga4` id is passed. `allowLinks=false` hides the menu links to phet.colorado.edu.
- Server headers for the sim file: no `X-Frame-Options` and no CSP frame rule, plus `access-control-allow-origin: *`. So option B can show the sim in an iframe.
- Scripts and test files: (a scratch file from the study, not kept), (a scratch file from the study, not kept).

**E8. Offline download.** The site has "Download simulation" on each sim page and an "Offline Access" page (bundle strings). Old versions stay at `https://phet.colorado.edu/sims/html/<sim>/<version>/<sim>_all.html` (HTTP 200 for every version in the table). The folder listing is closed (403), so I found versions by trying numbers.

**E9. Cloudflare Pages file limit.** "The maximum file size for a single Cloudflare Pages site asset is 25 MiB." Source: https://developers.cloudflare.com/pages/platform/limits/

## Options compared

| | A. Link card, new tab | B. iframe after a tap (PhET server) | C. Self-host CC BY copy, iframe after a tap | D. No PhET |
|---|---|---|---|---|
| Third-party contact | After the tap: phet.colorado.edu and Cloudflare. A link to the sim page loads GTM. A link to `…_zh_TW.html?yotta=false` skips it. | After the tap: phet.colorado.edu. With `?yotta=false`, no GTM and no pings (E7). | **None** (E7) | None |
| Licence while free | OK (NC) | OK (NC), with attribution | OK (CC BY), with attribution | n/a |
| Licence if paid later | The Terms forbid linking for commercial use without an agreement (E4) | Needs a PhET commercial licence | **CC BY allows it** (E3). Trademark limits stay (E2). | n/a |
| Up to date | Always | Always | Frozen at a 2026-02 build | n/a |
| Cost | ~0 | Small component | 1.6–6 MB per sim in `public/`, plus an attribution line | 0 |
| Child stays in our app | No (new tab, the child can go elsewhere on PhET) | Yes | Yes | Yes |
| Strongest case | Cheapest, always current, PhET maintains it | Stays in our app, current, nothing to host | The only option that is private, stays in our app and is safe for a paid product | Our own scenes already teach each idea. No legal or brand risk. No sliders made for teachers. |

Implementation notes for C (not built):

1. Put the files in `public/phet/<sim>-<version>.html`, not in the JS bundle.
2. A new card, like `src/VideoCard.tsx`, shows our own picture first. After a tap, it opens an iframe to `/phet/<sim>-<version>.html?locale=zh_TW&yotta=false&allowLinks=false`. Use `locale=en` for English.
3. Put the attribution line under the iframe.
4. Add a test that fails if a sim file is not the CC BY build, or if the URL lacks `yotta=false`.

## What I could not check

- The sim pages on phet.colorado.edu are a JS app, so I did not read the grade labels or translation lists there. The grade mapping 0–3 → K-5…University is **inferred**. zh_TW is from the metadata, and I checked the rendering only for Magnet and Compass 1.0.5.
- **Not verified:** how complete each zh_TW translation is, or whether the historical build has the same zh_TW strings as the latest build.
- **Not verified:** whether PhET's Terms of Use (linking for commercial use, framing) bind self-hosted CC BY copies or a link from a paid product. This is a question for a lawyer or for phet-partnerships@colorado.edu.
- **Not verified:** the source-code licence of each sim repo on GitHub. `chipper` and `babel` are MIT. Sim repos are unknown. The metadata lists GPL 2.0 next to CC BY-NC. This does not affect the use of the built files under CC BY.
- **Not verified:** the age fit for ages 7–12 without a teacher. That column is my judgement from what each sim shows. Neither a child nor Hank tested any sim.
- I did not test the sims on an iPad or phone, and I did not test sound, touch, or memory use with several 5 MB sims.
- The PhET licensing FAQ was not found as a separate page. The FAQ strings in the bundle are about PhET Studio (presets), not about embedding.
