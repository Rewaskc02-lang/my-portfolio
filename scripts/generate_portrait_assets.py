from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ASCII_TEXT_TARGET = ROOT / "app" / "profileAscii.ts"
ASCII_IMAGE_TARGET = ROOT / "public" / "rewas-ascii-v2.png"
PROFILE_IMAGE_TARGET = ROOT / "public" / "rewas-real-profile.png"


def crop_face(image: Image.Image) -> Image.Image:
    """Crop the supplied portrait without generative edits or face changes."""
    width, height = image.size
    if (width, height) == (1166, 1234):
        return image.crop((175, 60, 1025, 910))
    if width == 720 and height == 1600:
        cropped = image.crop((30, 500, 630, 1100))
        mask = Image.new("L", cropped.size, 0)
        ImageDraw.Draw(mask).ellipse((18, 8, 582, 604), fill=255)
        base = Image.new("RGB", cropped.size, "#000000")
        base.paste(cropped, mask=mask)
        return base
    return ImageOps.fit(image, (800, 800), method=Image.Resampling.LANCZOS, centering=(0.45, 0.45))


def make_subject_mask(size: tuple[int, int], feather: int = 18) -> Image.Image:
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((width * .09, -height * .06, width * .91, height * .98), fill=255)
    return mask.filter(ImageFilter.GaussianBlur(feather))


def format_real_portrait(portrait: Image.Image) -> tuple[Image.Image, Image.Image]:
    """Create a professional crop while keeping every facial pixel unchanged."""
    portrait = ImageOps.fit(portrait, (1254, 1254), method=Image.Resampling.LANCZOS)
    background = portrait.filter(ImageFilter.GaussianBlur(34))
    background = ImageEnhance.Color(background).enhance(.38)
    background = ImageEnhance.Brightness(background).enhance(.54)
    mask = make_subject_mask(portrait.size, feather=26)
    formatted = Image.composite(portrait, background, mask)
    return formatted, mask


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


def render_ascii(
    portrait: Image.Image,
    subject_mask: Image.Image,
    target: Path,
    edge_aware: bool,
) -> list[str]:
    gray = ImageOps.equalize(
        ImageEnhance.Contrast(ImageOps.grayscale(portrait)).enhance(1.18)
    ).filter(ImageFilter.UnsharpMask(radius=1.4, percent=145, threshold=3))

    columns, rows = 80, 64
    sampled = gray.resize((columns, rows), Image.Resampling.LANCZOS)
    sampled_mask = subject_mask.resize((columns, rows), Image.Resampling.LANCZOS)
    chars = "@%#*+=-:."
    text_lines: list[str] = []

    for y in range(rows):
        line = ""
        for x in range(columns):
            if sampled_mask.getpixel((x, y)) < 42:
                line += " "
                continue

            value = sampled.getpixel((x, y))
            character = chars[value * (len(chars) - 1) // 255]

            if edge_aware and 0 < x < columns - 1 and 0 < y < rows - 1:
                gx = sampled.getpixel((x + 1, y)) - sampled.getpixel((x - 1, y))
                gy = sampled.getpixel((x, y + 1)) - sampled.getpixel((x, y - 1))
                if abs(gx) + abs(gy) > 116:
                    if abs(gx) > abs(gy) * 1.5:
                        character = "|"
                    elif abs(gy) > abs(gx) * 1.5:
                        character = "_"
                    else:
                        character = "/" if gx * gy > 0 else "\\"
            line += character
        text_lines.append(line.rstrip())

    canvas = Image.new("RGB", (1024, 1024), "#111827")
    draw = ImageDraw.Draw(canvas)
    mono = load_font(16)
    cell_width, cell_height = 1024 / columns, 1024 / rows

    for y, line in enumerate(text_lines):
        for x, character in enumerate(line):
            if character == " ":
                continue
            value = sampled.getpixel((x, y))
            mix = value / 255
            low = (58, 91, 177)
            high = (245, 248, 255)
            color = tuple(round(low[i] + (high[i] - low[i]) * mix) for i in range(3))
            if character in "|_/\\":
                color = high
            char_width = draw.textlength(character, font=mono)
            draw.text(
                (x * cell_width + (cell_width - char_width) / 2, y * cell_height - 1),
                character,
                font=mono,
                fill=color,
            )

    canvas.save(target, optimize=True)
    return text_lines


def render_braille_variant(
    portrait: Image.Image,
    subject_mask: Image.Image,
    target: Path,
) -> None:
    columns, rows = 80, 64
    gray = ImageOps.equalize(ImageOps.grayscale(portrait)).resize(
        (columns * 2, rows * 4), Image.Resampling.LANCZOS
    )
    mask = subject_mask.resize((columns * 2, rows * 4), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (1024, 1024), "#111827")
    draw = ImageDraw.Draw(canvas)
    mono = load_font(16)
    cell_width, cell_height = 1024 / columns, 1024 / rows
    dot_values = ((0, 0, 1), (0, 1, 2), (0, 2, 4), (1, 0, 8), (1, 1, 16), (1, 2, 32), (0, 3, 64), (1, 3, 128))

    for row in range(rows):
        for column in range(columns):
            bits = 0
            values: list[int] = []
            for dx, dy, bit in dot_values:
                px, py = column * 2 + dx, row * 4 + dy
                value = gray.getpixel((px, py))
                values.append(value)
                if mask.getpixel((px, py)) > 42 and value < 164:
                    bits |= bit
            if bits == 0:
                continue
            character = chr(0x2800 + bits)
            mix = sum(values) / len(values) / 255
            low, high = (58, 91, 177), (245, 248, 255)
            color = tuple(round(low[i] + (high[i] - low[i]) * mix) for i in range(3))
            char_width = draw.textlength(character, font=mono)
            draw.text(
                (column * cell_width + (cell_width - char_width) / 2, row * cell_height - 1),
                character,
                font=mono,
                fill=color,
            )
    canvas.save(target, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path, help="Path to the user supplied portrait")
    parser.add_argument("--variants-dir", type=Path)
    args = parser.parse_args()

    cropped = crop_face(Image.open(args.source).convert("RGB"))
    portrait, subject_mask = format_real_portrait(cropped)
    portrait.save(PROFILE_IMAGE_TARGET, optimize=True)
    text_lines = render_ascii(portrait, subject_mask, ASCII_IMAGE_TARGET, edge_aware=False)

    ascii_portrait = "\n".join(text_lines)
    ASCII_TEXT_TARGET.write_text(
        "export const profileAscii = " + repr(ascii_portrait) + ";\n",
        encoding="utf-8",
    )

    if args.variants_dir:
        args.variants_dir.mkdir(parents=True, exist_ok=True)
        render_ascii(portrait, subject_mask, args.variants_dir / "classic-density.png", edge_aware=False)
        render_braille_variant(portrait, subject_mask, args.variants_dir / "braille-dither.png")
        render_ascii(portrait, subject_mask, args.variants_dir / "edge-aware.png", edge_aware=True)

    print(f"Wrote {PROFILE_IMAGE_TARGET.relative_to(ROOT)}")
    print(f"Wrote {ASCII_IMAGE_TARGET.relative_to(ROOT)}")
    print(f"Wrote {ASCII_TEXT_TARGET.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
