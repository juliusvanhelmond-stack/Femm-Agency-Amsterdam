"""Optimise the source photographs in media-src/ into AVIF + WebP renditions in public/media/,
and render the hero showreel (a montage of licensed stills) as MP4 (H.264) + WebM (VP9) + poster.
Run: python3 scripts/build-media.py   (needs Pillow with AVIF and ffmpeg)."""
import os, subprocess, json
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

# Showreel: 8 stills x 1.6 s, slow push-in, 0.4 s crossfades -> ~11 s loop, 1280x640, no audio.
reel = ['stage-yellow', 'wedding-tables-lights', 'conference-audience', 'dinner-candles',
        'crowd-hearts', 'gala-dinner', 'spotlights-haze', 'canal-night']
W, H, D, X, FPS = 1280, 640, 1.9, 0.45, 25
inputs, filters = [], []
for i, n in enumerate(reel):
    src = next(os.path.join(SRC, x) for x in os.listdir(SRC) if x.startswith(n + '.'))
    inputs += ['-loop', '1', '-t', str(D), '-i', src]
    frames = int(D * FPS)
    filters.append(
        f'[{i}:v]scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},'
        f"zoompan=z='1+0.06*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={W}x{H}:fps={FPS},"
        f'eq=saturation=0.92,setsar=1,format=yuv420p[v{i}]')
chain, prev, off = [], 'v0', D - X
for i in range(1, len(reel)):
    chain.append(f'[{prev}][v{i}]xfade=transition=fade:duration={X}:offset={off:.2f}[x{i}]')
    prev, off = f'x{i}', off + D - X
fc = ';'.join(filters + chain)
base = ['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error'] + inputs + ['-filter_complex', fc, '-map', f'[{prev}]', '-an']
subprocess.run(base + ['-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', f'{OUT}/showreel.mp4'], check=True)
subprocess.run(base + ['-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '38', '-row-mt', '1', f'{OUT}/showreel.webm'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '0.6', '-i', f'{OUT}/showreel.mp4', '-frames:v', '1', '-q:v', '3', f'{SRC}/../public/media/showreel-poster.jpg'], check=True)
Image.open(f'{OUT}/showreel-poster.jpg').save(f'{OUT}/showreel-poster.webp', 'WEBP', quality=76)
print('showreel done')
