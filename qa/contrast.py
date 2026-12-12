"""Calculate WCAG contrast for the workshop palette and each action surface."""

from pathlib import Path
import re

site = Path(__file__).resolve().parents[1]
root = re.search(r":root\s*\{([^}]+)", (site / "site.css").read_text())[1]
colors = {
    name: tuple(map(int, channels.split()))
    for name, channels in re.findall(r"--([\w-]+):\s*rgb\((\d+ \d+ \d+)\)", root)
}
alphas = dict(re.findall(r"--(mast-\w+):\s*rgb\([\d ]+/\s*([\d.]+)\)", root))


def luminance(channels):
    rgb = [v / 255 for v in channels]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return sum(v * w for v, w in zip(linear, (0.2126, 0.7152, 0.0722)))


pairs = [
    ("Headings, links, menu and WhatsApp", "ink", "paper steel"),
    ("Secondary copy, steps and menu hover", "graphite", "paper steel"),
    ("Link underlines", "accent", "paper steel"),
    ("Reversed text and links", "paper", "ink graphite"),
    ("404 links, footer labels, arrows and underlines", "light-steel", "ink graphite"),
    ("WhatsApp hover", "ink", "light-steel"),
    ("Floating WhatsApp icon", "paper", "accent"),
]
rows = [
    "# Workshop palette contrast",
    "",
    "| Element | FG | BG | Ratio | Needs | Pass |",
    "|---|---|---|---:|---:|---|",
]
results = []


def measure(role, fg, bg, needs=4.5, alpha=1):
    composite = tuple(round(a * alpha + b * (1 - alpha)) for a, b in zip(colors[fg], colors[bg]))
    low, high = sorted(map(luminance, (composite, colors[bg])))
    ratio = (high + 0.05) / (low + 0.05)
    results.append((ratio, needs, fg, bg))
    foreground = fg + " #%02X%02X%02X" % colors[fg]
    background = bg + " #%02X%02X%02X" % colors[bg]
    if alpha != 1:
        foreground += f" at {alpha:.0%}"
    rows.append(
        f"| {role} | {foreground} | {background} | {ratio:.2f}:1 | {needs:g}:1 | {'Yes' if ratio >= needs else 'No'} |"
    )


for role, fg, surfaces in pairs:
    for bg in surfaces.split():
        measure(role, fg, bg)
for point in ("top", "base"):
    measure("Large footer wordmark, " + point, "light-steel", "graphite", 3, float(alphas["mast-" + point]))

ratio, _, fg, bg = min(result for result in results if result[1] == 4.5)
rows += ["", f"The lowest standard pair is {fg} on {bg} at {ratio:.2f}:1."]
reports = Path(__file__).resolve().parent / "reports"
reports.mkdir(exist_ok=True)
(reports / "contrast.md").write_text("\n".join(rows) + "\n")
print("\n".join(rows))
raise SystemExit(int(any(ratio < needs for ratio, needs, _, _ in results)))
