"""Headless verification + screenshot capture for Ium AAC (이음말).

Drives the real page in headless Chromium with a fake SpeechSynthesis spy,
walks every screen and every input mode (touch, dwell, switch-scan, keyboard),
asserts on the messages produced, and fails on console errors, external
requests, horizontal overflow, tiny targets, low contrast, or NaN/undefined text.

    python3 tools/check.py            # tests only
    python3 tools/check.py --stills   # tests + docs/*.png screenshots
"""
import json
import os
import subprocess
import sys
import tempfile
import time

os.environ.setdefault("LD_LIBRARY_PATH", "/workspace/.sysroot/usr/lib/x86_64-linux-gnu")
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8769
BASE = f"http://127.0.0.1:{PORT}/"
STILLS = "--stills" in sys.argv
DOCS = os.path.join(ROOT, "docs")
FAILS = []
PASSES = 0

FAKE_SPEECH = r"""
window.__spoken = [];
class FakeUtterance {
  constructor(text) { this.text = text; this.lang = ''; this.rate = 1; this.voice = null; }
}
Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: FakeUtterance, configurable: true, writable: true });
const fakeSynth = {
  speak(u) {
    window.__spoken.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice ? u.voice.name : null });
    setTimeout(() => { if (typeof u.onstart === 'function') u.onstart();
      setTimeout(() => { if (typeof u.onend === 'function') u.onend(); }, 450); }, 5);
  },
  cancel() {},
  getVoices() {
    return [
      { name: 'Test Korean', lang: 'ko-KR', voiceURI: 'test-ko', localService: true },
      { name: 'Test English', lang: 'en-US', voiceURI: 'test-en', localService: true },
      { name: 'Online Korean', lang: 'ko-KR', voiceURI: 'test-ko-online', localService: false }
    ];
  },
  addEventListener() {}, removeEventListener() {}
};
Object.defineProperty(window, 'speechSynthesis', { value: fakeSynth, configurable: true, writable: true });
"""


def check(cond, msg):
    global PASSES
    if cond:
        PASSES += 1
        print("  ok   -", msg)
    else:
        FAILS.append(msg)
        print("  FAIL -", msg)


def serve():
    p = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    return p


def shot(pg, name, full=False, clip=None):
    if not STILLS:
        return
    pg.evaluate("() => { const t = document.getElementById('toast'); if (t) t.hidden = true; }")
    pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(DOCS, name), full_page=full, clip=clip)


def spoken(pg):
    return pg.evaluate("window.__spoken")


def clear_spoken(pg):
    pg.evaluate("window.__spoken.length = 0")


def escape(pg):
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(60)


def set_range(pg, sel, value):
    pg.eval_on_selector(sel, """(el, v) => {
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }""", str(value))


def select_mode(pg, mode):
    pg.click(f'.opt-card:has(input[name="inputMode"][value="{mode}"])')
    pg.wait_for_timeout(120)


def goto_screen(pg, name):
    pg.click(f'.nav-btn[data-screen="{name}"]')
    pg.wait_for_timeout(160)


def tile_labels(pg):
    return pg.eval_on_selector_all("#tile-grid .tile .tile-word", "els => els.map(e => e.textContent)")


def sentence_chips(pg):
    return pg.eval_on_selector_all("#sentence .sentence-chip", "els => els.map(e => e.textContent.replace('×','').trim())")


def fill_typed(pg, text):
    pg.fill("#type-input", text)


def add_tile_click(pg, tile_id):
    pg.click(f'#tile-grid [data-tile-id="{tile_id}"]')


def main():
    srv = serve()
    errors, pageerrors, reqs = [], [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1280, "height": 900})
        ctx.add_init_script(FAKE_SPEECH)
        pg = ctx.new_page()
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: pageerrors.append(str(e)))
        pg.on("request", lambda r: reqs.append(r.url))
        pg.goto(BASE)
        pg.wait_for_timeout(500)

        # ── A. Welcome & onboarding ──────────────────────────────────────
        print("\n[A] Welcome / onboarding")
        check(pg.is_visible("#welcome"), "welcome dialog shows on first visit")
        check(pg.eval_on_selector_all(".welcome-opt", "els => els.length") == 4, "four input-method options in welcome")
        check("is-selected" in pg.get_attribute(".welcome-opt[data-mode='touch']", "class"), "touch preselected by default")
        shot(pg, "01-welcome.png")
        pg.click(".welcome-opt[data-mode='dwell']")
        pg.click("#welcome-start")
        pg.wait_for_timeout(200)
        check(pg.eval_on_selector("#welcome", "e => e.hidden"), "welcome closes after start")
        check("머무름" in pg.inner_text("#mode-chip"), "mode chip shows 머무름 after choosing dwell")
        check("1.2초" in pg.inner_text("#status-hint"), "dwell hint shows 1.2초")
        prof = pg.evaluate("IUM_APP.profile()")
        check(prof["settings"]["inputMode"] == "dwell" and prof["onboarded"] is True, "dwell + onboarded persisted in profile")

        # ── B. Dwell selection ───────────────────────────────────────────
        print("\n[B] Dwell selection")
        goto_screen(pg, "settings")
        set_range(pg, "#set-dwell", 500)
        check("0.5초" in pg.inner_text("#set-dwell-val"), "dwell slider output updates to 0.5초")
        goto_screen(pg, "talk")
        box = pg.locator("#tile-grid .tile").first.bounding_box()
        cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
        pg.mouse.move(cx, cy)
        pg.wait_for_timeout(220)
        check(pg.eval_on_selector_all(".tile.dwelling .dwell-ring", "els => els.length") == 1, "dwell ring appears while resting on a tile")
        if STILLS:
            # capture the ring mid-progress with a longer dwell
            goto_screen(pg, "settings"); set_range(pg, "#set-dwell", 2600); goto_screen(pg, "talk")
            pg.mouse.move(cx, cy)
            pg.wait_for_timeout(1300)
            clip = {"x": max(0, box["x"] - 20), "y": max(0, box["y"] - 20), "width": 620, "height": 420}
            shot(pg, "04-dwell.png", clip=clip)
            pg.mouse.move(5, 5)
            goto_screen(pg, "settings"); set_range(pg, "#set-dwell", 500); goto_screen(pg, "talk")
            pg.mouse.move(cx, cy)
        pg.wait_for_timeout(560)
        check(sentence_chips(pg) == ["나"], "holding for 0.5 s selects the 나 tile")
        check(spoken(pg)[-1]["text"] == "나", "tile tap-speak fired through speech spy")
        pg.click("#btn-clear")
        # cancel by leaving early
        box2 = pg.locator("#tile-grid .tile").nth(1).bounding_box()
        pg.mouse.move(box2["x"] + 30, box2["y"] + 30)
        pg.wait_for_timeout(200)
        pg.mouse.move(4, 4)
        pg.wait_for_timeout(600)
        check(sentence_chips(pg) == [], "moving away before the dwell time cancels the selection")

        # ── C. Touch mode, sentence, speech, keyboard ────────────────────
        print("\n[C] Touch / sentence / speech / keyboard")
        goto_screen(pg, "settings")
        select_mode(pg, "touch")
        goto_screen(pg, "talk")
        check("누르기" in pg.inner_text("#mode-chip"), "mode switched back to 누르기")
        add_tile_click(pg, "me")
        pg.click('#cat-tabs [data-cat="places"]')
        pg.wait_for_timeout(120)
        add_tile_click(pg, "toilet")
        check(sentence_chips(pg) == ["나", "화장실"], "tiles stack into the sentence bar (나 화장실)")
        shot(pg, "02-talk.png")
        clear_spoken(pg)
        pg.click("#btn-speak")
        pg.wait_for_timeout(80)
        sp = spoken(pg)
        check(len(sp) == 1 and sp[0]["text"] == "나 화장실", "Speak sends the joined sentence to speech synthesis")
        check(sp[0]["lang"] == "ko-KR" and abs(sp[0]["rate"] - 1.0) < 1e-6, "Korean utterance with rate 1.0×")
        check(pg.is_visible("#speak-overlay") and pg.inner_text("#speak-overlay-text") == "나 화장실", "big speaking overlay shows the sentence")
        escape(pg)
        check(pg.eval_on_selector("#speak-overlay", "e => e.hidden"), "Escape closes the overlay")
        pg.click("#btn-back")
        check(sentence_chips(pg) == ["나"], "Backspace button removes the last chip")
        pg.click("#btn-clear")
        check(sentence_chips(pg) == [] and pg.is_visible("#sentence-empty"), "Clear empties the sentence and shows the hint")
        clear_spoken(pg)
        pg.click("#btn-speak")
        check(len(spoken(pg)) == 0, "Speak with an empty sentence does nothing")

        pg.click('#cat-tabs [data-cat="core"]')
        pg.wait_for_timeout(100)
        pg.click("#quick .quick-btn >> nth=0")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "예", "quick word speaks immediately (예)")
        escape(pg)
        clear_spoken(pg)
        fill_typed(pg, "물 좀 주세요")
        pg.press("#type-input", "Enter")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "물 좀 주세요" and pg.input_value("#type-input") == "", "type-to-speak speaks typed text and clears the field")
        escape(pg)

        pg.eval_on_selector("#tile-grid .tile", "el => el.focus()")
        pg.keyboard.press("ArrowRight")
        check(pg.evaluate("document.activeElement.dataset.tileId") == "you", "arrow key moves focus across the tile grid")
        pg.keyboard.press("Enter")
        check(sentence_chips(pg) == ["너"], "Enter activates the focused tile")
        clear_spoken(pg)
        pg.keyboard.press("Control+Enter")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "너", "Ctrl+Enter speaks the sentence")
        escape(pg)
        pg.click("#btn-clear")

        # English
        pg.click("#lang-toggle")
        pg.wait_for_timeout(150)
        check(pg.evaluate("document.documentElement.lang") == "en", "language toggle sets <html lang=en>")
        check(pg.inner_text("#btn-speak").strip() == "Speak", "UI strings switch to English")
        check("Core" in pg.inner_text('#cat-tabs [data-cat="core"]'), "category tabs switch to English")
        check(pg.get_attribute('#tile-grid [data-tile-id="me"]', "aria-label") == "I", "tile labels switch to English (I)")
        shot(pg, "03-talk-english.png")
        add_tile_click(pg, "you")
        clear_spoken(pg)
        pg.click("#btn-speak")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "you" and spoken(pg)[-1]["lang"] == "en-US", "English sentence is spoken with en-US")
        escape(pg)
        pg.click("#btn-clear")
        pg.click("#lang-toggle")
        pg.wait_for_timeout(150)
        check(pg.evaluate("document.documentElement.lang") == "ko", "language toggles back to Korean")

        # ── D. Pain communicator ─────────────────────────────────────────
        print("\n[D] Pain communicator")
        goto_screen(pg, "pain")
        check(pg.eval_on_selector_all(".region", "els => els.length") == 22, "body maps expose 22 region nodes (12 front + 10 back = 15 unique regions)")
        check(pg.eval_on_selector_all(".pain-svg svg", "els => els.length") == 2, "front and back body figures render")
        pg.click('[data-region="waist"] >> nth=0')
        pg.click('[data-region="knee"] circle >> nth=0')
        pg.wait_for_timeout(120)
        check(pg.eval_on_selector_all("#pain-region-chips .chip", "els => els.length") == 2, "two regions can be selected together")
        check("sel" in pg.get_attribute('[data-region="waist"]', "class"), "selected region is marked on the figure")
        set_range(pg, "#pain-level", 7)
        check(pg.inner_text("#pain-level-num") == "7" and pg.inner_text("#pain-level-word") == "많이 아파요", "pain level 7 shows number + word (not colour alone)")
        pg.click("#pain-sensations .chip >> nth=0")
        pg.click("#pain-timing .chip >> nth=1")
        pg.wait_for_timeout(120)
        sent = pg.inner_text("#pain-sentence")
        check(sent == "허리와 무릎이 7만큼 아파요. 욱신거려요. 아까부터 아파요.", "pain sentence is grammatical: " + sent)
        shot(pg, "05-pain.png", full=True)
        clear_spoken(pg)
        pg.click("#pain-say")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == sent, "Say it speaks the pain sentence")
        escape(pg)
        pg.click("#pain-show-card")
        pg.wait_for_timeout(120)
        check(pg.is_visible("#pain-card-modal") and pg.inner_text("#pain-card-text") == sent, "hospital big card shows the sentence")
        shot(pg, "06-pain-card.png")
        escape(pg)
        check(pg.eval_on_selector("#pain-card-modal", "e => e.hidden"), "Escape closes the hospital card")
        pg.click("#pain-clear")
        pg.wait_for_timeout(100)
        check(pg.inner_text("#pain-sentence") == "아픈 곳을 골라 주세요. 고르면 여기에 문장이 만들어져요." and pg.is_disabled("#pain-say"), "Clear resets the pain message and disables Say")
        # keyboard on regions
        pg.eval_on_selector('[data-region="head"]', "el => el.focus()")
        pg.keyboard.press("Enter")
        pg.wait_for_timeout(80)
        check(pg.eval_on_selector_all("#pain-region-chips .chip", "els => els.length") == 1, "body regions are operable from the keyboard")
        pg.click("#pain-clear")

        # ── E. Emergency / partner card ──────────────────────────────────
        print("\n[E] Emergency / conversation card")
        goto_screen(pg, "settings")
        pg.fill("#card-name", "원준")
        pg.fill("#card-contact", "010-0000-0000")
        pg.fill("#card-note", "페니실린 알레르기")
        pg.click("#card-save")
        pg.wait_for_timeout(100)
        check("저장" in pg.inner_text("#toast"), "card details save shows toast")
        goto_screen(pg, "card")
        check("말로 의사표현이 어렵습니다" in pg.inner_text("#card-statement-ko"), "card shows the Korean statement")
        check("I find it hard to speak" in pg.inner_text("#card-statement-en"), "card shows the English statement")
        check(pg.eval_on_selector_all("#card-details .card-detail", "els => els.length") == 3, "optional name/contact/notes appear on the card")
        shot(pg, "07-card.png")
        clear_spoken(pg)
        pg.click("#card-buttons .btn >> nth=0")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "도와주세요", "card quick button speaks 도와주세요")
        escape(pg)
        pg.click("#card-say")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == pg.inner_text("#card-statement-ko").strip(), "Speak this sentence speaks the statement")
        escape(pg)

        # ── F. History ───────────────────────────────────────────────────
        print("\n[F] History")
        goto_screen(pg, "history")
        n = pg.eval_on_selector_all("#history-list .history-item", "els => els.length")
        check(n >= 5, f"history recorded spoken messages ({n} items)")
        shot(pg, "12-history.png")
        first_text = pg.inner_text("#history-list .history-item >> nth=0 >> .h-text")
        clear_spoken(pg)
        pg.click("#history-list .history-item >> nth=0 >> button")
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == first_text, "replay button speaks the recorded sentence")
        escape(pg)
        pg.click("#history-clear")
        pg.wait_for_timeout(100)
        check(pg.eval_on_selector_all("#history-list .history-item", "els => els.length") == 0 and pg.is_visible("#history-empty"), "Clear history empties the list")

        # ── G. Display settings ──────────────────────────────────────────
        print("\n[G] Display settings")
        goto_screen(pg, "settings")
        pg.click('.seg label:has(input[name="tileSize"][value="xl"])')
        check(pg.evaluate("document.documentElement.dataset.tile") == "xl", "tile size xl applied to <html data-tile>")
        pg.click('.seg label:has(input[name="contrast"][value="high"])')
        check(pg.evaluate("document.documentElement.dataset.contrast") == "high", "high contrast applied")
        goto_screen(pg, "talk")
        bg = pg.eval_on_selector("body", "el => getComputedStyle(el).backgroundColor")
        tb = pg.eval_on_selector("#tile-grid .tile", "el => { const s = getComputedStyle(el); return [s.backgroundColor, s.color]; }")
        check(bg == "rgb(0, 0, 0)" and tb[0] == "rgb(0, 0, 0)" and tb[1] == "rgb(255, 255, 255)", f"high contrast = black bg / white text on tiles ({tb})")
        check(pg.eval_on_selector_all("#tile-grid .tile", "els => Math.round(els[0].getBoundingClientRect().height)") >= 150, "xl tiles are visibly larger")
        shot(pg, "13-high-contrast.png")
        goto_screen(pg, "settings")
        pg.click('.seg label:has(input[name="contrast"][value="normal"])')
        pg.click('.seg label:has(input[name="tileSize"][value="md"])')
        pg.check("#set-colorsafe")
        check(pg.evaluate("document.documentElement.dataset.colorsafe") == "true", "colour-blind friendly palette toggles on")
        pg.check("#set-spacing")
        check(pg.evaluate("document.documentElement.dataset.spacing") == "wide", "wide letter spacing toggles on")
        ls = pg.eval_on_selector("body", "el => getComputedStyle(el).letterSpacing")
        check(ls not in ("normal", "0px"), f"wide spacing changes computed letter-spacing ({ls})")
        pg.click('.seg label:has(input[name="symbols"][value="text"])')
        check(pg.evaluate("document.documentElement.dataset.symbols") == "text", "word-only tile mode applied")
        goto_screen(pg, "talk")
        check(pg.eval_on_selector("#tile-grid .tile .tile-icon", "el => getComputedStyle(el).display") == "none", "pictograms hidden in word-only mode")
        goto_screen(pg, "settings")
        pg.click('.seg label:has(input[name="symbols"][value="both"])')
        pg.click('.seg label:has(input[name="theme"][value="dark"])')
        check(pg.evaluate("document.documentElement.dataset.theme") == "dark", "dark theme applied")
        dbg = pg.eval_on_selector("body", "el => getComputedStyle(el).backgroundColor")
        check(dbg != "rgb(246, 243, 236)" and dbg != "rgb(255, 255, 255)", f"dark theme changes background ({dbg})")
        pg.click('.seg label:has(input[name="theme"][value="light"])')
        pg.uncheck("#set-colorsafe"); pg.uncheck("#set-spacing")

        # ── H. My tiles ──────────────────────────────────────────────────
        print("\n[H] My tiles")
        pg.fill("#new-tile-ko", "간식")
        pg.fill("#new-tile-en", "snack time")
        pg.select_option("#new-tile-icon", "snack")
        pg.select_option("#new-tile-cat", "food")
        pg.click("#new-tile-add")
        pg.wait_for_timeout(120)
        check("간식" in pg.inner_text("#custom-tile-list"), "custom tile appears in 내가 추가한 타일")
        goto_screen(pg, "talk")
        pg.click('#cat-tabs [data-cat="food"]')
        pg.wait_for_timeout(120)
        check("간식" in tile_labels(pg), "custom tile appears in the Food category")
        clear_spoken(pg)
        pg.click('#tile-grid .tile:has-text("간식")')
        pg.wait_for_timeout(80)
        check(spoken(pg)[-1]["text"] == "간식", "custom tile speaks its label")
        pg.click("#btn-clear")
        goto_screen(pg, "settings")
        pg.click("#tile-hide-list .tile-chip >> nth=0")  # hide 나
        pg.wait_for_timeout(120)
        check(pg.eval_on_selector_all("#tile-hidden-list .tile-chip", "els => els.length") == 1, "hidden tile moves to 숨긴 타일")
        goto_screen(pg, "talk")
        pg.click('#cat-tabs [data-cat="core"]')
        pg.wait_for_timeout(120)
        check("나" not in tile_labels(pg), "hidden tile disappears from the board")
        goto_screen(pg, "settings")
        pg.click("#tile-hidden-list .tile-chip >> nth=0")
        pg.wait_for_timeout(100)
        goto_screen(pg, "talk")
        pg.click('#cat-tabs [data-cat="core"]')
        pg.wait_for_timeout(100)
        check("나" in tile_labels(pg), "restored tile comes back")
        goto_screen(pg, "settings")
        pg.click("#btn-reset-tiles")
        pg.wait_for_timeout(100)
        check(pg.eval_on_selector_all("#custom-tile-list .chip", "els => els.length") == 0, "reset tiles removes custom tiles")
        goto_screen(pg, "talk")
        pg.click('#cat-tabs [data-cat="food"]')
        pg.wait_for_timeout(100)
        check("간식" not in tile_labels(pg), "custom tile gone after reset")

        # ── I. Backup export / import ────────────────────────────────────
        print("\n[I] Backup export / import")
        goto_screen(pg, "settings")
        with pg.expect_download() as dl_info:
            pg.click("#btn-export")
        dl = dl_info.value
        tmp = os.path.join(tempfile.gettempdir(), "ium-aac-profile-test.json")
        dl.save_as(tmp)
        exported = json.load(open(tmp, encoding="utf-8"))
        check(exported.get("version") == 1 and "settings" in exported and "history" in exported, "export writes a valid profile JSON")
        check(pg.inner_text("#toast").strip() == "프로필 파일을 내보냈어요.", "export toast shown")
        # add a tile, then restore from the exported JSON via paste
        pg.fill("#new-tile-ko", "테스트"); pg.fill("#new-tile-en", "test")
        pg.click("#new-tile-add"); pg.wait_for_timeout(100)
        pg.fill("#import-paste", json.dumps(exported, ensure_ascii=False))
        pg.click("#btn-import-paste")
        pg.wait_for_timeout(150)
        check(pg.inner_text("#toast").strip() == "프로필을 불러왔어요.", "import toast shown")
        check(pg.eval_on_selector_all("#custom-tile-list .chip", "els => els.length") == 0, "import restores the exported state")
        pg.fill("#import-paste", "not json")
        pg.click("#btn-import-paste")
        pg.wait_for_timeout(100)
        check("프로필을 읽지 못했어요" in pg.inner_text("#toast"), "invalid JSON import shows an error toast")
        check(pg.evaluate("IUM_APP.profile().settings.inputMode") == "touch", "invalid import leaves the profile untouched")

        # ── J. Switch scanning ───────────────────────────────────────────
        print("\n[J] Switch scanning")
        goto_screen(pg, "settings")
        select_mode(pg, "scan")
        check("스위치 스캔" in pg.inner_text("#mode-chip"), "scan mode chip shown")
        set_range(pg, "#set-scan-speed", 600)
        goto_screen(pg, "talk")
        pg.wait_for_timeout(250)
        check(pg.eval_on_selector_all(".scan-row", "els => els.length") > 0, "auto scan highlights the first row")
        # one switch: Space selects group → item; keep pressing until a tile lands in the sentence
        got = False
        for i in range(40):
            pg.keyboard.press("Space")
            pg.wait_for_timeout(90)
            if pg.is_visible("#speak-overlay"):
                pg.keyboard.press("Escape"); pg.wait_for_timeout(40)
            if sentence_chips(pg):
                got = True
                break
        check(got and sentence_chips(pg) == ["나"], f"one-switch Space selects a tile through row→item scan ({sentence_chips(pg)})")
        if STILLS:
            # capture a scan highlight: slow the scan down, then walk to an item highlight
            goto_screen(pg, "settings"); set_range(pg, "#set-scan-speed", 4000); goto_screen(pg, "talk")
            pg.wait_for_timeout(150)
            for _ in range(40):
                if pg.eval_on_selector_all(".tile.scan-on, .cat-tab.scan-on, .quick-btn.scan-on, .btn.scan-on", "els => els.length") > 0:
                    break
                pg.keyboard.press("Space"); pg.wait_for_timeout(100)
                if pg.is_visible("#speak-overlay"):
                    pg.keyboard.press("Escape"); pg.wait_for_timeout(40)
            shot(pg, "08-scan.png")
        pg.click("#btn-clear")
        # manual two-switch step scanning: Space = next, Enter = select
        goto_screen(pg, "settings")
        pg.select_option("#set-scan-mode", "manual")
        goto_screen(pg, "talk")
        pg.wait_for_timeout(150)
        check(pg.eval_on_selector_all(".scan-on", "els => els.length") == 1, "manual scan highlights one control at a time")
        # nav(5) + actions(3) + quick(6) + tabs(9) = 23 steps before the first tile
        for _ in range(23):
            pg.keyboard.press("Space")
            pg.wait_for_timeout(35)
        pg.wait_for_timeout(100)
        check(pg.evaluate("document.activeElement && document.querySelector('.scan-on') && document.querySelector('.scan-on').dataset.tileId") == "me", "manual scan: 23 steps reach the first tile (me)")
        pg.keyboard.press("Enter")
        pg.wait_for_timeout(120)
        check(sentence_chips(pg) == ["나"], "manual scan: Enter activates the highlighted tile")
        pg.click("#btn-clear")
        goto_screen(pg, "settings")
        pg.select_option("#set-scan-mode", "auto")
        select_mode(pg, "touch")
        goto_screen(pg, "talk")

        # ── K. Mobile + accessibility audits ─────────────────────────────
        print("\n[K] Mobile layout & accessibility")
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        mctx.add_init_script(FAKE_SPEECH)
        mp = mctx.new_page()
        mp.on("pageerror", lambda e: pageerrors.append("mobile: " + str(e)))
        mp.goto(BASE)
        mp.wait_for_timeout(400)
        if mp.is_visible("#welcome"):
            mp.click("#welcome-skip")
            mp.wait_for_timeout(150)
        check(mp.eval_on_selector("#welcome", "e => e.hidden"), "mobile context starts on the board after dismissing welcome")
        for scr in ["talk", "pain", "card", "history", "settings"]:
            mp.click(f'.nav-btn[data-screen="{scr}"]')
            mp.wait_for_timeout(200)
            over = mp.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            check(over <= 1, f"390px viewport: no horizontal overflow on {scr} (excess {over}px)")
        mp.click('.nav-btn[data-screen="talk"]')
        mp.click('#cat-tabs [data-cat="core"]')
        mp.wait_for_timeout(120)
        mp.click('#tile-grid [data-tile-id="me"]')
        mp.click('#cat-tabs [data-cat="body"]')
        mp.wait_for_timeout(100)
        mp.click('#tile-grid [data-tile-id="head"]')
        mp.click('#tile-grid [data-tile-id="pain"]')
        mp.wait_for_timeout(120)
        mp.set_viewport_size({"width": 390, "height": 1240})
        mp.evaluate("window.scrollTo(0, 0)")
        mp.wait_for_timeout(200)
        shot(mp, "10-mobile-talk.png")
        mp.set_viewport_size({"width": 390, "height": 844})
        mp.click('.nav-btn[data-screen="pain"]')
        mp.click('[data-region="waist"] >> nth=0')
        set_range(mp, "#pain-level", 5)
        mp.wait_for_timeout(150)
        shot(mp, "11-mobile-pain.png")
        check(mp.eval_on_selector_all("#sentence .sentence-chip", "els => els.length") == 3, "mobile: sentence built from three tiles")
        mctx.close()

        # target size + contrast on desktop talk screen
        goto_screen(pg, "talk")
        pg.wait_for_timeout(150)
        small = pg.evaluate("""() => {
            const sels = '.btn, .tile, .quick-btn, .cat-tab, .nav-btn, .pill-btn, .sentence-chip, .chip';
            const out = [];
            document.querySelectorAll(sels).forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) return;
                if (r.height < 44) out.push(el.className + ':' + Math.round(r.height));
            });
            return out.slice(0, 8);
        }""")
        check(len(small) == 0, f"interactive targets are at least 44px tall ({small})")
        add_tile_click(pg, "me")
        pg.wait_for_timeout(80)
        contrast = pg.evaluate("""() => {
            function parse(c) { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return [0,0,0,1]; const p = m[1].split(',').map(Number); return [p[0],p[1],p[2],p.length>3?p[3]:1]; }
            function lum(c) { const f = v => { v/=255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); }; return 0.2126*f(c[0]) + 0.7152*f(c[1]) + 0.0722*f(c[2]); }
            function bgOf(el) { let e = el; while (e) { const c = parse(getComputedStyle(e).backgroundColor); if (c[3] > 0.5) return c; e = e.parentElement; } return [255,255,255,1]; }
            function ratio(el) { const fg = parse(getComputedStyle(el).color); const bg = bgOf(el); const l1 = lum(fg), l2 = lum(bg); return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05); }
            const probes = ['.tile .tile-word', '.tile .tile-icon', '.nav-btn.is-active', '.btn-primary', '.mode-chip', '.quick-btn', '.sentence-chip', '.status-hint'];
            const out = {};
            probes.forEach(sel => { const el = document.querySelector(sel); if (el) out[sel] = Math.round(ratio(el)*100)/100; });
            return out;
        }""")
        low = {k: v for k, v in contrast.items() if v < 4.5}
        check(not low and len(contrast) >= 8, f"text contrast ≥ 4.5:1 on probe elements (values {contrast})")
        pg.click("#btn-clear")
        aria = pg.evaluate("""() => {
            const tiles = [...document.querySelectorAll('#tile-grid .tile')];
            const missing = tiles.filter(t => !t.getAttribute('aria-label')).length;
            const iconsHidden = [...document.querySelectorAll('#tile-grid .tile svg')].filter(s => s.getAttribute('aria-hidden') !== 'true').length;
            const tabs = [...document.querySelectorAll('#cat-tabs .cat-tab')];
            const tabBad = tabs.filter(t => t.getAttribute('role') !== 'tab' || !t.hasAttribute('aria-selected')).length;
            const activeNav = document.querySelector('.nav-btn.is-active');
            return { missing, iconsHidden, tabBad, navCurrent: activeNav ? activeNav.getAttribute('aria-current') : null };
        }""")
        check(aria["missing"] == 0 and aria["iconsHidden"] == 0, "tiles have accessible names and pictograms are aria-hidden")
        check(aria["tabBad"] == 0, "category tabs use role=tab + aria-selected")
        check(aria["navCurrent"] == "page", "active nav item has aria-current=page")

        for scr in ["talk", "pain", "card", "history", "settings"]:
            goto_screen(pg, scr)
            body_text = pg.inner_text("body")
            check("undefined" not in body_text and "NaN" not in body_text, f"no undefined/NaN text on {scr}")
        goto_screen(pg, "settings")
        set_range(pg, "#set-dwell", 1200)
        set_range(pg, "#set-scan-speed", 1500)
        pg.wait_for_timeout(120)
        shot(pg, "09-settings.png")
        pg.evaluate("document.getElementById('sec-tiles-h').scrollIntoView({block:'start'})")
        pg.evaluate("window.scrollBy(0, -150)")
        pg.wait_for_timeout(200)
        shot(pg, "09b-settings-tiles.png")

        # ── L. Reset everything & persistence ────────────────────────────
        print("\n[L] Reset & persistence")
        pg.click("#btn-reset-all")
        pg.wait_for_timeout(150)
        prof = pg.evaluate("IUM_APP.profile()")
        check(prof["settings"]["inputMode"] == "touch" and prof["history"] == [] and prof["customTiles"] == [], "reset everything restores defaults")
        goto_screen(pg, "talk")
        pg.reload()
        pg.wait_for_timeout(400)
        check(pg.eval_on_selector("#welcome", "e => e.hidden"), "reload keeps onboarding complete (localStorage)")
        check("누르기" in pg.inner_text("#mode-chip"), "defaults persist across reload")

        # ── M. Network / errors ──────────────────────────────────────────
        print("\n[M] Network & console")
        ext = [u for u in reqs if not (u.startswith(BASE) or u.startswith("data:") or u.startswith("blob:"))]
        check(len(ext) == 0, f"zero external requests after load ({ext[:3]})")
        check(len(pageerrors) == 0, f"no page errors ({pageerrors[:2]})")
        check(len(errors) == 0, f"no console errors ({errors[:2]})")

        browser.close()
    srv.terminate()

    print(f"\n{PASSES} checks passed, {len(FAILS)} failed")
    if FAILS:
        print("FAILURES:")
        for f in FAILS:
            print("  -", f)
        sys.exit(1)


if __name__ == "__main__":
    main()
