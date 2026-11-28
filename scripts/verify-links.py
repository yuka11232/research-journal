import urllib.request, re
from pathlib import Path
urls=[
 'https://baku-ecomap.vercel.app/',
 'https://kumihohunters.site/',
 'https://www.google.com/goto?url=CAESXgHEIkXXzpWuTOBZNxEwTM3cHcNdG-029ptrdUlEc3rN81OTkj4bfPnrI-HNN8bRF5MEW-f9SrNjmwVza-Uxdb319XqGioWZHN31V8JPgveBxYHGPDQ3-X08Ykel7Ak',
]
out=Path(__file__).resolve().parents[2]/'material-review'
for i,url in enumerate(urls):
 try:
  r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25)
  text=r.read().decode('utf-8','replace')
  (out/f'website-{i}.html').write_text(text,encoding='utf-8')
  print(i,r.status,r.url,re.sub('<[^>]+>',' ',text)[:1500])
 except Exception as e: print(i,type(e).__name__,str(e))
