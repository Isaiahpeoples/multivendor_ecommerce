from math import sqrt
from pathlib import Path

from PIL import Image, ImageFilter

SRC = Path(
    r"C:\Users\isaia\.cursor\projects\c-Users-isaia-Desktop-Web-Development-Projects-Projects\assets"
)
OUT = Path(
    r"c:\Users\isaia\Desktop\Web Development Projects\Projects\multivendor_ecommerce\tmp-transparent"
)
PREVIEW = OUT / "preview"

FILES = {
    "womens-wool-coat.png": "womens-wool-coat-green.jpg",
    "womens-wool-coat-side.png": "womens-wool-coat-side-green.jpg",
    "mens-leather-sneakers.png": "mens-leather-sneakers-green.jpg",
    "mens-leather-sneakers-angle.png": "mens-leather-sneakers-angle-green.jpg",
    "mens-navy-suit.png": "mens-navy-suit-green.jpg",
    "mens-navy-suit-detail.png": "mens-navy-suit-detail-green.jpg",
    "makeup-palette.png": "makeup-palette-green.jpg",
    "makeup-palette-closed.png": "makeup-palette-closed-green.jpg",
    "smart-watch.png": "smart-watch-magenta.jpg",
    "smart-watch-back.png": "smart-watch-back-magenta.jpg",
    "computer-monitor.png": "computer-monitor-green.jpg",
    "computer-monitor-angle.png": "computer-monitor-angle-green.jpg",
    "fitness-kit.png": "fitness-kit-green.jpg",
    "fitness-kit-bands.png": "fitness-kit-bands-magenta.jpg",
    "northline-logo.png": "northline-logo-magenta.jpg",
}


def dist(a, b):
    return sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2)


def patch_stats(im: Image.Image, x0: int, y0: int, size: int = 18):
    px = im.load()
    colors = [px[x0 + x, y0 + y] for y in range(size) for x in range(size)]
    avg = tuple(sum(c[i] for c in colors) / len(colors) for i in range(3))
    variance = sum(dist(c, avg) ** 2 for c in colors) / len(colors)
    return avg, variance


def looks_like_key(avg):
    r, g, b = avg
    is_green = g > r + 40 and g > b + 40
    is_magenta = r > g + 40 and b > g + 20 and r > 140
    return is_green or is_magenta


def sample_key(im: Image.Image):
    w, h = im.size
    patches = [
        patch_stats(im, 0, 0),
        patch_stats(im, w - 18, 0),
        patch_stats(im, 0, h - 18),
        patch_stats(im, w - 18, h - 18),
    ]
    background = [
        avg for avg, variance in patches if variance < 220 and looks_like_key(avg)
    ]
    if not background:
        background = [avg for avg, _ in patches if looks_like_key(avg)]
    if not background:
        background = [min(patches, key=lambda item: item[1])[0]]
    key = tuple(int(round(sum(p[i] for p in background) / len(background))) for i in range(3))
    kind = "green" if key[1] > key[0] and key[1] > key[2] else "magenta"
    return kind, key


def alpha_for(distance: float) -> int:
    if distance <= 38:
        return 0
    if distance >= 78:
        return 255
    return int(round(255 * (distance - 38) / 40.0))


def despill(kind, key, r, g, b, alpha):
    if alpha >= 250:
        return r, g, b
    if kind == "green" and g > max(r, b):
        g = max(r, b)
    if kind == "magenta":
        # Pull leftover key tint toward the product color.
        mix = 1.0 - (alpha / 255.0)
        r = int(round(r * (1 - mix) + max(r - 20, 0) * mix))
        b = int(round(b * (1 - mix) + max(min(b, r), 0) * mix))
    return r, g, b


def convert(src_name: str, dest_name: str):
    im = Image.open(SRC / src_name).convert("RGB")
    kind, key = sample_key(im)
    w, h = im.size
    src = im.load()
    out = Image.new("RGBA", (w, h))
    dest = out.load()
    keyed = 0
    for y in range(h):
        for x in range(w):
            r, g, b = src[x, y]
            alpha = alpha_for(dist((r, g, b), key))
            if alpha < 255:
                keyed += 1
            r, g, b = despill(kind, key, r, g, b, alpha)
            dest[x, y] = (r, g, b, alpha)

    alpha = out.getchannel("A").filter(ImageFilter.GaussianBlur(radius=0.55))
    out.putalpha(alpha)

    OUT.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)
    out.save(OUT / dest_name)

    preview_bg = (255, 0, 255, 255) if kind == "green" else (0, 255, 80, 255)
    preview = Image.new("RGBA", (w, h), preview_bg)
    preview.alpha_composite(out)
    preview.convert("RGB").save(PREVIEW / dest_name.replace(".png", ".jpg"), quality=90)
    print(f"{dest_name}: key={kind}{key} keyed_px={keyed} size={w}x{h}")


def main():
    for dest_name, src_name in FILES.items():
        convert(src_name, dest_name)


if __name__ == "__main__":
    main()
