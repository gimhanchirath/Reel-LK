"""Build ReelLK archive. No credentials required. Run python3 refresh.py for incremental updates."""
import concurrent.futures,html,json,re,subprocess,sys
from pathlib import Path
from urllib.parse import urlparse
root='https://cinesubz.lk/movies/'
archive=Path('dist/archive.js')
def rows(path):
 return json.loads(path.read_text().split('=',1)[1].strip().rstrip(';'))
def fetch(url):
 assert url.startswith(root)
 return subprocess.check_output(['curl','-fsSL','--proto','=https','--max-time','25','--retry','1',url]).decode()
def clean(s):
 return html.escape(html.unescape(s).strip())
def parse(s):
 result=[]
 for block in s.split('class="display-item"')[1:]:
  block=block.split('class="item-desc"')[0]
  m=re.search(r'href="(https://cinesubz.lk/movies/[^"]+)"[^>]*title="([^"]+)"',block)
  if not m: continue
  u,t=m.groups()
  t=html.unescape(t).split('|')[0].strip()
  year=re.search(r'\(((?:18|19|20)\d\d)\)',t)
  name=t[:year.start()] if year else re.split(' Sinhala Sub',t,flags=re.I)[0]
  poster=re.search('data-original="([^"]+)"',block)
  pic=html.unescape(poster[1]) if poster else ''
  if not pic.startswith(('https://cinesubz.lk/wp-content/uploads/','https://image.tmdb.org/')):pic=''
  if not name.strip():name=t
  if not year:
   year=re.search(r'-(19[0-9]{2}|20[0-9]{2})-',u)
   name=re.sub(r'\s*\((?:20\d\d)?$','',name)
  result.append([clean(name),int(year[1]) if year else '',u,pic])
 ids=re.findall(r'id="item-(\d+)" class="display-item"',s)
 if not result or len(ids)!=len(result):raise ValueError(('Unexpected listing format',len(ids),len(result)))
 return [[int(i),*r] for i,r in zip(ids,result)]
def details(row):
 try:
  s=fetch(row[3])
  lang=re.search('data-keywords-inline">.*?>([^<>]+)</a>',s)
  g=re.search('class="details-genre">(.*?)</div>',s)
  genres=[x for x in re.findall('rel="tag">([^<]+)',g[1] if g else '') if x in 'Action Adventure Drama Fantasy Romance Comedy Thriller Mystery History Documentary Horror Family Crime Animation Western War Music Sport'.split()+['Science Fiction']]
  options=re.findall(r"movie-download-link-item' id='(link-row-\d+)'><a href='(https://cinesubz.lk/zt-links/[a-z0-9-]+/)'[^<]*.*?movie-download-meta'>([^<]+)",s)
  row.extend([clean(lang[1]) if lang else '',', '.join(genres),[[i,u,clean(t)] for i,u,t in options]])
 except subprocess.CalledProcessError: print('Using source page for',row[0])
 if len(row)==5:row.extend(['','',[]])
 return row
def main():
 old=rows(archive) if archive.exists() else []
 local=rows(Path('dist/catalog.js'))
 known={r[0] for r in local+old}
 urls={r[5] for r in local}|{r[3] for r in old}
 added=[]
 updates={}
 initial=len(sys.argv)>1
 if not initial and len(old)<6000:raise ValueError('Missing baseline')
 for i in range(1,1001):
  s=(Path(sys.argv[1])/str(i)).read_text() if initial else fetch(root if i==1 else root+'page/'+str(i)+'/')
  current=parse(s)
  for section in re.split(r'(?=id="item-\d+" class="display-item")',s)[1:]:
   def capture(pattern):
    m=re.search(pattern,section)
    return m[1] if m else ''
   key=capture(r'item-(\d+)')
   score=capture(r'imdb-score">([1-9](?:\.\d)?)<')
   item={'tt':capture(r'IMDbID (tt[0-9]{7,10})'),'score':score,'quality':capture(r'badge-quality-corner">([^<]+)')}
   updates[key]={k:v for k,v in item.items() if v}

  before=len(added)
  for row in current:
   if "telegram-channel" in row[3]:continue
   if row[0] not in known and row[3] not in urls:
    added.append(row);known.add(row[0]);urls.add(row[3])
  if initial:
   if i==230:break
  elif before==len(added) or len(current)<30:break
 if not initial:
  if len(added)>300:raise ValueError('Review unusually large update')
  with concurrent.futures.ThreadPoolExecutor(3) as pool: added=list(pool.map(details,added))
 if added:
  meta=Path('dist/metadata.js')
  db=rows(meta)
  for row in added:db[str(row[0])]=updates.get(str(row[0]),{})
  temp=meta.with_suffix('.tmp')
  temp.write_text('const metadata='+json.dumps(db,ensure_ascii=False,separators=(',',':'))+';\n')
  temp.replace(meta)
  payload='const archive=[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in added+old)+'\n];\n'
  tmp=archive.with_suffix('.tmp');tmp.write_text(payload);tmp.replace(archive)
 print('Added',len(added),'Archive',len(added)+len(old))
if __name__=='__main__':main()
