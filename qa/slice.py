# Slice a full-page screenshot into readable segments: python3 qa/slice.py file.png [segment_px] [out_width]
import sys, os
from PIL import Image
f = sys.argv[1]; seg = int(sys.argv[2]) if len(sys.argv) > 2 else 2700; ow = int(sys.argv[3]) if len(sys.argv) > 3 else 900
im = Image.open(f).convert('RGB'); w, h = im.size
base = os.path.splitext(f)[0]
for i, y in enumerate(range(0, h, seg)):
    c = im.crop((0, y, w, min(h, y + seg)))
    c = c.resize((ow, round(c.height * ow / w)))
    c.save(f'{base}.part{i}.jpg', quality=80)
    print(f'{base}.part{i}.jpg')
