# /// script
# requires-python = ">=3.11"
# dependencies = ["reportlab>=4.0"]
# ///
"""Build public/printables/emoji-puzzles-with-answers.pdf (v1.E).

A free classroom printable: emoji word puzzles + emoji math puzzles on the
question pages, answer key on the last page. Exists to unlock teacher-resource
backlinks (teachingideas.co.uk, TES — see docs/backlinks.md).

Emoji are drawn as Twemoji PNGs (CC-BY 4.0, credited in the footer) because
PDF fonts can't render colour emoji. Images are cached in .cache/twemoji/.

Run:  uv run scripts/build_printable.py
"""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "printables" / "emoji-puzzles-with-answers.pdf"
CACHE = ROOT / ".cache" / "twemoji"
TWEMOJI = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72/{}.png"

# Word puzzles: (emoji, answer). Kept in sync by hand with the site's
# /emoji-puzzles and /emoji-puzzles-for-kids pages.
WORDS: list[tuple[str, str]] = [
    ("🌞🌻", "Sunflower"), ("⭐🐟", "Starfish"), ("🌧️🏹", "Rainbow"),
    ("🧈🪰", "Butterfly"), ("🍳🎂", "Pancake"), ("🐎👞", "Horseshoe"),
    ("❄️👨", "Snowman"), ("🦶⚽", "Football"), ("🦷🖌️", "Toothbrush"),
    ("🐶🏠", "Doghouse"), ("🍪🫙", "Cookie jar"), ("🐠🥣", "Fishbowl"),
    ("🏖️🏰", "Sandcastle"), ("☀️🕶️", "Sunglasses"), ("🌧️🧥", "Raincoat"),
    ("❄️⚽", "Snowball"), ("🐉🪰", "Dragonfly"), ("🧺⚽", "Basketball"),
    ("🧀🍔", "Cheeseburger"), ("🦷🧚", "Tooth fairy"),
]

# Math puzzles: (list of equation strings, question, answer, working).
# Same six as /blog/emoji-puzzles-with-answers.
MATH: list[tuple[list[str], str, str, str]] = [
    (["🍕 + 🍕 = 8"], "🍕 = ?", "🍕 = 4", "8 ÷ 2 = 4"),
    (["🐱 + 🐱 + 🐱 = 9"], "🐱 = ?", "🐱 = 3", "9 ÷ 3 = 3"),
    (["🥝 + 🥕 = 5", "🥕 - 🥝 = 1"], "🥝 = ?  🥕 = ?", "🥝 = 2, 🥕 = 3", "add the lines: 2 × 🥕 = 6"),
    (["🌍 + 🌙 = 7", "🌍 - 🌙 = 3"], "🌍 = ?  🌙 = ?", "🌍 = 5, 🌙 = 2", "add the lines: 2 × 🌍 = 10"),
    (["🎸 + 🥁 = 6", "🎸 - 🥁 = 2"], "🎸 = ?  🥁 = ?", "🎸 = 4, 🥁 = 2", "add the lines: 2 × 🎸 = 8"),
    (["🐶 + 🐶 = 10", "🐶 + 🍔 = 11"], "🍔 = ?", "🍔 = 6", "🐶 = 5, so 5 + 🍔 = 11"),
]

FOOTER = "kwizicle.com — free emoji puzzles, plus a new emoji math puzzle every day"
CREDIT = "Emoji graphics: Twemoji by Twitter, Inc. and contributors, CC-BY 4.0"


def is_emoji_start(ch: str) -> bool:
    cp = ord(ch)
    return cp >= 0x1F000 or 0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF


def split_runs(text: str) -> list[tuple[str, str]]:
    """Split text into ('text', s) and ('emoji', sequence) runs."""
    runs: list[tuple[str, str]] = []
    i = 0
    while i < len(text):
        ch = text[i]
        if is_emoji_start(ch):
            seq = ch
            i += 1
            while i < len(text) and (
                text[i] in ("️", "‍")
                or (seq.endswith("‍") and is_emoji_start(text[i]))
                or 0x1F3FB <= ord(text[i]) <= 0x1F3FF
            ):
                seq += text[i]
                i += 1
            runs.append(("emoji", seq))
        else:
            j = i
            while j < len(text) and not is_emoji_start(text[j]):
                j += 1
            runs.append(("text", text[i:j]))
            i = j
    return runs


def twemoji_name(seq: str) -> str:
    cps = [f"{ord(c):x}" for c in seq]
    if "200d" not in cps:  # Twemoji drops FE0F except in ZWJ sequences
        cps = [c for c in cps if c != "fe0f"]
    return "-".join(cps)


def emoji_png(seq: str) -> Path:
    name = twemoji_name(seq)
    path = CACHE / f"{name}.png"
    if not path.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        url = TWEMOJI.format(name)
        try:
            with urllib.request.urlopen(url, timeout=20) as r:
                path.write_bytes(r.read())
        except Exception as e:  # noqa: BLE001
            sys.exit(f"✗ couldn't fetch Twemoji {seq!r} ({url}): {e}")
        print(f"  ✓ fetched {name}.png", flush=True)
    return path


def draw_mixed(c: canvas.Canvas, x: float, y: float, text: str, size: float, font: str = "Helvetica") -> float:
    """Draw text with inline emoji images; returns the x after the last run."""
    for kind, s in split_runs(text):
        if kind == "text":
            c.setFont(font, size)
            c.drawString(x, y, s)
            x += c.stringWidth(s, font, size)
        else:
            img = size * 1.25
            c.drawImage(str(emoji_png(s)), x, y - size * 0.22, img, img, mask="auto")
            x += img + size * 0.15
    return x


def footer(c: canvas.Canvas, page: int, total: int) -> None:
    w, _ = A4
    c.setFont("Helvetica", 8)
    c.setFillGray(0.35)
    c.drawString(18 * mm, 12 * mm, FOOTER)
    c.drawRightString(w - 18 * mm, 12 * mm, f"{page} / {total}")
    c.drawString(18 * mm, 8 * mm, CREDIT)
    c.setFillGray(0)


def build() -> None:
    w, h = A4
    left = 18 * mm
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle("Emoji Puzzles With Answers — printable")
    c.setAuthor("Kwizicle (kwizicle.com)")
    c.setSubject("Emoji word puzzles and emoji math puzzles with an answer key")
    total = 3

    # Page 1 — word puzzles
    c.setFont("Helvetica-Bold", 20)
    c.drawString(left, h - 22 * mm, "Emoji Puzzles")
    c.setFont("Helvetica", 10.5)
    c.drawString(left, h - 29 * mm, "Each pair of emoji makes one word. Say both pictures out loud and join them.")
    c.drawString(left, h - 34 * mm, "Example:  cheese + burger = cheeseburger.  Answers are on page 3.")
    col_w = (w - 2 * left) / 2
    top = h - 48 * mm
    row_h = 21 * mm
    for i, (emoji, _) in enumerate(WORDS):
        col, row = divmod(i, 10)
        x = left + col * col_w
        y = top - row * row_h
        c.setFont("Helvetica-Bold", 11)
        c.drawString(x, y, f"{i + 1}.")
        draw_mixed(c, x + 9 * mm, y - 1.5 * mm, emoji, 18)
        c.setStrokeGray(0.6)
        c.line(x + 36 * mm, y - 2 * mm, x + col_w - 6 * mm, y - 2 * mm)
    footer(c, 1, total)
    c.showPage()

    # Page 2 — math puzzles
    c.setFont("Helvetica-Bold", 20)
    c.drawString(left, h - 22 * mm, "Emoji Math Puzzles")
    c.setFont("Helvetica", 10.5)
    c.drawString(left, h - 29 * mm, "Each emoji stands for a hidden number. Use the equations to work out its value.")
    c.drawString(left, h - 34 * mm, "The same emoji always has the same value in a puzzle.")
    y = h - 50 * mm
    for i, (eqs, q, _, _) in enumerate(MATH):
        c.setFont("Helvetica-Bold", 11)
        c.drawString(left, y, f"{i + 1}.")
        ey = y
        for eq in eqs:
            draw_mixed(c, left + 9 * mm, ey - 1.5 * mm, eq, 16)
            ey -= 10 * mm
        draw_mixed(c, left + 105 * mm, y - 1.5 * mm, q, 16)
        y = ey - 9 * mm
    footer(c, 2, total)
    c.showPage()

    # Page 3 — answer key
    c.setFont("Helvetica-Bold", 20)
    c.drawString(left, h - 22 * mm, "Answer Key")
    c.setFont("Helvetica-Bold", 12)
    c.drawString(left, h - 34 * mm, "Emoji puzzles")
    y0 = h - 42 * mm
    for i, (_, answer) in enumerate(WORDS):
        col, row = divmod(i, 10)
        c.setFont("Helvetica", 10.5)
        c.drawString(left + col * col_w, y0 - row * 6.5 * mm, f"{i + 1}. {answer}")
    y = y0 - 10 * 6.5 * mm - 8 * mm
    c.setFont("Helvetica-Bold", 12)
    c.drawString(left, y, "Emoji math puzzles")
    y -= 9 * mm
    for i, (_, _, answer, how) in enumerate(MATH):
        x = draw_mixed(c, left, y, f"{i + 1}. {answer}", 11)
        draw_mixed(c, max(x + 4 * mm, left + 55 * mm), y, f"({how})", 10)
        y -= 9 * mm
    c.setFont("Helvetica", 10.5)
    c.drawString(left, y - 6 * mm, "More puzzles with answers: kwizicle.com/emoji-puzzles  ·  Daily puzzle: kwizicle.com")
    footer(c, 3, total)
    c.save()


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    print("✓ building printable", flush=True)
    build()
    print(f"✓ wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)", flush=True)
