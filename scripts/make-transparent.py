from collections import deque
from pathlib import Path
from statistics import median

from PIL import Image

SRC = Path(
    r"C:\Users\isaia\.cursor\projects\c-Users-isaia-Desktop-Web-Development-Projects-Projects\assets"
)
OUT = Path(
    r"c:\Users\isaia\Desktop\Web Development Projects\Projects\multivendor_ecommerce\tmp-transparent"
)
PREVIEW = OUT / "preview"
OUT.mkdir(exist_ok=True)
PREVIEW.mkdir(exist_ok=True)

FILES = [
    "womens-wool-coat.jpg",
    "womens-wool-coat-side.jpg",
    "mens-leather-sneakers.jpg",
    "mens-leather-sneakers-angle.jpg",
    "mens-navy-suit.jpg",
    "mens-navy-suit-detail.jpg",
    "makeup-palette.jpg",
    "makeup-palette-closed.jpg",
    "smart-watch.jpg",
    "smart-watch-back.jpg",
    "computer-monitor.jpg",
    "computer-monitor-angle.jpg",
    "fitness-kit.jpg",
    "fitness-kit-bands.jpg",
    "northline-logo.jpg",
]


def estimate_period(gray, w, h):
    distances = []
    for y in (4, 8, 12, h - 5, h - 9):
        last = None
        for x in range(1, min(w, 180)):
            if abs(gray[y][x] - gray[y][x - 1]) >= 14:
                if last is not None:
                    dist = x - last
                    if 6 <= dist <= 40:
                        distances.append(dist)
                last = x
    if not distances:
        return 16
    return max(8, int(round(median(distances))))


def is_periodic_checker(gray, colored, x, y, w, h, period):
    if colored[y][x]:
        return False
    half = max(4, period // 2)
    votes = 0
    checks = 0
    for dx, dy in ((period, 0), (0, period), (-period, 0), (0, -period)):
        nx, ny = x + dx, y + dy
        hx, hy = x + (dx // 2 if dx else 0), y + (dy // 2 if dy else 0)
        if not (0 <= nx < w and 0 <= ny < h and 0 <= hx < w and 0 <= hy < h):
            continue
        checks += 1
        same = abs(gray[y][x] - gray[ny][nx]) <= 22
        different = abs(gray[y][x] - gray[hy][hx]) >= 14
        if same and different:
            votes += 1
    return checks >= 2 and votes >= 2


def convert(path: Path):
    image = Image.open(path).convert("RGBA")
    w, h = image.size
    rgb = image.convert("RGB")
    rgb_px = rgb.load()
    pixels = image.load()

    gray = [[0] * w for _ in range(h)]
    colored = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            r, g, b = rgb_px[x, y]
            gray[y][x] = (r + g + b) // 3
            colored[y][x] = (max(r, g, b) - min(r, g, b)) > 28

    period = estimate_period(gray, w, h)
    checker = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if gray[y][x] >= 150 and is_periodic_checker(
                gray, colored, x, y, w, h, period
            ):
                checker[y][x] = True

    # Square edges are less periodic; grow the mask by one pixel into light neutrals.
    grown = [row[:] for row in checker]
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if checker[y][x] or colored[y][x] or gray[y][x] < 150:
                continue
            if (
                checker[y][x + 1]
                or checker[y][x - 1]
                or checker[y + 1][x]
                or checker[y - 1][x]
            ):
                grown[y][x] = True
    checker = grown

    background = [[False] * w for _ in range(h)]
    queue = deque()

    def try_enqueue(x, y):
        if x < 0 or y < 0 or x >= w or y >= h or background[y][x]:
            return
        if checker[y][x]:
            background[y][x] = True
            queue.append((x, y))

    for x in range(w):
        try_enqueue(x, 0)
        try_enqueue(x, h - 1)
    for y in range(h):
        try_enqueue(0, y)
        try_enqueue(w - 1, y)
    while queue:
        x, y = queue.popleft()
        try_enqueue(x + 1, y)
        try_enqueue(x - 1, y)
        try_enqueue(x, y + 1)
        try_enqueue(x, y - 1)

    for y in range(h):
        for x in range(w):
            if checker[y][x]:
                background[y][x] = True

    # Drop leftover checker-colored fringe without eating product interiors.
    for _ in range(2):
        fringe = []
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                if background[y][x] or colored[y][x] or gray[y][x] < 150:
                    continue
                if not (
                    background[y][x + 1]
                    or background[y][x - 1]
                    or background[y + 1][x]
                    or background[y - 1][x]
                ):
                    continue
                if is_periodic_checker(gray, colored, x, y, w, h, period):
                    fringe.append((x, y))
        for x, y in fringe:
            background[y][x] = True

    opaque = [[not background[y][x] for x in range(w)] for y in range(h)]
    visited = [[False] * w for _ in range(h)]
    components = []
    for y in range(h):
        for x in range(w):
            if not opaque[y][x] or visited[y][x]:
                continue
            component = []
            q = deque([(x, y)])
            visited[y][x] = True
            while q:
                cx, cy = q.popleft()
                component.append((cx, cy))
                for nx, ny in (
                    (cx + 1, cy),
                    (cx - 1, cy),
                    (cx, cy + 1),
                    (cx, cy - 1),
                ):
                    if (
                        0 <= nx < w
                        and 0 <= ny < h
                        and opaque[ny][nx]
                        and not visited[ny][nx]
                    ):
                        visited[ny][nx] = True
                        q.append((nx, ny))
            components.append(component)

    components.sort(key=len, reverse=True)
    keep = set()
    if components:
        min_keep = max(400, int(len(components[0]) * 0.02))
        for component in components:
            if len(component) >= min_keep:
                keep.update(component)

    for y in range(h):
        for x in range(w):
            if (x, y) not in keep:
                pixels[x, y] = (0, 0, 0, 0)

    out_path = OUT / (path.stem + ".png")
    image.save(out_path)
    preview = Image.new("RGBA", (w, h), (255, 0, 255, 255))
    preview.alpha_composite(image)
    preview.convert("RGB").save(PREVIEW / (path.stem + ".jpg"), quality=90)
    print(f"{path.stem}: period={period}")
    return out_path


if __name__ == "__main__":
    for name in FILES:
        convert(SRC / name)
