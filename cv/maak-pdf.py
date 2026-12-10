"""Maakt public/joost-marsman-cv.pdf van cv/cv.html (A4, tekst selecteerbaar, getagd).
Gebruik: python3 cv/maak-pdf.py [bron.html] [doel.pdf] [--variant "ervaring kort"]
Met --variant komen die classes op <body> (zie de uitleg bovenin cv.html)."""
import sys, pathlib
args = sys.argv[1:]
variant = ""
if "--variant" in args:
    i = args.index("--variant"); variant = args[i + 1]; del args[i:i + 2]
sys.argv = [sys.argv[0]] + args
from playwright.sync_api import sync_playwright
hier = pathlib.Path(__file__).resolve().parent
bron = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else hier / "cv.html"
doel = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else hier.parent / "public" / "joost-marsman-cv.pdf"
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto(bron.as_uri(), wait_until="networkidle")
    if variant:
        pg.evaluate("v => document.body.className = v", variant)
    pg.evaluate("document.fonts.ready")
    pg.emulate_media(media="print")
    pg.pdf(path=str(doel), format="A4", print_background=True, prefer_css_page_size=True, tagged=True, outline=True)
    b.close()
print(doel)
