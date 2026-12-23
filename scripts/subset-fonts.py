"""Cut the application's own font files (@fontsource, licence OFL-1.1) down to the characters the site prints.

    npm pack @fontsource/inter @fontsource/roboto @fontsource/jetbrains-mono   (or use a copy that is installed)
    python scripts/subset-fonts.py FOLDER_WITH_THE_THREE_PACKAGES src/assets/fonts --hinted
    python scripts/subset-fonts.py --symbols FOLDER_WITH_THE_COMPLETE_FONTS src/assets/fonts

The second line cuts the arrows, ticks and signs. The packages leave them out, so without these two files every device
draws them in a font of its own (an iPhone shows U+2197 as an emoji). It needs the complete Inter-SemiBold.ttf and
JetBrainsMono-Regular.ttf of the two projects' releases. Roboto has no arrows at all: it borrows Inter's (fonts.css).
roboto-delta.woff2 is one sign, U+394, cut the same way from the complete Roboto-Regular.ttf for the homepage.

Needs fontTools with brotli (pip install fonttools brotli). The source files are only read. Run it again when a page
prints a character that is not in CORE or SYMBOLS: such a character still shows, but in the next font of the family's
list. --hinted keeps Roboto's instructions for Windows screens, which Google's own service sends to Windows as well.
"""
import os
import sys
from fontTools import subset

# Arrows, the ticks and crosses, the small and large triangles, and the signs of formulas.
SYMBOLS = [*range(0x2190, 0x219A), 0x21BA, 0x21BB, 0x2713, 0x2717, 0x25B2, 0x25B4, 0x25B6, 0x25B8, 0x25BC, 0x25BE,
           0x25CF, 0x25CB, 0x0394, 0x03A3, 0x03C3, 0x2211, 0x2248, 0x2260, 0x2264, 0x2265]


def unicode_range(codes):
    """As fonts.css wants it: U+2190-2199,U+21BA-21BB."""
    parts = []
    for c in sorted(codes):
        if parts and parts[-1][1] == c - 1:
            parts[-1][1] = c
        else:
            parts.append([c, c])
    return ",".join(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}" for a, b in parts)


if sys.argv[1] == "--symbols":
    src_dir, out_dir = sys.argv[2], sys.argv[3]
    for name, out, wanted in (
        ("Inter-SemiBold.ttf", "inter-symbols.woff2", SYMBOLS),
        ("JetBrainsMono-Regular.ttf", "jetbrains-mono-symbols.woff2", SYMBOLS),
        ("Roboto-Regular.ttf", "roboto-delta.woff2", [0x394]),
    ):
        o = subset.Options()
        o.flavor = "woff2"
        o.layout_features = []
        o.hinting = out.startswith("roboto")
        o.name_IDs = ["*"]
        o.name_languages = ["*"]
        font = subset.load_font(f"{src_dir}/{name}", o)
        there = [c for c in wanted if c in font.getBestCmap()]
        s = subset.Subsetter(o)
        s.populate(unicodes=there)
        s.subset(font)
        subset.save_font(font, f"{out_dir}/{out}", o)
        print(f"{out:30} {os.path.getsize(f'{out_dir}/{out}'):6} bytes  {unicode_range(there)}")
    sys.exit()

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# ASCII, the no-break space, and the punctuation and signs finance copy uses.
CORE = [*range(0x20, 0x7F), 0xA0, 0xA3, 0xA5, 0xA7, 0xA9, 0xAB, 0xAE, 0xB0, 0xB1, 0xB2, 0xB3, 0xB7, 0xBB, 0xBC, 0xBD, 0xBE,
        0xD7, 0xE9, 0xF7, 0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x202F, 0x20AC, 0x2122, 0x2191, 0x2193, 0x2212]

FACES = [
    ("inter", "inter-latin-600-normal"), ("inter", "inter-latin-700-normal"),
    ("roboto", "roboto-latin-400-normal"), ("roboto", "roboto-latin-500-normal"), ("roboto", "roboto-latin-700-normal"),
    ("jetbrains-mono", "jetbrains-mono-latin-400-normal"), ("jetbrains-mono", "jetbrains-mono-latin-500-normal"),
    ("jetbrains-mono", "jetbrains-mono-latin-600-normal"),
]

total = [0, 0]
for family, name in FACES:
    src = f"{SRC}/{family}/files/{name}.woff2"
    out = f"{OUT}/{name.replace('-latin-', '-').replace('-normal', '')}.woff2"
    o = subset.Options()
    o.flavor = "woff2"
    # what browsers apply by themselves (kern, liga, ccmp, locl, mark) plus tabular figures (tnum), which the
    # site asks for; fractions and the like are never switched on.
    o.layout_features = ["kern", "liga", "ccmp", "locl", "mark", "mkmk", "tnum", "pnum", "lnum"]
    # calt is what turns "->" or "!=" into one sign in JetBrains Mono. The site prints none of them (only the "://" of
    # one address on /security), and the 130 extra glyphs double the file, so it stays only for Inter.
    if family == "inter":
        o.layout_features.append("calt")
    o.hinting = "--hinted" in sys.argv
    o.desubroutinize = True
    o.notdef_outline = True
    o.name_IDs = ["*"]        # keep the copyright and licence names the OFL asks for
    o.name_languages = ["*"]
    font = subset.load_font(src, o)
    s = subset.Subsetter(o)
    s.populate(unicodes=CORE)
    s.subset(font)
    subset.save_font(font, out, o)
    a, b = os.path.getsize(src), os.path.getsize(out)
    total[0] += a
    total[1] += b
    print(f"{out.split('/')[-1]:28} {a:6} -> {b:6}  ({len(font.getGlyphOrder())} glyphs)")
print(f"{'together':28} {total[0]:6} -> {total[1]:6}")
print("unicode-range:", unicode_range(CORE))
