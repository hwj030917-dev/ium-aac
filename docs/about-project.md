# About the project — paste-ready copy for Devpost

## Inspiration

Talking is how you ask for water, say "that hurts, here", call for a nurse, or answer a doctor's question. When that channel is slow, unreliable or absent, everyday life gets quieter and smaller — and the tools that are supposed to replace it often cost money, assume English, need an account, or assume one kind of body that can tap a small button precisely.

I am a public administration student in Korea, not an AAC user. What drew me to this problem is a number: in the 2023 Korean disability survey, **22.4% of people with disabilities reported difficulty communicating** — 88.7% among people with autism spectrum disabilities, 86.7% with language disabilities, 72.4% with intellectual disabilities. And among people with intellectual and autism disabilities, **0.8% said they need a communication aid, but only 0.2% own one and 0.1% have used one** (한국장애인단체총연맹, 정책리포트 제473호, 2026-11-20). A handout in Korean. Free. No sign-up. That gap is something a student with a browser and a few hours can actually shrink.

So I built **이음말 (Ium AAC)** — "linked words" — a free, offline, bilingual AAC board that adapts to how a person can move: a finger, a gaze pointer, a single switch, or a keyboard.

## What it does

Ium AAC is one static web page with five screens. It works offline after first load and stores everything on the device only.

**1. 말하기 · Talk.** 139 word tiles in 9 categories (핵심, 사람, 기분, 먹고 마시기, 몸·아픔, 장소, 활동, 도움·긴급, 때·연결), each with an original pictogram and Korean/English labels. Tiles stack into a sentence bar; **말하기** speaks the sentence aloud with the device's built-in speech synthesis (ko-KR or en-US), while the sentence is also shown in huge type. There are six one-tap quick words (예, 아니요, 도와주세요, 천천히 말해 주세요…), a **type-to-speak** field for people who can type but cannot speak, and tap-to-read feedback on every tile.

**2. 아픔 표현 · Pain communicator.** A front and back body figure with 15 selectable regions (multi-select), a 0–10 pain slider that shows both the number and words ("7 · 많이 아파요"), 10 sensation chips (욱신거려요, 쑤셔요, 찌르듯해요…) and 6 timing chips. It builds a **grammatically correct Korean sentence** — choosing 이/가 by the final consonant and 와/과 when joining regions:
`허리 + 무릎 + 7 + 욱신거려요 + 아까부터` → **"허리와 무릎이 7만큼 아파요. 욱신거려요. 아까부터 아파요."**
A full-screen **hospital card** shows the message in giant type with one button to speak it, for handing to a doctor or nurse.

**3. 응급 카드 · Emergency / conversation card.** A bilingual statement ("저는 말로 의사표현이 어렵습니다. 이 화면의 버튼을 누르면 제 말이 나옵니다. 천천히 기다려 주세요. 예·아니요 질문으로 물어봐 주세요.") with 8 one-tap emergency phrases and optional name / helper contact / note fields that appear only if the user fills them in.

**4. 최근 기록 · History.** The last 50 spoken sentences with time and source, one-tap replay, one-tap clear.

**5. 설정 · Settings.** The accessibility layer that makes the board fit a body instead of the other way round:

- **Dwell selection (머무름)** — rest the pointer (eye-gaze, head mouse, trackpad) on any tile for 0.4–3.0 s while a ring fills around it; moving away cancels. Works on tiles, tabs, chips, quick words and action buttons.
- **Switch scanning (스위치 스캔)** — *auto* (single switch, row → item, Space/Enter selects, the navigation bar is the first row so every screen is reachable) or *manual* (two switches: Space = next control, Enter = select). Speed 0.6–4.0 s.
- **Keyboard** — arrow-key grid navigation, Enter, Backspace, Ctrl+Enter to speak, `/` to type.
- **Display** — four tile sizes (up to ~200 px), picture+word or word-only, light/dark, **high contrast (black/yellow)**, colour-blind friendly palette (Okabe–Ito based), wider letter spacing, reduce motion.
- **Speech** — rate 0.5–1.6×, tap-speak on/off, big speaking overlay on/off, voice picker.
- **My tiles** — add custom tiles with any pictogram, hide unused tiles, restore, reset.
- **Backup** — export/import the whole profile as a JSON file on the device.

## How I built it

It is deliberately dependency-free: **HTML5, CSS custom properties, and vanilla JavaScript** in itself-contained files (no framework, no bundler, no CDN, no external font). Speech uses the **Web Speech API** (`SpeechSynthesisUtterance`), persistence uses **localStorage** (`ium-aac-profile-v1`), pictograms and the body map are **inline SVG drawn for this project**. Export is a local Blob download and import uses `FileReader` and `JSON.parse`.

The input layers live in `access.js`: a single delegated dwell controller (one timer, one SVG ring, cancels on leave/pointerdown/Esc/scroll/blur, ignores touch) and a switch scanner that can run row→item or flat step scanning over any list of DOM controls. The app itself (`app.js`) re-renders tabs, tiles, chips and the body-map aria-labels when the language toggles, and generates the Korean pain sentence from per-region particles.

Verification is automated: `tools/check.py` drives the real page in headless Chromium through **106 assertions** — dwell timing and cancel, one-switch and two-switch scanning, keyboard navigation, language switching and TTS language, the exact pain sentence, the hospital card, the emergency card, history, every display setting, custom tiles, JSON export/import and invalid import, 390 px mobile overflow, minimum target height, computed contrast, ARIA roles, persistence across reload, zero external requests and zero console errors. A spy `speechSynthesis` captures every utterance so the tests can assert on what would be spoken.

## Challenges

- **Making dwell forgiving.** A ring that does not restart feels broken; a tap during a dwell double-selects; scrolling should not count. One delegated listener, a forced reflow before the CSS animation, and cancels on `pointerdown`/Escape/scroll/blur solved it.
- **A scanner that can reach the navigation.** My first version trapped the user on the first row: after activating an item the scanner restarted on the same group. I made it advance to the next group after a selection, and made manual mode a flat step sequence. Body-map regions are SVG `<g>` elements, so the scanner gets an `onActivate` hook instead of assuming `.click()`.
- **Korean grammar without a language model.** Particle selection (이/가, 와/과) is rule-based and auditable; the sentence reads naturally without any NLP dependency.
- **Staying honest.** Every statistic is quoted from a dated, public source; every pictogram and string is original; and the app never claims to diagnose or treat.

## Accomplishments

- A complete, working AAC board that fits in ~150 KB of static files and makes **zero network requests after load**.
- Three access routes — dwell, switch, keyboard — on the same page as touch, not in a separate "accessible version".
- A pain communicator that produces a sentence a clinician can read at a glance, with a full-screen card for the bedside.
- 106 automated checks passing, 0 console errors, 0 external requests, measured contrast ≥ 4.5:1, all targets ≥ 44 px, no horizontal overflow at 390 px.

## What I learned

- Accessibility is not a checklist at the end; dwell and scanning are interaction models that shape the DOM (focus order, scan rows, `aria-pressed`) from the beginning.
- A determinate progress ring is a better dwell affordance than a timer: people need to *see* how much longer to hold still.
- Small language details matter. Getting 이/가 and 와/과 right makes the output feel like the user's own sentence, not a machine's.
- The biggest accessibility feature can be **no login**. One URL, no signup, works offline.

## What's next

- Co-design sessions with Korean AAC users, speech-language pathologists and support workers to validate the vocabulary, dwell defaults and pain scale.
- Client-side next-word prediction from the user's own history (still zero network).
- Caregiver-recorded voice clips per tile.
- Importing open symbol sets (ARASAAC) and a printable low-tech board.
- Multi-profile support on shared ward tablets.

## Built with

`html5` · `css` · `javascript` · `web-speech-api` · `speech-synthesis` · `localstorage` · `svg` · `accessibility` · `aac` · `dwell-control` · `switch-scanning` · `korean` · `bilingual` · `playwright` · `python` · `static-site` · `offline-first` · `privacy`

## Try it out

- **Live app:** https://hwj030917-dev.github.io/ium-aac/
- **Source code:** https://github.com/hwj030917-dev/ium-aac

## Sources

- 한국장애인단체총연맹, 장애인정책리포트 제473호 「당신의 의사소통은 권리입니까? — AAC 현황과 과제」 (2026-11-20), citing 2023 장애인실태조사 (보건복지부)
- 뉴시스 (2026-11-20) — https://www.newsis.com/view/NISX20261120_0003876242
- 에이블뉴스 (2026-11-20) — https://www.ablenews.co.kr/news/articleView.html?idxno=234774
- 발달장애인 권리보장 및 지원에 관한 법률 제10조(의사소통지원) — https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290147
- UN CRPD arts. 2 & 21 · W3C WCAG 2.2 — https://www.w3.org/TR/WCAG22/

## AI disclosure

Solo entry by Wonjun Hwang (황원준), Gyeongsang National University. Built with an AI assistant (Pickle, based on Claude) under my direction — the assistant drafted code, pictograms, copy and tests, which I reviewed and submitted. No third-party icon sets, fonts or datasets are bundled; all statistics are cited above.
