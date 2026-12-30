"""Makes the native app artwork from the approved crow drawings in assets/src (run again if they change):
   python3 native/make-assets.py   (needs Pillow; for the feature graphic also fonttools and brotli)
Writes assets/android/res (launcher icons, splash, notification icon, widget crow) and assets/store (1024 iOS icon, 512 Play icon, feature graphic)."""
import io, os
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "assets", "src")
RES = os.path.join(HERE, "assets", "android", "res")
STORE = os.path.join(HERE, "assets", "store")
TEAL = (49, 127, 152)
CREAM = (255, 247, 227)
INK = (20, 19, 43)

def save(im, *parts):
    p = os.path.join(*parts); os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, optimize=True)

head = Image.open(os.path.join(SRC, "icon-head-teal.png")).convert("RGB")
tile = head.crop((200, 200, 824, 824))   # the teal tile without its rounded corners: head only, flat teal around it
crow = Image.open(os.path.join(SRC, "crow-final-transparent.png")).convert("RGBA")
crow = crow.crop(crow.getbbox())

def fit(im, box_w, box_h):
    r = min(box_w / im.width, box_h / im.height)
    return im.resize((max(1, round(im.width * r)), max(1, round(im.height * r))), Image.LANCZOS)

# --- store icons: full-bleed, no transparency, no rounded corners (the stores round them themselves)
save(tile.resize((1024, 1024), Image.LANCZOS), STORE, "icon-1024.png")
save(tile.resize((512, 512), Image.LANCZOS), STORE, "icon-512.png")

# --- Android launcher icons
for d, fg, leg in (("mdpi", 108, 48), ("hdpi", 162, 72), ("xhdpi", 216, 96), ("xxhdpi", 324, 144), ("xxxhdpi", 432, 192)):
    # adaptive foreground: same flat teal as the background colour, the head kept inside the 66% safe zone (the head is ~95% of the tile)
    canvas = Image.new("RGB", (fg, fg), TEAL)
    h = tile.resize((round(fg * 0.62), round(fg * 0.62)), Image.LANCZOS)
    canvas.paste(h, ((fg - h.width) // 2, (fg - h.height) // 2))
    save(canvas, RES, "mipmap-" + d, "ic_launcher_foreground.png")
    sq = tile.resize((leg, leg), Image.LANCZOS)
    save(sq, RES, "mipmap-" + d, "ic_launcher.png")
    m = Image.new("L", (leg, leg), 0); ImageDraw.Draw(m).ellipse((0, 0, leg - 1, leg - 1), fill=255)
    rnd = sq.convert("RGBA"); rnd.putalpha(m)
    save(rnd, RES, "mipmap-" + d, "ic_launcher_round.png")
os.makedirs(os.path.join(RES, "values"), exist_ok=True)
open(os.path.join(RES, "values", "ic_launcher_background.xml"), "w").write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#%02X%02X%02X</color>\n</resources>\n' % TEAL)

# --- notification icon: white silhouette of the head and beak (the eye stays a hole), cut by colour from the teal tile
def silhouette(px):
    im = tile.resize((px * 4, px * 4), Image.LANCZOS)
    out = Image.new("L", im.size, 0)
    src, dst = im.load(), out.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = src[x, y]
            far = abs(r - TEAL[0]) + abs(g - TEAL[1]) + abs(b - TEAL[2]) > 120
            eye = r > 225 and g > 225 and b > 225
            dst[x, y] = 255 if far and not eye else 0
    return out.resize((px, px), Image.LANCZOS)
for d, px in (("mdpi", 24), ("hdpi", 36), ("xhdpi", 48), ("xxhdpi", 72), ("xxxhdpi", 96)):
    a = silhouette(px)
    save(Image.merge("RGBA", (*Image.new("RGB", (px, px), (255, 255, 255)).split(), a)), RES, "drawable-" + d, "ic_stat_caw.png")

# --- splash: cream with the whole crow in the middle (also used for the Soft Meadow cream of the app)
def splash(w, h, name_dirs):
    im = Image.new("RGB", (w, h), CREAM)
    c = fit(crow, round(min(w, h) * 0.5), round(min(w, h) * 0.5))
    im.paste(c, ((w - c.width) // 2, (h - c.height) // 2), c)
    for p in name_dirs: save(im, RES, p, "splash.png")
splash(480, 480, ["drawable"])
for d, (w, h) in {"mdpi": (320, 480), "hdpi": (480, 800), "xhdpi": (720, 1280), "xxhdpi": (960, 1600), "xxxhdpi": (1280, 1920)}.items():
    splash(w, h, ["drawable-port-" + d]); splash(h, w, ["drawable-land-" + d])

# --- widget crow (full crow with the newspaper)
save(fit(crow, 320, 320), RES, "drawable-nodpi", "crow_widget.png")

# --- Google Play feature graphic 1024x500: cream, the crow on the right, the name in the newspaper letters
from fontTools.ttLib import TTFont
def font(woff2, size):
    f = TTFont(os.path.join(HERE, "..", "fonts", woff2)); f.flavor = None
    b = io.BytesIO(); f.save(b); b.seek(0); return ImageFont.truetype(b, size)
fg = Image.new("RGB", (1024, 500), CREAM)
c = fit(crow, 440, 470); fg.paste(c, (1024 - c.width - 40, (500 - c.height) // 2), c)
d = ImageDraw.Draw(fg)
d.text((60, 120), "The Caw", font=font("UnifrakturMaguntia-0.woff2", 120), fill=INK)
d.text((64, 285), "Good news for kids 7 to 12.", font=font("Nunito-latin.woff2", 34), fill=INK)
d.text((64, 333), "Every Saturday. No ads.", font=font("Nunito-latin.woff2", 34), fill=INK)
save(fg, STORE, "feature-graphic-1024x500.png")
print("assets written")
