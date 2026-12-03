from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ASCII_TEXT_TARGET = ROOT / "app" / "profileAscii.ts"
ASCII_IMAGE_TARGET = ROOT / "public" / "rewas-ascii.png"


def crop_face(image: Image.Image) -> Image.Image:
    """Crop the supplied portrait without generative edits or face changes."""
    width, height = image.size
    if width == 720 and height == 1600:
        cropped = image.crop((30, 500, 630, 1100))
        mask = Image.new("L", cropped.size, 0)
        ImageDraw.Draw(mask).ellipse((18, 8, 582, 604), fill=255)
        base = Image.new("RGB", cropped.size, "#000000")
        base.paste(cropped, mask=mask)
        return base
    return ImageOps.fit(image, (800, 800), method=Image.Resampling.LANCZOS, centering=(0.45, 0.45))


def load_font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Menlo.ttc",
        "/System/Library/Fonts/Monaco.ttf",
        "/Library/Fonts/Courier New.ttf",
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size=size)
    return ImageFont.load_default(size=size)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path, help="Path to the user supplied portrait")
    args = parser.parse_args()

    portrait = crop_face(Image.open(args.source).convert("RGB"))
    gray = ImageEnhance.Contrast(ImageOps.grayscale(portrait)).enhance(1.22)

    columns, rows = 68, 42
    sampled = gray.resize((columns, rows), Image.Resampling.LANCZOS)
    chars = " .,:;irsXA253hMHGS#9B&@"
    text_lines: list[str] = []
    for y in range(rows):
        line = ""
        for x in range(columns):
            value = sampled.getpixel((x, y))
            line += chars[value * (len(chars) - 1) // 255]
        text_lines.append(line.rstrip())

    ascii_portrait = "\n".join(text_lines)
    ASCII_TEXT_TARGET.write_text(
        "export const profileAscii = " + repr(ascii_portrait) + ";\n",
        encoding="utf-8",
    )

    canvas = Image.new("RGB", (1024, 1024), "#f6f7fb")
    draw = ImageDraw.Draw(canvas)
    mono = load_font(14)
    cell_width, cell_height = 14, 22
    origin_x = (1024 - columns * cell_width) // 2
    origin_y = (1024 - rows * cell_height) // 2

    for y, line in enumerate(text_lines):
        for x, character in enumerate(line):
            if character == " ":
                continue
            value = sampled.getpixel((x, y))
            mix = value / 255
            low = (179, 188, 212)
            high = (34, 72, 214)
            color = tuple(round(low[i] + (high[i] - low[i]) * mix) for i in range(3))
            draw.text((origin_x + x * cell_width, origin_y + y * cell_height), character, font=mono, fill=color)

    canvas.save(ASCII_IMAGE_TARGET, optimize=True)
    print(f"Wrote {ASCII_IMAGE_TARGET.relative_to(ROOT)}")
    print(f"Wrote {ASCII_TEXT_TARGET.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
