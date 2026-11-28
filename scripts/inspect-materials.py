from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont
import fitz
import json

root = Path(__file__).resolve().parents[2]
source = root / 'source-materials'
qa = root / 'material-review'
qa.mkdir(exist_ok=True)
files = sorted(p for p in source.iterdir() if p.suffix.lower() in ('.jpg','.png'))
font = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 16)
sheet = Image.new('RGB', (1600, ((len(files)+3)//4)*360), '#eeeade')
d = ImageDraw.Draw(sheet)
for i, p in enumerate(files):
    im = ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    print(f'{i+1}: {p.name} | {im.width} x {im.height}')
    tile = ImageOps.contain(im, (376,300))
    x, y = (i%4)*400, (i//4)*360
    sheet.paste(tile, (x+(400-tile.width)//2,y))
    title = p.name
    for j in range(0,len(title),42):
        d.text((x+8,y+306+(j//42)*20),title[j:j+42],font=font,fill='#203d32')
sheet.save(qa/'contact-sheet.jpg')
pdf=fitz.open(root/'Nihal-Alakbarova-CV-Expanded-Projects-No-Climate-Garden.pdf')
text='\n\n'.join(p.get_text() for p in pdf)
(qa/'cv.txt').write_text(text,encoding='utf-8')
for i,p in enumerate(pdf):
    p.get_pixmap(matrix=fitz.Matrix(1.2,1.2)).save(str(qa/f'cv-{i+1}.png'))
print('\nCV:\n'+text)
