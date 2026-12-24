"""Draw the road from TARC to Camp Mati-Ta and save it as TypeScript.

The website shows one landscape in two lights: morning on the public pages and
dawn on the pages behind the sign-in. This script works out the shapes once and
writes them to src/components/landscape/geometry.ts. Colours are chosen in
Landscape.tsx, so change them there. Run this only when the shapes change:

    pip install numpy scipy contourpy
    python tools/landscape/generate.py
"""

from pathlib import Path

import numpy as np
from contourpy import contour_generator
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter

WIDTH, HEIGHT, SKY = 1440, 470, 330
OUT = Path(__file__).resolve().parents[2] / "src/components/landscape/geometry.ts"

# The five places on the Bronze road: TARC, campus, leader review, camp, summit.
STATIONS = [(64, 388), (352, 388), (640, 376), (928, 264), (1216, 172)]

TRAIL = [
    (-12, 394), (64, 388), (200, 397), (352, 388), (480, 397), (560, 392), (640, 376),
    (722, 368), (796, 340), (752, 318), (818, 296), (870, 280), (928, 264), (1010, 268),
    (1092, 262), (1166, 246), (1118, 222), (1180, 200), (1216, 172),
]

xs = np.arange(0, WIDTH + 1, 8)


def noise(x, seed, waves):
    """Add a few gentle waves so that no ridge looks ruled."""
    rng = np.random.default_rng(seed)
    y = np.zeros_like(x, dtype=float)
    for length, height in waves:
        y += height * np.sin(2 * np.pi * x / length + rng.uniform(0, 2 * np.pi))
    return y


ridge = PchipInterpolator(
    [0, 150, 300, 450, 560, 650, 720, 790, 850, 900, 960, 1020, 1080, 1130, 1180, 1216, 1260, 1310, 1370, 1440],
    [332, 329, 333, 328, 330, 322, 304, 272, 243, 228, 223, 223, 208, 182, 152, 138, 151, 178, 205, 222],
)
near_y = ridge(xs) + noise(xs, 3, ((61, 0.8), (33, 0.5)))
mid_y = PchipInterpolator(
    [0, 300, 600, 800, 960, 1100, 1250, 1360, 1440], [318, 320, 312, 276, 262, 246, 232, 240, 236]
)(xs) + noise(xs, 23, ((210, 6), (88, 4), (39, 1.6)))
far_y = PchipInterpolator(
    [0, 300, 620, 860, 1010, 1180, 1330, 1440], [300, 303, 292, 244, 232, 206, 214, 196]
)(xs) + noise(xs, 11, ((260, 7), (120, 5), (53, 2)))


def hill(ys):
    """Close a ridge line down to the bottom of the picture."""
    line = " ".join(f"L{x:.0f},{y:.1f}" for x, y in zip(xs, ys))
    return f"M0,{HEIGHT} {line} L{WIDTH},{HEIGHT} Z"


def bezier(p0, p1, p2, p3):
    """Control points of a Catmull-Rom segment from p1 to p2."""
    return p1 + (p2 - p0) / 6, p2 - (p3 - p1) / 6


def segments(points):
    p = [np.array(q, float) for q in [points[0], *points, points[-1]]]
    return [(p[i], p[i + 1], *bezier(p[i - 1], p[i], p[i + 1], p[i + 2])) for i in range(1, len(p) - 2)]


def smooth_path(points):
    d = f"M{points[0][0]:.1f},{points[0][1]:.1f}"
    for _, end, c1, c2 in segments(points):
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {end[0]:.1f},{end[1]:.1f}"
    return d


def trail_samples(points, count=241):
    """Points at equal steps along the trail, so that code can place people on it."""
    curve = []
    for start, end, c1, c2 in segments(points):
        for t in np.linspace(0, 1, 60, endpoint=False):
            curve.append((1 - t) ** 3 * start + 3 * (1 - t) ** 2 * t * c1 + 3 * (1 - t) * t * t * c2 + t**3 * end)
    curve = np.array([*curve, points[-1]], float)
    along = np.r_[0, np.cumsum(np.hypot(*np.diff(curve, axis=0).T))]
    even = np.linspace(0, along[-1], count)
    return np.c_[np.interp(even, along, curve[:, 0]), np.interp(even, along, curve[:, 1])]


def contour_lines():
    """Map-style height lines that follow the near hill and fade towards the bottom."""
    gx, gy = np.arange(-20, WIDTH + 21, 5.0), np.arange(120, HEIGHT + 40, 4.0)
    x, y = np.meshgrid(gx, gy)
    depth = y - np.interp(np.clip(gx, 0, WIDTH), xs, near_y)[None, :]
    rng = np.random.default_rng(77)
    broad = gaussian_filter(rng.normal(size=x.shape), (9, 26))
    fine = gaussian_filter(rng.normal(size=x.shape), (5, 11))
    z = depth * (1 + 0.18 * np.sin(x / 260))
    z += 21 * broad / broad.std() * np.clip(depth / 45, 0, 1) + 5 * fine / fine.std() * np.clip(depth / 40, 0, 1)
    lines = contour_generator(x, y, np.ma.masked_invalid(np.where(depth < 6, np.nan, z)))
    path = []
    for level in np.arange(14, 190, 13.5):
        for line in lines.lines(level):
            if len(line) < 14:
                continue
            run = []
            for px, py in [*line[:: 3 if len(line) > 40 else 2], (0, 9999)]:
                if py < HEIGHT - 34 + 10 * np.sin(px / 90):
                    run.append((px, py))
                    continue
                if len(run) >= 6:
                    path.append("M" + " ".join(f"{a:.0f},{b:.0f}" for a, b in run))
                run = []
    return "".join(path)


def on_ridge(x):
    return round(float(np.interp(x, xs, near_y)), 1)


def trees(places):
    return [[x, round(on_ridge(x) + 3, 1), size] for x, size in places]


def building(x, y, w, h, columns, rows, seed):
    """A block with a grid of windows. `lit` marks the ones that glow at dawn."""
    rng = np.random.default_rng(seed)
    windows = [
        [round(x + w / (columns + 1) * (c + 1) - 2, 1), round(y - h + h / (rows + 1) * (r + 1) - 3, 1), int(rng.random() < 0.38)]
        for c in range(columns)
        for r in range(rows)
    ]
    return [int(x), round(float(y - h), 1), int(w), int(h) + 6, windows]


def buildings():
    tarc = [(134, 160, 46, 34, 4, 3, 1), (182, 200, 58, 50, 5, 4, 2), (222, 240, 36, 30, 3, 2, 3)]
    out = [building(x, on_ridge(at) + 2, w, h, c, r, seed) for x, at, w, h, c, r, seed in tarc]
    city = [(26, 40, 2, 4), (22, 66, 2, 6), (34, 48, 3, 4), (54, 104, 5, 9), (24, 58, 2, 5),
            (30, 82, 3, 7), (22, 44, 2, 4), (36, 60, 3, 5), (26, 36, 2, 3), (20, 50, 2, 4)]
    rng, x = np.random.default_rng(5), 404
    for i, (w, h, c, r) in enumerate(city):
        out.append(building(x, on_ridge(x) + 3, w, h, c, r, 30 + i))
        x += w + int(rng.integers(0, 5))
    return out


def camp_lights(samples):
    """Small groups of lights beside each station, for pictures without real numbers."""
    rng, out = np.random.default_rng(12), []
    for (sx, sy), count, spread in [((64, 388), 16, 0.028), ((352, 388), 6, 0.05), ((640, 376), 7, 0.03),
                                    ((928, 264), 12, 0.022), ((1130, 240), 5, 0.02)]:
        at = np.argmin(np.hypot(samples[:, 0] - sx, samples[:, 1] - sy)) / (len(samples) - 1)
        for _ in range(count):
            t = np.clip(at + abs(rng.normal(0, spread)) + 0.004, 0, 0.995)
            px, py = samples[int(round(t * (len(samples) - 1)))]
            out.append([round(float(px + rng.normal(0, 2.2)), 1), round(float(py + rng.normal(0, 3.0)), 1)])
    return out


def ts(value):
    """Python lists as TypeScript, without the spaces."""
    if isinstance(value, (list, tuple, np.ndarray)):
        return "[" + ",".join(ts(v) for v in value) + "]"
    if isinstance(value, str):
        return f'"{value}"'
    return f"{round(float(value), 1):g}"


def main():
    samples = trail_samples(TRAIL)
    plain = [(18, 1.0), (36, 1.35), (86, 1.1), (100, 1.5), (292, 1.2), (306, 0.95), (330, 1.4),
             (394, 1.1), (664, 1.0), (690, 1.3), (716, 1.0), (742, 0.9)]
    slope = [(800, 0.8), (826, 1.0), (1082, 0.8), (1098, 1.0), (1290, 0.9), (1312, 1.2), (1336, 0.9), (1392, 1.1), (1410, 0.8)]
    parts = [
        ("FAR_HILLS", "string", hill(far_y)),
        ("MID_HILLS", "string", hill(mid_y)),
        ("NEAR_HILL", "string", hill(near_y)),
        ("CONTOURS", "string", contour_lines()),
        ("TRAIL", "string", smooth_path(TRAIL)),
        ("TRAIL_SAMPLES", "Point[]", samples),
        ("STATIONS", "Point[]", STATIONS),
        ("CAMP_LIGHTS", "Point[]", camp_lights(samples)),
        ("TREES_ON_PLAIN", "Tree[]", trees(plain)),
        ("TREES_ON_SLOPE", "Tree[]", trees(slope)),
        ("PALMS", "[x: number, y: number, height: number][]", [[118, on_ridge(118) + 2, 52], [268, on_ridge(268) + 2, 44]]),
        ("BUILDINGS", "Building[]", buildings()),
        ("TOWER_ROOF", "Point", [492, round(on_ridge(500) - 113, 1)]),
        ("TENTS", "[x: number, y: number, width: number, height: number][]",
         [[x, round(on_ridge(x) + 2.5, 1), w, h] for x, w, h in ((958, 40, 27), (1000, 48, 33), (1046, 38, 25))]),
        ("ZIP_LINE", "{ start: Point; end: Point }", None),
    ]
    zip_line = f"{{ start: [884, {on_ridge(884) + 2:.1f}], end: [1150, {on_ridge(1150) + 3:.1f}] }}"
    lines = [
        "// Written by tools/landscape/generate.py. Change the shapes there, not here.",
        "",
        "export type Point = [x: number, y: number];",
        "export type Tree = [x: number, y: number, size: number];",
        "/** `lit` is 1 for the windows that glow at dawn. */",
        "export type Building = [x: number, y: number, width: number, height: number, windows: [x: number, y: number, lit: number][]];",
        "",
        f"export const PICTURE = {{ width: {WIDTH}, height: {HEIGHT}, sky: {SKY} }};",
    ]
    for name, kind, value in parts:
        lines.append(f"export const {name}: {kind} = {zip_line if value is None else ts(value)};")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{OUT.name}: {OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
