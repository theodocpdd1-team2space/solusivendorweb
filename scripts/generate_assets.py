from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"

NAVY = (7, 17, 31)
INK = (13, 23, 38)
BLUE = (31, 122, 224)
YELLOW = (255, 212, 71)
GREEN = (22, 163, 74)
WHITE = (255, 255, 255)
SKY = (223, 241, 255)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Helvetica.ttf",
        "/Library/Fonts/Arial Bold.ttf" if bold else "/Library/Fonts/Arial.ttf",
    ]
    for candidate in candidates:
      try:
          return ImageFont.truetype(candidate, size)
      except OSError:
          continue
    return ImageFont.load_default()


def text(draw: ImageDraw.ImageDraw, xy: tuple[int, int], value: str, size: int, fill=WHITE, bold=False):
    draw.text(xy, value, font=font(size, bold), fill=fill)


def rounded(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], radius: int, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def save_logo():
    img = Image.new("RGB", (512, 512), NAVY)
    draw = ImageDraw.Draw(img)
    rounded(draw, (48, 48, 464, 464), 52, INK, (52, 77, 112), 4)
    draw.polygon([(120, 310), (256, 96), (392, 310)], fill=BLUE)
    draw.polygon([(150, 330), (256, 168), (362, 330)], fill=YELLOW)
    rounded(draw, (116, 340, 396, 392), 18, WHITE)
    text(draw, (165, 348), "SV", 46, NAVY, True)
    text(draw, (116, 412), "SolusiVendor", 27, WHITE, True)
    img.save(PUBLIC / "solusivendor.png")


def draw_spotlights(draw: ImageDraw.ImageDraw, base_y: int):
    for x, color in [(1220, BLUE), (1370, YELLOW), (1500, GREEN)]:
        draw.polygon([(x, 120), (x - 180, base_y), (x + 60, base_y)], fill=tuple(int(c * 0.35) for c in color))
        rounded(draw, (x - 28, 105, x + 28, 142), 12, color)


def draw_stage(draw: ImageDraw.ImageDraw):
    rounded(draw, (950, 470, 1500, 690), 24, (18, 34, 56), (75, 105, 145), 3)
    rounded(draw, (995, 505, 1455, 645), 12, (30, 50, 78))
    for x in range(1020, 1430, 70):
        draw.line((x, 508, x, 642), fill=(48, 87, 130), width=2)
    for y in range(530, 640, 36):
        draw.line((1000, y, 1452, y), fill=(48, 87, 130), width=2)
    rounded(draw, (875, 580, 945, 715), 12, (12, 20, 32))
    rounded(draw, (1505, 580, 1575, 715), 12, (12, 20, 32))
    for cx in [910, 1540]:
        draw.ellipse((cx - 20, 610, cx + 20, 650), fill=(35, 45, 60))
        draw.ellipse((cx - 12, 667, cx + 12, 691), fill=(35, 45, 60))


def banner(filename: str, eyebrow: str, title: str, subtitle: str, accent, variant: int):
    img = Image.new("RGB", (1600, 900), NAVY)
    draw = ImageDraw.Draw(img)

    for y in range(900):
        blend = y / 900
        color = tuple(int(NAVY[i] * (1 - blend) + INK[i] * blend) for i in range(3))
        draw.line((0, y, 1600, y), fill=color)

    rounded(draw, (86, 86, 1514, 814), 34, (10, 25, 45), (54, 78, 116), 3)
    draw_spotlights(draw, 760)
    draw_stage(draw)

    if variant == 2:
        rounded(draw, (970, 455, 1470, 680), 24, (16, 45, 72), (255, 212, 71), 3)
        for x in range(1000, 1440, 60):
            draw.line((x, 480, x, 655), fill=(54, 104, 154), width=2)
    elif variant == 3:
        for x in [1060, 1180, 1300, 1420]:
            rounded(draw, (x, 500, x + 68, 700), 18, (23, 40, 66), accent)
            draw.ellipse((x + 16, 535, x + 52, 571), fill=accent)
    elif variant == 4:
        rounded(draw, (1040, 430, 1460, 710), 22, WHITE)
        text(draw, (1080, 470), "Invoice", 42, NAVY, True)
        for y in [545, 595, 645]:
            rounded(draw, (1080, y, 1420, y + 18), 9, (225, 232, 240))
        rounded(draw, (1285, 665, 1420, 700), 10, YELLOW)

    rounded(draw, (140, 155, 510, 208), 18, accent)
    text(draw, (166, 166), eyebrow, 26, NAVY, True)
    text(draw, (140, 250), title, 74, WHITE, True)
    text(draw, (142, 515), subtitle, 35, (216, 230, 245), False)
    rounded(draw, (140, 672, 500, 728), 16, WHITE)
    text(draw, (166, 686), "SolusiVendor.com", 30, NAVY, True)
    rounded(draw, (528, 672, 810, 728), 16, YELLOW)
    text(draw, (554, 686), "by VJMRTIM", 30, NAVY, True)

    img.save(PUBLIC / filename)


def main():
    PUBLIC.mkdir(parents=True, exist_ok=True)
    save_logo()
    banner(
        "banner1.png",
        "WEBSITE VENDOR",
        "Website murah\nkhusus vendor event",
        "Portfolio rapi, WhatsApp cepat, biaya tahunan ringan.",
        YELLOW,
        1,
    )
    banner(
        "banner2.png",
        "SESAMA VENDOR",
        "Kami paham\nkebutuhan lapangan",
        "Dari portfolio, pricelist, client trust, sampai maintenance.",
        BLUE,
        2,
    )
    banner(
        "banner3.png",
        "PRICELIST PLUS",
        "Pricelist online\nbukan cuma PDF",
        "Paket lebih mudah discan dan langsung tanya via WhatsApp.",
        GREEN,
        3,
    )
    banner(
        "banner4.png",
        "FUTURE TOOLS",
        "Billing, status,\ndan invoice maker",
        "Tools pendukung untuk vendor yang ingin lebih rapi.",
        YELLOW,
        4,
    )


if __name__ == "__main__":
    main()
