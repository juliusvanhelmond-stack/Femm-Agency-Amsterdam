# Assemble film frames into sheets: python3 qa/sheet.py <dir> <cols> <thumbwidth>
import sys, glob
from PIL import Image
d, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
fs = sorted(glob.glob(f'{d}/f*.jpg'))
ims = [Image.open(f) for f in fs]
th = round(ims[0].height * tw / ims[0].width)
per = cols * 4
for s in range(0, len(ims), per):
    chunk = ims[s:s+per]; rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * (tw + 8), rows * (th + 8)), (255, 255, 255))
    for k, im in enumerate(chunk):
        sheet.paste(im.resize((tw, th)), ((k % cols) * (tw + 8), (k // cols) * (th + 8)))
    sheet.save(f'{d}/sheet{s // per}.jpg', quality=78); print(f'{d}/sheet{s // per}.jpg')
