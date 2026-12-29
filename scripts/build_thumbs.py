#!/usr/bin/env python3
"""Small pictures for the cards: media/uni/<id>.webp -> media/uni/s/<id>.webp (640 px wide, at most 75 KB).
Run after adding or replacing a photo:  python3 scripts/build_thumbs.py   (only new or changed photos are made again; --all makes every one)"""
import io
import sys
from pathlib import Path
from PIL import Image

SRC = Path(__file__).resolve().parent.parent / "media" / "uni"
OUT = SRC / "s"


def small(im):
    im = im.convert("RGB")
    if im.width > 640:
        im = im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS)
    for q in (68, 60, 52, 44, 36):
        b = io.BytesIO()
        im.save(b, "WEBP", quality=q, method=6)
        if b.tell() <= 75_000:
            break
    return b.getvalue()


OUT.mkdir(exist_ok=True)
n = 0
for f in sorted(SRC.glob("*.webp")):
    t = OUT / f.name
    if "--all" in sys.argv or not t.exists() or t.stat().st_mtime < f.stat().st_mtime:
        t.write_bytes(small(Image.open(f)))
        n += 1
for t in OUT.glob("*.webp"):
    if not (SRC / t.name).exists():
        t.unlink()
print(f"{n} ta kichik rasm yasaldi, jami {len(list(OUT.glob('*.webp')))} ta")
