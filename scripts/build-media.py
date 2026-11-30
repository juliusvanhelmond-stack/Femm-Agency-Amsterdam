"""Optimise the source photographs in media-src/ into AVIF + WebP renditions in public/media/.
Run: python3 scripts/build-media.py   (needs Pillow with AVIF)."""
import os, json
from PIL import Image, ImageOps

SRC, OUT = 'media-src', 'public/media'
WIDTHS = [640, 1280, 1920]
os.makedirs(OUT, exist_ok=True)
manifest = {}
for f in sorted(os.listdir(SRC)):
    name, ext = os.path.splitext(f)
    if ext.lower() not in ('.jpg', '.jpeg', '.png', '.webp') or name.startswith('femm-logo'):
        continue
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert('RGB')
    w, h = im.size
    sizes = []
    for tw in WIDTHS:
        if tw > w:
            if sizes and w - sizes[-1] < 200:
                break
            tw = w
        r = im.resize((tw, round(h * tw / w)), Image.LANCZOS)
        r.save(f'{OUT}/{name}-{tw}.webp', 'WEBP', quality=78, method=6)
        r.save(f'{OUT}/{name}-{tw}.avif', 'AVIF', quality=58, speed=6)
        sizes.append(tw)
        if tw == w:
            break
    manifest[name] = {'w': w, 'h': h, 'sizes': sizes}
    print(name, w, h, sizes)

# Official FEMM logo (trimmed, original pixels untouched)
lg = Image.open(f'{SRC}/femm-logo-original.webp').convert('RGBA')
lg.crop(lg.getbbox()).save(f'{OUT}/femm-logo.png', optimize=True)
lg.crop(lg.getbbox()).save(f'{OUT}/femm-logo.webp', 'WEBP', lossless=True)
json.dump(manifest, open('src/content/media-manifest.json', 'w'), indent=1)
