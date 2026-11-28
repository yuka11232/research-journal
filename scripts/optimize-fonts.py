from pathlib import Path
from fontTools.ttLib import TTFont
import urllib.request

root=Path(__file__).resolve().parents[1]
folder=root/'public'/'fonts'
for p in folder.glob('*.ttf'):
 font=TTFont(p)
 font.flavor='woff2'
 font.save(p.with_suffix('.woff2'))
css=root/'src'/'app'/'fonts.css'
css.write_text(css.read_text(encoding='utf-8').replace('.ttf)', '.woff2)').replace("format('truetype')", "format('woff2')"),encoding='utf-8')
for family in ['cormorantgaramond','manrope','ibmplexmono']:
 try:
  text=urllib.request.urlopen(f'https://raw.githubusercontent.com/google/fonts/main/ofl/{family}/OFL.txt',timeout=20).read()
  (folder/f'{family}-OFL.txt').write_bytes(text)
 except Exception as e: print('License download:',family,str(e))
print('Local font faces converted to WOFF2.')
