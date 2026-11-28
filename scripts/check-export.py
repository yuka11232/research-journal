from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from PIL import Image
import re, sys

root=Path(__file__).resolve().parents[1]/'out'
errors=[]
class Page(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.links=[];self.images=[];self.styles=[];self.has_title=False;self.description=False;self.og=False;self.lang=False;self.h1=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if tag=='html':self.lang=a.get('lang')=='en'
  if tag=='title':self.has_title=True
  if tag=='h1':self.h1+=1
  if tag=='a':self.links.append(a.get('href',''))
  if tag=='img':self.images.append(a)
  if tag=='link' and a.get('rel')=='stylesheet':self.styles.append(a.get('href'))
  if tag=='meta' and a.get('name')=='description':self.description=bool(a.get('content'))
  if tag=='meta' and a.get('property')=='og:title':self.og=True

def file_for(url,current):
 u=urlsplit(url)
 if u.scheme or u.netloc:return None
 if u.path.startswith('/'):
  p=root/unquote(u.path).lstrip('/')
 elif u.path:
  p=current.parent/unquote(u.path)
 else:p=current
 if p.is_dir():p=p/'index.html'
 return p

pages={}
for path in root.rglob('*.html'):
 parser=Page();text=path.read_text(encoding='utf-8');parser.feed(text);pages[path.resolve()]=parser
 if not all([parser.has_title,parser.description,parser.og,parser.lang]):errors.append(f'Missing metadata: {path.relative_to(root)}')
 if parser.h1!=1:errors.append(f'Expected one H1, found {parser.h1}: {path.relative_to(root)}')
 if re.search(r'\+994\s*50|16 December 2009|Date of Birth|provisional placeholder|coming soon|lorem ipsum',text,re.I):errors.append(f'Sensitive or placeholder content: {path.relative_to(root)}')

linkcount=imagecount=0
for path,page in pages.items():
 for href in page.links:
  if not href:errors.append(f'Empty link on {path.relative_to(root)}');continue
  target=file_for(href,path)
  if target is None:continue
  linkcount+=1
  if not target.exists():errors.append(f'Broken link {href} on {path.relative_to(root)}');continue
  fragment=urlsplit(href).fragment
  parsed=pages.get(target.resolve())
  if fragment and parsed and fragment not in parsed.ids:errors.append(f'Missing fragment {href} on {path.relative_to(root)}')
 for im in page.images:
  imagecount+=1
  src=im.get('src','')
  target=file_for(src,path)
  if not target or not target.is_file():errors.append(f'Broken image {src}');continue
  if not im.get('alt'):errors.append(f'Missing image alt on {path.relative_to(root)}')
  if not im.get('width') or not im.get('height'):errors.append(f'Missing image dimensions {src}')
  if im.get('srcset'):
   for source in im['srcset'].split(','):
    candidate=source.strip().split(' ')[0]
    asset=file_for(candidate,path)
    if asset is not None and not asset.exists():errors.append(f'Broken srcset image {candidate}')
 for href in page.styles:
  target=file_for(href,path)
  if target is None or not target.exists():errors.append(f'Broken stylesheet {href}')
for path in (root/'images').glob('*.webp'):
 try:
  with Image.open(path) as im:im.verify()
 except Exception as e:errors.append(f'Invalid image {path.name}: {e}')
for needed in ['icon.svg','apple-touch-icon.png','sitemap.xml','robots.txt']:
 if not (root/needed).exists():errors.append(f'Missing {needed}')
for css in (root/'_next'/'static').rglob('*.css'):
 for src in re.findall(r'url\([\"\']?(/fonts/[^)\"\']+)',css.read_text(encoding='utf-8')):
  if not (root/src.lstrip('/')).exists():errors.append(f'Missing font {src}')
print(f'Checked {len(pages)} HTML documents, {linkcount} internal links and {imagecount} image references.')
if errors:
 print('\n'.join(errors));sys.exit(1)
print('PASS: routes, fragment targets, local images, responsive image sources, fonts, metadata and privacy exclusions.')
