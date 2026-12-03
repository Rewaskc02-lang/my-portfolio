from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "rewas-studio.png"
ASCII_TARGET = ROOT / "app" / "profileAscii.ts"
PIXEL_TARGET = ROOT / "public" / "rewas-pixel.png"
AVATAR_TARGET = ROOT / "public" / "rewas-avatar.png"

image = Image.open(SOURCE).convert("RGB")

# A restrained 64-pixel portrait with a small curated palette.
pixel = ImageOps.fit(image, (64, 64), method=Image.Resampling.LANCZOS)
pixel = ImageEnhance.Contrast(pixel).enhance(1.16)
pixel = pixel.quantize(colors=18, method=Image.Quantize.MEDIANCUT).convert("RGB")
pixel = pixel.resize((768, 768), Image.Resampling.NEAREST)
pixel.save(PIXEL_TARGET, optimize=True)

# Small crisp avatar crop used as a recurring visual signature in the page.
avatar = ImageOps.fit(image, (512, 512), method=Image.Resampling.LANCZOS, centering=(0.5, 0.34))
avatar = ImageEnhance.Contrast(avatar).enhance(1.04)
avatar.save(AVATAR_TARGET, optimize=True)

# Character cells are about twice as tall as they are wide, so compress height.
width = 68
height = 38
gray = ImageOps.grayscale(ImageOps.fit(image, (width, height), method=Image.Resampling.LANCZOS))
gray = ImageEnhance.Contrast(gray).enhance(1.32).filter(ImageFilter.SHARPEN)
chars = " .,:;irsXA253hMHGS#9B&@"
pixels = list(gray.getdata())
lines = []
for y in range(height):
    line = ""
    for x in range(width):
        value = pixels[y * width + x]
        line += chars[value * (len(chars) - 1) // 255]
    lines.append(line.rstrip())

ascii_portrait = "\n".join(lines)
ASCII_TARGET.write_text(
    "export const profileAscii = " + repr(ascii_portrait) + ";\n",
    encoding="utf-8",
)

print(f"Wrote {PIXEL_TARGET.relative_to(ROOT)}")
print(f"Wrote {AVATAR_TARGET.relative_to(ROOT)}")
print(f"Wrote {ASCII_TARGET.relative_to(ROOT)}")
