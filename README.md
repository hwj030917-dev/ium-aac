# 이음말 · Ium AAC

**A voice that fits any kind of touch.**

Ium AAC is an **offline, bilingual (한국어 / English) AAC board** — augmentative and alternative communication — for people who find speech hard: non-speaking autistic people, people with cerebral palsy, ALS, aphasia after stroke, and anyone temporarily voiceless while intubated. One static page, no account, no server, and **zero network requests after load**.

Built for **[Hack4Service: AccessHack](https://hack4service-neurohack.devpost.com/)** (Devpost, 2026) as a solo entry by **Wonjun Hwang (황원준)**, Gyeongsang National University.

- **Live app:** https://hwj030917-dev.github.io/ium-aac/
- **Repository:** https://github.com/hwj030917-dev/ium-aac
- **Thumbnail:** [`docs/thumbnail.png`](docs/thumbnail.png) · **Architecture:** [`docs/architecture.png`](docs/architecture.png)
- **Accessibility statement:** [`docs/accessibility.md`](docs/accessibility.md) · **Devpost story:** [`docs/about-project.md`](docs/about-project.md)

![Ium AAC](docs/thumbnail.png)

---

## The problem

Talking is how you ask for water, say "that hurts, here", call for help, or answer a doctor. For millions of people that channel is slower, weaker or absent — and the tools that replace it are often paid, English-first, or assume one kind of body.

| Fact | Value | Source |
|---|---|---|
| People with disabilities who report difficulty communicating (2023 survey) | **22.4%** — autism spectrum **88.7%**, language disability **86.7%**, intellectual disability **72.4%**, hearing **42.5%**, brain lesion **38.2%** | 2023 장애인실태조사 (보건복지부), cited in 한국장애인단체총연맹 정책리포트 제473호, 2026-11-20 ([kofdo.kr PDF](https://kofdo.kr/wp-content/uploads/2026/11/%ED%95%9C%EA%B5%AD%EC%9E%A5%EC%B4%9D-%EC%9E%A5%EC%95%A0%EC%9D%B8%EC%A0%95%EC%B1%85%EB%A6%AC%ED%8F%AC%ED%8A%B8-473%ED%98%B8.pdf)) |
| People with intellectual / autism disabilities who report **needing** a communication aid vs. **owning** one vs. **having used** one | **0.8% → 0.2% → 0.1%** (need rose from 0.4% / 11,404 in 2020 to **0.8% / 21,437** in 2023) | same report, 2023 장애인실태조사 |
| Regions running the disability-services AAC intervention programme | **2** (성남시, 남원시) | same report; 뉴시스 2026-11-20 ([newsis.com](https://www.newsis.com/view/NISX20261120_0003876242)) |
| Mayors/provinces that adopted a 장애인 의사소통 권리 조례 | 11 of 17, including **경남 (2025-06-12)** | same report |

The data points to three gaps this project takes on directly:

1. **Cost and access.** AAC needs (0.8%) outstrip ownership (0.2%) by roughly four to one, and hands-on AAC services cover two districts. A free web page that works on any phone with a browser removes the login, price and installation hurdles.
2. **One kind of body.** Most boards assume a precise finger tap. People with cerebral palsy, tremor, locked-in syndrome or ASD-adjacent motor planning differences may use eye-gaze, a head mouse or a single switch. Ium AAC ships **dwell selection**, **row→item switch scanning** (auto and two-switch step), and a full keyboard layer on the same page.
3. **Communication is not only "what is it" — it is "where does it hurt".** Pain is the message a non-speaking person most needs to send fast, and a board of nouns cannot send it. Ium AAC includes a **front/back body map, a 0–10 scale, sensations and timing** that compose a clinician-ready Korean sentence with correct particles, plus a **full-screen pain card**.

## What Ium AAC does

Five screens, one page, bilingual (한국어 / English toggle at any time):

### 01 — 말하기 · Talk
- **9 categories · 139 word tiles** (`핵심 20 · 사람 12 · 기분 14 · 먹고 마시기 16 · 몸·아픔 19 · 장소 14 · 활동 18 · 도움·긴급 14 · 때·연결 12`), every tile an original pictogram + Korean and English label.
- **Sentence bar** — tiles stack into chips; tap a chip to remove it. Speak ▶ joins the tiles and sends them to the device's speech synthesis (ko-KR / en-US).
- **Quick words** — six one-tap phrases that speak immediately (예, 아니요, 도와주세요, 잠깐만요, 천천히 말해 주세요, 다시 말해 주세요).
- **Type to speak** — for people who can type but cannot voice (post-surgery, laryngectomy, intubation).
- **Speaking overlay** — the sentence appears in very large type while it is spoken.
- Tile tap-speak, speech rate, and voice are all adjustable.

### 02 — 아픔 표현 · Pain communicator
- **Front and back body figures** with **15 selectable regions** (12 on the front figure, 10 on the back, 7 shared; 머리, 눈, 귀, 목, 어깨, 가슴, 배, 팔, 손, 다리, 무릎, 발, 등, 허리, 엉덩이 — multi-select). Regions are deliberately side-neutral so nobody has to work out whether "left" is their left or the picture's left.
- **0–10 level** with both number and words (조금 / 꽤 / 많이 / 정말 많이) — never colour alone.
- **10 sensations** (욱신거려요, 쑤셔요, 찌르듯해요, 타는 듯해요, 묵직해요, 조여요, 저려요, 얼얼해요, 가려워요, 부어요) and **6 timings** (지금, 아까부터, 계속, 가끔, 갑자기, 어제부터).
- **Korean particle grammar** is generated: subject marker 이/가 from the final consonant, and 와/과 when two regions are joined.
  `허리 + 무릎 + 7 + 욱신거려요 + 아까부터` → **"허리와 무릎이 7만큼 아파요. 욱신거려요. 아까부터 아파요."**
  English: *"My lower back and knees hurt. Pain level 7 out of 10. It throbs. It hurts for a while."*
- **Hospital card** — full-screen, high-contrast large text with one button to speak it, for handing the phone to staff.

### 03 — 응급 카드 · Emergency / conversation card
- A full-screen bilingual statement: *"저는 말로 의사표현이 어렵습니다. 이 화면의 버튼을 누르면 제 말이 나옵니다. 천천히 기다려 주세요. 예·아니요 질문으로 물어봐 주세요."* / *"I find it hard to speak. I use this screen to communicate. Please give me time, and ask me yes-or-no questions."*
- **8 one-tap emergency phrases** (도와주세요, 119에 전화해 주세요, 아파요, 화장실에 가고 싶어요, 천천히 말해 주세요, 예/아니요로 물어봐 주세요, 이해했어요, 다시 말해 주세요).
- Optional **name / helper contact / note** shown only if the user fills them in (Settings → Help-card details).

### 04 — 최근 기록 · History
- The last **50 spoken sentences** with time, source (문장 · 빠른 말 · 직접 입력 · 아픔 · 카드), one-tap replay and one-tap clear. Stored on the device only.

### 05 — 설정 · Settings
- **Input mode**: Touch · Dwell · Switch scan · Keyboard.
- **Display**: tile size (4 steps), picture+word / word-only, light/dark, high contrast (black/yellow), colour-blind friendly palette (Okabe–Ito based), wide letter spacing, reduce motion.
- **Speech**: rate 0.5–1.6×, tap-speak, big overlay, voice picker.
- **My tiles**: add custom tiles (Korean/English label, 138 pictogram choices, category), hide unused tiles, restore, reset.
- **Backup**: export the whole profile as JSON (Blob download), import by file or paste.
- **Card details** and an About / privacy section.

## Access is the feature, not a setting bolted on

| Need | What the app does |
|---|---|
| **Motor — tremor, spasticity, fatigue** | 44 px+ targets everywhere, large tile sizes up to ~200 px, **dwell selection**: rest the pointer (eye-gaze, head mouse, trackpad) on a tile for 0.4–3.0 s while a ring fills; leaving early cancels. Works on every `[data-dwell]` control: tiles, tabs, chips, quick words, speaking buttons. |
| **Motor — one or two switches** | **Switch scanning**: *Auto (single switch)* highlights a whole row (the nav bar is the first row, so every screen is reachable), Space/Enter enters the row, Space/Enter selects the tile, Esc steps back. *Manual (two switches)* steps through every control one at a time — Space = next, Enter = select. Speed 0.6–4.0 s. |
| **Motor — keyboard only** | Arrow-key grid navigation with roving focus, Enter/Space select, Backspace delete, Ctrl/Cmd+Enter speak, `/` jumps to type-to-speak, Esc back. |
| **Vision** | High-contrast theme (black background, white text, yellow accents/focus), dark theme, very large tile/type sizes, pictograms + words or words only, colour-blind palette, visible 4 px focus ring, all contrast measured ≥ 4.5:1. |
| **Cognitive / neurodivergent** | One job per screen, a stable layout that never moves controls, plain Korean labels, pictograms beside every word, no pop-ups/timers/carousels, no scoring or streak pressure, optional picture-free word mode, wider letter spacing for reading comfort, and "speak each tap" audio feedback that can be switched off. |
| **Hearing** | Every utterance is also shown as huge text (overlay / pain card / card statement); nothing depends on sound alone. |
| **Temporary / situational** | Type-to-speak for intubated or post-operative patients; emergency card for first conversations with staff; pain card for triage. |
| **Autonomy & privacy** | No account, no tracking, no ads, no uploads. Optional personal details are opt-in. History and everything else can be erased in one tap. The English statement stays visible even in Korean mode so a passer-by can help. |

## Privacy & offline

- **Static files only**: `index.html`, `style.css`, 7 classic scripts. No framework, no bundler, no external font, no CDN, no analytics, no service worker needed.
- After load, the app issues **0 network requests** — asserted by the test suite (any request outside the local origin fails the build).
- The only persistence is `localStorage['ium-aac-profile-v1']`: settings, custom/hidden tiles, optional card text and history.
- Export is a local Blob download; import is `FileReader` + `JSON.parse`. Nothing leaves the device.
- The app degrades gracefully when speech synthesis is unavailable: it explains in a toast and still shows the text large.

## Technology stack

- **HTML5, CSS (custom properties, `:has()`, grid), vanilla JavaScript (ES5-compatible IIFEs)** — no dependencies.
- **Web Speech API** — `SpeechSynthesisUtterance` for ko-KR / en-US output, local voice preference, rate control.
- **Web Storage API (`localStorage`)**, **Pointer Events**, **SVG** (pictograms and body map), **Blob + FileReader** for backup.
- **Playwright (Python)** — headless Chromium test harness and screenshot capture (`tools/check.py`, 106 assertions).
- **Python + Pillow-free SVG rendering** — `tools/make_thumbnail.py`, `tools/make_architecture.py`.

## Run it locally

```bash
cd work/hackathons/ium-aac        # or your clone of the repo
python3 -m http.server 8000       # any static server; file:// also works
# open http://localhost:8000/
```

### Run the tests

```bash
python3 tools/check.py            # 106 assertions; exits non-zero on failure
python3 tools/check.py --stills   # also regenerates docs/*.png screenshots
python3 tools/make_thumbnail.py   # docs/thumbnail.png (1200×800)
python3 tools/make_architecture.py
```

The test suite launches the real page with a spy `speechSynthesis` and checks: onboarding, dwell select + cancel timing, touch sentence building, quick words, type-to-speak, keyboard grid navigation, Ctrl+Enter, language toggle (ko↔en, TTS lang), pain grammar ("허리와 무릎이 7만큼 아파요. 욱신거려요. 아까부터 아파요."), hospital card, emergency card + details, history replay/clear, every display setting, custom tiles/hide/restore/reset, JSON export/import + invalid import, **auto and manual switch scanning**, 390 px mobile overflow on all 5 screens, ≥ 44 px targets, measured contrast ≥ 4.5:1, ARIA names/roles, persistence across reload, zero external requests, zero console/page errors, and no `NaN`/`undefined` text.

## Repository layout

```
index.html                 app shell, five screens, dialogs
style.css                  design system, themes, dwell/scan states, print
src/
  board.js                 139 tiles × 9 categories, quick words, pain data, card text
  icons.js                 138 pictogram keys (132 original SVG drawings)
  i18n.js                  Korean / English interface strings
  storage.js               localStorage profile: defaults, merge, clamping
  speech.js                SpeechSynthesis wrapper with graceful fallback
  access.js                dwell controller + row/item & step switch scanner
  app.js                   state, rendering, pain grammar, settings, backup, keyboard
tools/
  check.py                 Playwright verification (106 checks) + screenshots
  make_thumbnail.py / thumbnail.html
  make_architecture.py
docs/
  thumbnail.png, architecture.(svg|png)
  01-welcome.png … 13-high-contrast.png, 09b-settings-tiles.png
  accessibility.md         accessibility statement + measured evidence
  about-project.md         Devpost "About the project" copy
  devpost-submission.md    submission record
```

## How it was built — challenges

- **Making a dwell that forgives.** Dwell selection is easy to get wrong: a ring that doesn't restart feels broken, a tap that fires after hover-activation double-selects, and a scroll shouldn't count as a selection. The implementation uses one delegated `pointerover`/`pointerout` listener, one timer, an SVG ring with `pathLength=100`, cancels on `pointerdown`, `Escape`, scroll and blur, ignores `pointerType === 'touch'` (a tap is already a selection), and re-uses the same ring on every control.
- **A scanner that can reach the navigation.** Scan groups begin with the nav bar. Auto mode selects a *group* first (row highlight), then an *item*, then advances to the **next** group so the user isn't trapped on one row. Manual mode flattens the same groups into a single step sequence (`Space`/`→` next, `Enter` select). Body-map `<g>` regions get an `onActivate` hook because SVG elements don't all expose `.click()`.
- **Korean particles without a language model.** A correct pain sentence needs 이/가 by batchim and 와/과 when combining regions. Each region carries its own particle; combining uses the previous region's particle to pick 과/와. No NLP dependency, and the result is auditable.
- **Not making up a data set.** Every number on this page is a quoted, sourced survey result, and every pictogram and string is original to the project. The app is careful to say it is **not** a medical diagnosis.
- **Bilingual from the first line of code.** Every visible string lives in `i18n.js` or in tile objects with `ko`/`en` pairs; toggling re-renders tabs, tiles, chips, body-map aria-labels and the speech language in place.

## What it does not do (limitations)

- **No symbol standard (ARASAAC / Picture Communication Symbols).** Pictograms are original so the app stays licence-clean and offline, but teams used to a specific symbol set cannot import one yet.
- **No phrase prediction or grammar correction.** Sentences are the user's tiles joined in order; Korean is understandable telegraphic speech ("나 화장실 가고 싶어" works as-is).
- **No recorded human voice.** Speech output depends on whatever voice the device provides; some Android devices lack a Korean voice. A caretaker-recorded voice bank is the next feature.
- **Not user-tested with AAC users yet.** Design decisions are grounded in published accessibility practice (WCAG 2.2, switch-scanning and dwell conventions), not in a co-design study. The honest next step is testing sessions with an SLP and AAC users.
- **Single profile.** One profile per browser (export/import moves it).
- **Not a medical device.** Pain messages are a communication aid; clinicians still assess.

## What's next

1. **Co-design sessions** with Korean AAC users, SLPs and activity assistants to validate tile set, dwell defaults and the pain scale.
2. **Phrase prediction** trained locally from the user's own history (client-side n-grams) — still zero network.
3. **Caregiver-recorded voice** clips per tile and for the 8 emergency phrases.
4. **Import/export in open symbol formats** (ARASAAC open pictograms) and a printable low-tech board.
5. **Korean particle chips** (topic/object markers as selectable tiles) and English morphology for longer sentences.
6. **Multi-profile** on shared ward tablets, with PIN-free switching.

## AI disclosure & credits

Solo entry: **Wonjun Hwang (황원준)**, 행정학과 3학년, 경상국립대학교. This project was built by a solo student with an AI assistant (Pickle, based on Claude) under his direction — the assistant drafted code, pictograms, copy, documentation and tests, which he reviewed and submitted. All statistics and legal references are cited to their public sources; no third-party assets, fonts or icon libraries are bundled.

## Sources

- 한국장애인단체총연맹, 장애인정책리포트 제473호 「당신의 의사소통은 권리입니까? — AAC 현황과 과제」 (2026-11-20) — https://kofdo.kr/wp-content/uploads/2026/11/%ED%95%9C%EA%B5%AD%EC%9E%A5%EC%B4%9D-%EC%9E%A5%EC%95%A0%EC%9D%B8%EC%A0%95%EC%B1%85%EB%A6%AC%ED%8F%AC%ED%8A%B8-473%ED%98%B8.pdf
- 뉴시스, 「장애인 10명 중 2명은 의사소통 어려워…지원도 제각각」 (2026-11-20) — https://www.newsis.com/view/NISX20261120_0003876242
- 에이블뉴스, 「장애인 22.4%가 의사소통 어려움, 지역·연령에 따라 지원 격차까지」 (2026-11-20) — https://www.ablenews.co.kr/news/articleView.html?idxno=234774
- 발달장애인 권리보장 및 지원에 관한 법률 제10조(의사소통지원) [법률 제22021호, 시행 2026-10-02] — https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290147
- UN Convention on the Rights of Persons with Disabilities, arts. 2 & 21 (AAC as communication) — https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2 — https://www.w3.org/TR/WCAG22/

## License

MIT — see [`LICENSE`](LICENSE).
