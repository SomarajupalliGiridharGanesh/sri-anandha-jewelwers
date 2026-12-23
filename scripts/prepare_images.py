"""Create responsive WebP derivatives from the original studio images (Pillow)."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / "src" / "assets" / "images"
output = root / "optimized"
output.mkdir(exist_ok=True)
for source in root.glob("*.jpg"):
    with Image.open(source) as image:
        for width in (480, 960, 1600):
            if width > image.width and width != 1600:
                continue
            target_width = min(width, image.width)
            height = round(image.height * target_width / image.width)
            resized = image.convert("RGB").resize((target_width, height), Image.Resampling.LANCZOS)
            resized.save(output / f"{source.stem}-{width}.webp", "WEBP", quality=83, method=6)
