from pathlib import Path
from PIL import Image, ImageOps
import json, re, urllib.request

root=Path(__file__).resolve().parents[1]
source=root.parent/'source-materials'
out=root/'public'/'images'
out.mkdir(parents=True,exist_ok=True)
mapping={
 'Alakbarova Nihal Main Profile_.jpg':'nihal-original',
 'the living herbarium.jpg':'herbarium-conversation',
 'the living herbarium(1).jpg':'herbarium-cup',
 'the living herbarium(2).jpg':'herbarium-in-use',
 'the living herbarium(3).jpg':'herbarium-collection',
 'the living herbarium_.png':'herbarium-display',
 'ecopassport.jpg':'ecopassport-field',
 'ecopassport(1).jpg':'ecopassport-cleanup',
 'ecopassport(2).jpg':'ecopassport-coast',
 'kumihohunters.jpg':'kumiho-presentation',
 'kumihohunters(1).jpg':'kumiho-team',
 'kumihohunters(2).jpg':'kumiho-conversation',
 'botanicals cover.png':'botanicals-flora',
 'botanicals cover(1).png':'botanicals-aquatic',
 'One Species,Different Conditions (recognition).jpg':'botanical-recognition',
 '20th Conference of the Parliamentary Union of the OIC Member States.jpg':'conference-team',
 '20th Conference of the Parliamentary Union of the OIC Member States(1).jpg':'conference-flags',
 'there is only room for heart.jpg':'heart-awareness',
}
manifest={}
for original,slug in mapping.items():
 im=ImageOps.exif_transpose(Image.open(source/original)).convert('RGB')
 im.thumbnail((1800,1800),Image.Resampling.LANCZOS)
 im.save(out/f'{slug}.webp','WEBP',quality=86,method=6)
 small=im.copy()
 small.thumbnail((720,720),Image.Resampling.LANCZOS)
 small.save(out/f'{slug}-small.webp','WEBP',quality=82,method=6)
 manifest[slug]={'original':original,'width':im.width,'height':im.height}
portrait=ImageOps.exif_transpose(Image.open(source/'Alakbarova Nihal Main Profile_.jpg')).convert('RGB')
portrait=portrait.crop((690,1350,2440,3610))
portrait.thumbnail((1000,1250),Image.Resampling.LANCZOS)
portrait.save(out/'nihal-portrait.webp','WEBP',quality=90,method=6)
(root/'docs').mkdir(exist_ok=True)
(root/'docs'/'asset-manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
fonts=root/'public'/'fonts'
fonts.mkdir(exist_ok=True)
families=[('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500','cormorant'),('Manrope:wght@400;500;600;700','manrope'),('IBM+Plex+Mono:wght@400;500','plex')]
allcss=[]
for family,key in families:
 url='https://fonts.googleapis.com/css2?family='+family+'&display=swap'
 req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
 css=urllib.request.urlopen(req,timeout=30).read().decode()
 blocks=re.findall(r'/\* latin \*/\s*(@font-face\s*\{.*?\})',css,re.S)
 if not blocks: blocks=re.findall(r'(@font-face\s*\{.*?\})',css,re.S)
 for i,block in enumerate(blocks):
  fonturl=re.search(r'url\(([^)]+)\)',block).group(1)
  suffix='woff2' if 'woff2' in block else 'ttf'
  name=f'{key}-{i}.{suffix}'
  (fonts/name).write_bytes(urllib.request.urlopen(fonturl,timeout=30).read())
  allcss.append(block.replace(fonturl,'/fonts/'+name))
(root/'src'/'app').mkdir(parents=True,exist_ok=True)
(root/'src'/'app'/'fonts.css').write_text('\n'.join(allcss),encoding='utf-8')
print(f'Optimized {len(mapping)} original photographs and covers. Downloaded {len(allcss)} local font faces.')
