"""Generate docs/architecture.svg and docs/architecture.png for Ium AAC."""
import os

os.environ.setdefault("LD_LIBRARY_PATH", "/workspace/.sysroot/usr/lib/x86_64-linux-gnu")
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1200, 800
SANS = "'Noto Sans CJK KR', sans-serif"
MONO = "'Noto Sans Mono CJK KR', monospace"

parts = []


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def box(x, y, w, h, fill="#fffdf7", stroke="#cfc7b4", rx=14, sw=1.6, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>')


def txt(x, y, s, size=13, fill="#17302f", weight=400, font=SANS, anchor="start", ls=0):
    parts.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" '
                 f'fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}">{esc(s)}</text>')


def arrow(x1, y1, x2, y2, color="#0e7c7b"):
    parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="2.2" marker-end="url(#ar)"/>')


def label(y, s, sub=""):
    txt(40, y, s, 13, "#0a5f5e", 800, SANS, "start", 0.12)
    if sub:
        txt(W - 40, y, sub, 12, "#6b7a80", 600, SANS, "end")


parts.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
parts.append('<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
             '<path d="M0 0 L10 5 L0 10 z" fill="#0e7c7b"/></marker></defs>')
parts.append(f'<rect width="{W}" height="{H}" fill="#f4f0e6"/>')

# header
txt(40, 50, "Ium AAC (이음말) — system architecture", 27, "#17302f", 900)
txt(40, 74, "One static page in one browser tab: no server, no account, no API key, no network request after load.", 13.5, "#5d6b70")
box(884, 26, 276, 38, "#17302f", "#17302f", 999)
txt(1022, 50, "● 100% on-device · 0 network calls", 12.5, "#9fe3de", 800, SANS, "middle")

# ── Row 1: input layers ─────────────────────────────────────────────────
label(118, "01  INPUT LAYERS — access.js", "every layer drives the same real <button> elements")
inputs = [
    ("Touch", "#0e7c7b", ["Tap / click any tile, chip or button", "All targets ≥ 44 px tall", "Multi-touch safe; tap-speaks the word"]),
    ("Dwell  머무름", "#1a4fd6", ["Pointer rests on [data-dwell] 0.4–3.0 s", "SVG ring fills around the tile edge", "Leaving early cancels the selection"]),
    ("Switch scan  스위치", "#6b4bb8", ["Auto: row → item (Space / Enter selects)", "Step manual: Space = next, Enter = select", "Includes the nav bar → every screen by switch"]),
    ("Keyboard  키보드", "#2f7a45", ["Arrow keys move through the tile grid", "Enter selects · Backspace deletes", "Ctrl+Enter speaks · Esc goes back"]),
]
x0, gap, bw, by, bh = 40, 16, 271, 132, 128
for i, (title, col, lines) in enumerate(inputs):
    x = x0 + i * (bw + gap)
    box(x, by, bw, bh, "#fffdf7", col, 14, 1.8)
    parts.append(f'<rect x="{x}" y="{by}" width="{bw}" height="6" rx="3" fill="{col}"/>')
    txt(x + 16, by + 32, title, 15.5, col, 900)
    for j, ln in enumerate(lines):
        txt(x + 16, by + 56 + j * 21, "· " + ln, 11.8, "#2c3e44", 500)

# arrows down to screens
for ax in (176, 446, 716, 986):
    arrow(ax, by + bh + 4, ax, by + bh + 26, "#9aa7ab")

# ── Row 2: screens ──────────────────────────────────────────────────────
label(300, "02  SCREENS — index.html + app.js + style.css", "one scrolling page per job, all bilingual 한국어 / English")
screens = [
    ("말하기 · Talk", "#0e7c7b", ["9 categories · 139 tiles", "Sentence bar chips + quick words", "Type-to-speak · speak overlay"]),
    ("아픔 표현 · Pain", "#c24a2b", ["Front + back body map, 15 regions", "Level 0–10 (number + word)", "Sensations + timing → Korean particles"]),
    ("응급 카드 · Help card", "#b3312c", ["KO + EN statement, always shown", "8 one-tap emergency phrases", "Optional name / contact / notes"]),
    ("최근 기록 · History", "#4a5568", ["Latest 50 spoken messages", "Replay any sentence", "Clear in one tap"]),
    ("설정 · Settings", "#6b4bb8", ["Input, tiles, theme, high contrast", "Colour-safe palette, spacing, motion", "Custom tiles · JSON backup · card"]),
]
sx0, sgap, sw_ = 40, 16, 211
sy, sh = 314, 154
for i, (title, col, lines) in enumerate(screens):
    x = sx0 + i * (sw_ + sgap)
    box(x, sy, sw_, sh, "#fffdf7", "#cfc7b4", 14, 1.6)
    parts.append(f'<rect x="{x}" y="{sy}" width="{sw_}" height="34" rx="14" fill="{col}" opacity=".12"/>')
    txt(x + 14, sy + 23, title, 14, col, 900)
    for j, ln in enumerate(lines):
        txt(x + 14, sy + 56 + j * 22, "· " + ln, 11.3, "#2c3e44", 500)
    txt(x + 14, sy + sh - 12, "renders from app.js state", 9.8, "#7b8a90", 600)

# arrows between screens and core
arrow(600, sy + sh + 4, 600, sy + sh + 24, "#9aa7ab")
arrow(590, sy + sh + 24, 590, sy + sh + 4, "#9aa7ab")

# ── Row 3: core modules ─────────────────────────────────────────────────
label(520, "03  CORE MODULES — vanilla JS, no framework, no bundler", "≈ 1,150 lines of app logic · 0 dependencies")
mods = [
    ("board.js", "#0e7c7b", ["139 tiles × 9 categories", "15 pain regions · 10 sensations", "6 timings · card phrases"]),
    ("icons.js", "#2b6cb0", ["138 pictogram keys", "(132 original SVG drawings)", "inherit text colour"]),
    ("i18n.js", "#b23a6b", ["Korean + English strings", "runtime language toggle", "html lang · TTS lang switch"]),
    ("speech.js", "#b86a08", ["SpeechSynthesis wrapper", "ko-KR / en-US · rate 0.5–1.6×", "graceful fallback + toast"]),
    ("storage.js", "#2f7a45", ["localStorage profile v1", "settings, tiles, card, history", "JSON export / import"]),
]
mx0, mgap, mw, my, mh = 40, 16, 211, 534, 112
for i, (title, col, lines) in enumerate(mods):
    x = mx0 + i * (mw + mgap)
    box(x, my, mw, mh, "#17302f", "#17302f", 14, 1.4)
    txt(x + 14, my + 26, title, 14.5, "#9fe3de", 800, MONO)
    for j, ln in enumerate(lines):
        txt(x + 14, my + 50 + j * 20, ln, 11.3, "#e8f1ef", 500)

# device APIs box on the right of row 3? (fits the 1120 width exactly) -> bottom strip
# ── Bottom strip: privacy + verification ────────────────────────────────
box(40, 672, 548, 100, "#e0f2f0", "#0e7c7b", 14, 1.6)
txt(58, 696, "PRIVACY BOUNDARY  —  everything stays inside this browser tab", 12.5, "#0a5f5e", 800)
txt(58, 718, "No account · no cookies · no analytics · no third-party requests. Inputs live in page memory;", 11.8, "#17302f", 500)
txt(58, 736, "the profile (settings, custom tiles, optional card text, history) is kept only in localStorage.", 11.8, "#17302f", 500)
txt(58, 756, "Export / import is a local Blob download and FileReader parse — nothing is uploaded.", 11.8, "#17302f", 500)

box(604, 672, 556, 100, "#fffdf7", "#cfc7b4", 14, 1.6)
txt(622, 696, "VERIFICATION  —  tools/check.py (Playwright, headless Chromium)", 12.5, "#0a5f5e", 800)
txt(622, 718, "106 assertions: touch · dwell timing & cancel · auto + manual switch scan · keyboard · pain", 11.8, "#17302f", 500)
txt(622, 736, "grammar · card · history · settings · custom tiles · backup · 390 px layout · ≥ 44 px targets ·", 11.8, "#17302f", 500)
txt(622, 756, "contrast ≥ 4.5:1 · zero external requests · zero console errors · no NaN / undefined text.", 11.8, "#17302f", 500)

parts.append("</svg>")
svg = "\n".join(parts)
svg_path = os.path.join(ROOT, "docs", "architecture.svg")
with open(svg_path, "w", encoding="utf-8") as f:
    f.write(svg)

with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    pg.goto("file://" + svg_path)
    pg.wait_for_timeout(400)
    png_path = os.path.join(ROOT, "docs", "architecture.png")
    pg.screenshot(path=png_path)
    b.close()
print("wrote", svg_path, "and", png_path)
