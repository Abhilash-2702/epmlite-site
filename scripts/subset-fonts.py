"""Cut the application's own font files (@fontsource, licence OFL-1.1) down to the characters the site prints.

    npm pack @fontsource/inter @fontsource/roboto @fontsource/jetbrains-mono   (or use a copy that is installed)
    python scripts/subset-fonts.py FOLDER_WITH_THE_THREE_PACKAGES src/assets/fonts --hinted

Needs fontTools with brotli (pip install fonttools brotli). The source files are only read. Run it again when a page
prints a character that is not in CORE: such a character still shows, but in the next font of the family's list.
--hinted keeps Roboto's instructions for Windows screens, which Google's own service sends to Windows as well.
"""
import os
import sys
from fontTools import subset

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# ASCII, the no-break space, and the punctuation and signs finance copy uses.
CORE = [*range(0x20, 0x7F), 0xA0, 0xA3, 0xA5, 0xA7, 0xA9, 0xAB, 0xAE, 0xB0, 0xB1, 0xB2, 0xB3, 0xB7, 0xBB, 0xBC, 0xBD, 0xBE,
        0xD7, 0xE9, 0xF7, 0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x202F, 0x20AC, 0x2122, 0x2212]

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
print("unicode-range:", ",".join(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}" for a, b in
      (lambda c: [(r[0], r[-1]) for r in __import__('functools').reduce(lambda acc, x: (acc[-1].append(x) or acc) if acc and acc[-1][-1] == x - 1 else acc + [[x]], c, [])])(sorted(CORE))))
