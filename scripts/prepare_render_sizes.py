"""Make responsive 480px derivatives of original 720px product renders.

Requires Pillow. Run after scripts/render-assets.mjs.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "jewellery"
count = 0
for source in ROOT.rglob("*.webp"):
    if source.stem.endswith(("-angle", "-480")):
        continue
    with Image.open(source) as image:
        image.resize((480, 480), Image.Resampling.LANCZOS).save(
            source.with_name(source.stem + "-480.webp"), "WEBP", quality=85, method=6
        )
    count += 1
print(f"Prepared {count} responsive product images.")
