# Ium AAC — accessibility statement & evidence

This page records **who the app is for**, **how each access mode works**, **how it maps to WCAG 2.2 AA**, and **what was actually measured** versus what still needs human testing.

## 1. Who it is for

| Group | Barrier Ium AAC targets | Feature that answers it |
|---|---|---|
| Non-speaking autistic people, people with intellectual disability | Board apps cost money, need accounts, or assume English; many have small targets and dense layouts | Free, account-less static page; 139 tiles with original pictograms + plain Korean; predictable layout; no timers or gamification |
| Cerebral palsy, tremor, motor-planning differences | Finger tap is imprecise; tablet edges are hard to hit | **Dwell selection** (0.4–3.0 s), XL tiles (~200 px), 44 px minimum targets, land-on-large-area tiles |
| Locked-in syndrome, ALS, high spinal cord injury | Cannot use touch at all | **Switch scanning** with one switch (auto row→item) or two switches (step scanning) covering the navigation bar and all five screens |
| Aphasia after stroke, dysarthria, laryngectomy, intubation | Can type or recognise words but cannot speak | Type-to-speak, speak overlay, pictogram+word or word-only tiles |
| Deaf / hard of hearing AAC users | Speech-only output excludes them | Every utterance also shown as large text; settings and controls are text+icon, never audio-only |
| Anyone in pain who cannot say where | Pain is a location + intensity + quality + timing message | Front/back body map, 0–10 scale with words, 10 sensations, 6 timings → grammatical Korean sentence + hospital card |
| Communication partners (staff, family) | Don't know how to talk with an AAC user | Emergency card states "I find it hard to speak… ask yes-or-no questions"; five items of evidence in `docs/` |

## 2. How to operate each access mode

### Touch (default)
Tap a tile → it appears in the sentence bar (and is read aloud if tap-speak is on). Tap a chip to remove it. **Speak ▶** reads the sentence. Backspace deletes the last chip, Clear empties it.

### Dwell (머무름) — eye-gaze, head-mouse, tremor, trackpad
1. Settings → Input → **머무름**. Set dwell time 0.4–3.0 s.
2. Rest the pointer on any tile, tab, quick word, chip or action button.
3. A blue ring fills around the control; when it completes the control activates. **Moving away, pressing, scrolling or Esc cancels.**
4. Touch input ignores dwell (a tap is immediate).

### Switch scanning (스위치 스캔) — one or two switches
- **Auto (single switch):** a dashed outline marks the current **row** (first row is the nav bar: 말하기 · 아픔 표현 · 응급 카드 · 최근 기록 · 설정). Press **Space** or **Enter** to enter the row, where one tile is outlined solid; press **Space/Enter** again to select it. **Esc** steps back to the row. Scan speed 0.6–4.0 s. After selecting, scanning continues from the **next** row.
- **Manual (two switches):** one control is highlighted at a time. **Space** (or →) = next control, **Enter** = select. Steps go nav → sentence actions → quick words → category tabs → tile rows in reading order.
- On the Pain screen the body regions and chips are included in the scan list.

### Keyboard
- **Tab** moves through all controls in DOM order; visible 4 px focus ring on every control.
- On the tile grid **arrow keys** move focus, **Enter/Space** select, **Backspace** deletes the last chip, **Ctrl/Cmd+Enter** speaks the sentence, **/** focuses type-to-speak, **Esc** closes overlays/cards or steps the scanner back.
- Body-map regions are focusable `<g role="button">` elements; Enter/Space toggles them.

## 3. WCAG 2.2 AA self-audit

| Guideline | What the app does |
|---|---|
| 1.1.1 Non-text content | Every icon is `aria-hidden`; every tile/button carries a text label or `aria-label`; body-map regions have `aria-label` ("허리 선택") and `aria-pressed`. |
| 1.3.1 Info & relationships | Landmarks (`header`, `nav`, `main`, `footer`), headings (`h1`–`h4`), `role="tablist"/"tab"` + `aria-selected`, `role="radiogroup"`, fieldsets/legends for the pain steps, real `<button>`/`<input>` elements. |
| 1.4.1 Use of colour | Selected states use fill + stroke + `aria-pressed`; pain level shows number **and** word; category uses icon + label + hue. |
| 1.4.3 Contrast (minimum) | Measured in the default theme: tile word **15.7:1**, tile icon **6.45:1**, active nav **5.01:1**, primary button **5.01:1**, mode chip **6.45:1**, quick word **15.7:1**, sentence chip **15.7:1**, status hint **5.55:1** — all ≥ 4.5:1. A high-contrast theme (black / white / yellow) and dark theme are available. || 1.4.4 / 1.4.10 Resize & reflow | No fixed pixel layout; at 390 px viewport all five screens have **0 px horizontal overflow** (measured). Tile sizes up to XL; text scales with browser zoom. |
| 1.4.12 Text spacing | "Wider letter spacing" setting (letter-spacing .055em, word-spacing .14em, line-height 1.65); no content clipped. |
| 1.4.13 Content on hover | Dwell ring is an indicator, not a pop-up; no hover-only content is required to operate anything. |
| 2.1.1 / 2.1.2 Keyboard | Every function is keyboard-operable (verified: arrow grid navigation, Enter select, Ctrl+Enter speak, body-map Enter, Escape paths). No keyboard trap. |
| 2.2.1 Timing adjustable | The only time-based behaviour is dwell (0.4–3.0 s) and scan interval (0.6–4.0 s), both user-adjustable; manual scanning has no timer at all. |
| 2.4.1 / 2.4.3 Bypass & order | Skip link to `#main`; DOM order matches visual order. |
| 2.4.7 Focus visible | `:focus-visible` 4 px outline (`--focus`), plus `outline` on dwell and scan highlight. |
| 2.5.5 Target size (AAA, adopted) | Minimum 44 px height on all interactive elements (measured across buttons, tiles, tabs, chips, nav items). |
| 2.5.7 Dragging movements | No drag-only actions; the pain slider is a native range input (keyboard arrows) with number and text output, and regions/sensations can be chosen without it. |
| 2.5.8 Target size (minimum) | All targets ≥ 44 px (above the 24 px AA floor). |
| 3.1.1 / 3.1.2 Language | `<html lang>` switches with the interface; the English statement on the card is wrapped in `lang="en"` and Korean in `lang="ko"`. |
| 3.2.1 On focus | Focus never changes context. |
| 3.2.2 On input | No field or control changes screen on its own; category tabs change only the tile grid the user is looking at. |
| 3.3.1 / 3.3.2 Labels & instructions | Every input has a visible `<label>`; the input mode cards explain each mode in one sentence; errors (bad JSON import) are explained in a status toast and profile is left untouched. |
| 3.3.3 Error suggestion | Import error names the expected file: "이음말에서 내보낸 JSON인지 확인해 주세요." |
| 4.1.2 Name, role, value | Buttons/tabs/radios are native; custom SVG regions have `role="button"`, `tabindex="0"`, `aria-pressed`; the sentence bar is `aria-live="polite"`; toasts use `role="status"`. |
| 4.1.3 Status messages | Toast (`role="status"`), speaking overlay (`role="status" aria-live="assertive"`), pain sentence box (`aria-live="polite"`). |
| Cognitive load (WCAG 2.2 AAA 3.2.5–3.2.6, COGA guidance) | One task per screen; identical control placement; no memory demands; no time pressure; plain Korean; consistent Help/Back patterns; "speak each tap" can be turned off for quiet settings. |
| Reduced motion | Setting and `prefers-reduced-motion` disable transitions/chip animations while keeping the determinate dwell progress ring. |

## 4. What the automated suite verifies (`tools/check.py`, 106 checks)

- **Input modes:** dwell ring appears, selects after the chosen time, cancels when the pointer leaves early; touch stacking; keyboard grid navigation; auto switch scanning selects a tile via Space only; manual scanning highlights one control at a time and 23 steps reach the first tile, Enter activates it.
- **Language:** `html lang`, UI strings, tile aria-labels, TTS language switch ko-KR ↔ en-US.
- **Pain grammar:** `허리와 무릎이 7만큼 아파요. 욱신거려요. 아까부터 아파요.`; level shows number + word; hospital card mirrors the text; Esc closes; Clear disables speaking.
- **Card / history / backup:** optional details only when filled; history records, replays, clears; JSON export is valid and import restores; invalid JSON fails safely.
- **Display:** every display setting changes `<html data-*>` and the computed style; XL tiles ≥ 150 px; high contrast computes to black background / white tile text; word-only hides pictograms.
- **Mobile & targets:** 390 px viewport, no horizontal overflow on all 5 screens; every target ≥ 44 px tall.
- **Contrast:** computed ratios on 8 representative text/icon elements, all ≥ 4.5:1.
- **ARIA:** tile names present, icons `aria-hidden`, tabs have `role=tab` + `aria-selected`, active nav has `aria-current=page`.
- **Privacy:** 0 requests outside the local origin; 0 console errors; 0 page errors; no `undefined`/`NaN` on any screen.

Run it with `python3 tools/check.py` (Playwright + headless Chromium).

## 5. Not yet verified — honest gaps

- **Manual screen-reader pass (VoiceOver / TalkBack / NVDA) has not been done**; ARIA roles and names are asserted programmatically, not by listening.
- **No usability sessions with AAC users or SLPs yet.** Dwell defaults (1.2 s), scan speed (1.5 s) and the tile vocabulary follow published practice and everyday Korean, but real users should tune them; the app makes all three adjustable.
- **Speech synthesis availability varies by device** (some Android devices lack a Korean voice). The app shows a toast and keeps the text visible, but cannot speak for a device that has no voice.
- **Body regions are side-neutral** (one "팔" covers both arms) by design to avoid left/right confusion; laterality relies on "예/아니요로 물어봐 주세요".
- **Not a medical device / not legal or clinical advice**; the pain card supports communication with clinicians.
- **Scanning on the Settings screen** covers buttons and chips only (native sliders/selects still need touch or keyboard) — switch users can configure the essentials (input mode, scan speed) but not every slider.

## 6. Safety, privacy & autonomy

- No account, no analytics, no cookies, no third-party requests; the only storage is `localStorage` on this device, and the user can clear history or reset everything in one tap.
- Optional card details (name / contact / notes) are opt-in and never sent anywhere; the emergency card works without them.
- The app identifies itself as an AAC communication aid; it does not claim to diagnose or treat.
