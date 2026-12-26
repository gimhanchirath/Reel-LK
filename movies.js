const movies=[
[3,'Deadpool & Wolverine',2024,'English','Action, Comedy','තම ලෝකය බේරාගන්න ඩෙඩ්පූල්ට අනපේක්ෂිත සහකරුවෙක් හමුවෙනවා.','73_1biulkYk'],
[10,'RRR',2022,'Telugu','Action, Drama','වෙනස් අරමුණු දෙකක් වෙනුවෙන් සටන් කරන තරුණයන් දෙදෙනෙක් අතර මිතුදමක් ගොඩනැගෙනවා.'],
[7,'Interstellar',2014,'English','Sci-Fi, Adventure','මිනිසාට ජීවත් විය හැකි අලුත් ලෝකයක් සොයා ගගනගාමීන් පිරිසක් අභ්‍යවකාශයට යනවා.','zSWdZVtXT7E'],
[5,'Parasite',2019,'Korean','Thriller, Drama','ධනවත් නිවසක රැකියා සොයාගන්නා පවුලකට එහි සැඟවුණු රහසක් හමුවෙනවා.','5xH0HfJHsaY'],
[2,'Avatar: The Way of Water',2022,'English','Adventure, Sci-Fi','තම පවුල රැකගන්න ජේක් සහ නෙයිටිරි පැන්ඩෝරාවේ මුහුදු ජනතාව අතර රැකවරණය සොයනවා.','d9MyW72ELq0'],
[11,'Oppenheimer',2023,'English','Drama, History','පළමු පරමාණු බෝම්බය නිර්මාණය කිරීමට නායකත්වය දුන් විද්‍යාඥයාගේ ජීවිත කතාව.','uYPbbksJxIg'],
[0,'Dune: Part Two',2024,'English','Sci-Fi, Adventure','තම පවුල විනාශ කළ සතුරන්ට එරෙහිව සටන් කරන්න පෝල් ඇට්‍රෙයිඩීස් චානි සහ ෆ්‍රෙමන් ජනතාව සමඟ එක් වෙනවා.','Way9Dexny3w'],
[9,'Spirited Away',2001,'Japanese','Animation, Fantasy','අද්භූත ලෝකයක සිරවුණු චිහිරෝ තම මව්පියන් බේරාගන්න මඟක් සොයනවා.'],
[1,'The Dark Knight',2008,'English','Action, Crime','ගෝතම් නගරයට අලුත් තර්ජනයක් එල්ල වෙද්දී බැට්මෑන්ගේ ප්‍රතිපත්ති අභියෝගයට ලක් වෙනවා.'],
[6,'Inception',2010,'English','Sci-Fi, Thriller','අනුන්ගේ සිහිනවලට ඇතුළු වන සොරෙකුට අලුත් අදහසක් කෙනෙකුගේ සිතේ පැළ කරන්න පැවරෙනවා.'],
[4,'Dune',2021,'English','Sci-Fi, Adventure','ඇට්‍රෙයිඩීස් පවුලට වටිනා සම්පතක් ඇති කාන්තාර ග්‍රහලෝකයක පාලනය ලැබෙනවා.'],
[8,'The Godfather',1972,'English','Crime, Drama','පවුලේ ව්‍යාපාරයෙන් ඈත්ව සිටි මයිකල්ට පාතාල බල අරගලයකට මැදි වෙන්න වෙනවා.']
]
const $=id=>document.getElementById(id),filters=[$('lang'),$('genre'),$('year')],q=$('q'),detail=$('detail')
movies.unshift([12,'Sintel',2010,'English','Animation, Fantasy','තමන් රැකබලා ගත් පුංචි මකරා සොයා සින්ටෙල් හිම කඳු අතරින් දුර ගමනක් යනවා.'])
const files={12:`<div class="files"><a href="https://download.blender.org/durian/movies/Sintel.2010.720p.mkv.zip">↓ Download Full Movie · 720p</a><div class="meta">15 min short film • ZIP (681 MB) • MKV</div><a href="Sintel.si.srt" download="Sintel.si.srt">↓ සිංහල උපසිරැසි · SRT</a><footer lang="si">ZIP ගොනුව දිගහැරලා MKV ගොනුව VLC එකෙන් විවෘත කරන්න. ඉන්පසු Subtitle මෙනුවෙන් SRT ගොනුව තෝරන්න.<br>© Blender Foundation · <a href="https://durian.blender.org/download/">Sintel</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a><br>සිංහල පරිවර්තනය – ReelLK</footer></div>`}
const posters={},external=new Map(),pageSize=30
let page=1
const originals=new Set(catalog.map(r=>r[0]))
const entries=archive.map(([id,t,y,url,pic,l='',g='',opts=[]])=>[id,t,y,l,g,url,pic,opts])
const first=archive.findIndex(r=>r.length===5)
entries.splice(first<0?entries.length:first,0,...catalog)
const cleanText=value=>value.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"')
const imported=entries.map(([id,title,year,language,genres,url,pic,options])=>{
 posters[id]=originals.has(id)?id+'.'+pic:(pic?new URL(pic).href:'fallback.svg')
 external.set(id,{url,options})
 return [id,title,year,language,(genres||tags[id]||'Unclassified').replace('Science Fiction','Sci-Fi'),'']
})
movies.unshift(...imported)
const films=[
 [13,'Big Buck Bunny',2008,'','Animation, Comedy, Family','aqz-KE-bpKQ'],
 [14,'Tears of Steel',2012,'English','Sci-Fi, Action','R6MlUcmOul8'],
 [15,'Spring',2019,'','Animation, Fantasy','WhWc3b3KhnY'],
 [16,'Sprite Fright',2021,'English','Animation, Horror, Comedy','_cMxraX_5RE'],
 [17,'Cosmos Laundromat',2015,'English','Animation, Fantasy','Y-rmzh0PI3c'],
 [18,'Agent 327: Operation Barbershop',2017,'','Animation, Comedy, Action','mN0zPOpADL4']
]
const video={7691:'B6h-kQLQqec',10846:'uJEN0ENSLCU',7728:'INcNpZSP0hs',12:'eRsGyueVLvQ'}
for(const [i,t,y,l,g,v] of films){video[i]=v;posters[i]=v+'.jpg';movies.push([i,t,y,l,g,''])}
for(const [id,t,g] of [[7691,'Sarrainodu','Action, Drama'],[10846,'Son of Satyamurthy','Action, Drama, Comedy'],[7728,'Yevadu','Action, Thriller']]){
 const m=movies.find(r=>r[0]===id);m[1]=t;m[3]='Hindi (dubbed)';m[4]=g
}
const series=new Map(shows.map(r=>[r[0],r]))
for(const [id,t,y,u,pic,desc] of shows){posters[id]=pic?new URL(pic).href:'fallback.svg';movies.push([id,t,y,'',tags[id]||'Unclassified',desc])}
let tv=false,watch=false
function episodeLinks(id){
 const [,t,y,url,,,eps]=series.get(id)
 let season=''
 return '<div class="episodes">'+eps.map(([u,n,e])=>{
 const label=n!==season?'<h3>Season '+n+'</h3>':''
 season=n
 return label+'<a class="episode" target="_blank" rel="noopener noreferrer" href="'+new URL(u).href+'">EP '+e+'</a>'
 }).join('')+'</div><a class="primary" target="_blank" rel="noopener noreferrer" href="'+new URL(url).href+'#episodes-section">All episodes on CineSubz</a>'
}
function player(id){
 return '<iframe allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Full movie" src="https://www.youtube-nocookie.com/embed/'+video[id]+'"></iframe><a class="provider" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+video[id]+'">Watch on YouTube · '+(id>18?'Goldmines · Hindi dub':'Blender')+'</a>'
}

function links(id){
 if(series.has(id))return episodeLinks(id);if(!external.has(id))return files[id]||''
 const {url,options}=external.get(id)
 const source=new URL(url).href+'#links'
 return `<div class="files external"><small>CINESUBZ DOWNLOADS</small>${options.length?`<p lang="si">ගුණාත්මකභාවය තෝරන්න. අදාළ CineSubz පිටුව වෙනම විවෘත වේ.</p>${options.map(([row,link,label])=>`<a class="quality" href="${link}" target="_blank" rel="nofollow noopener noreferrer">↓ ${label}</a>`).join('')}<footer><a href="${source}" target="_blank" rel="noopener noreferrer">View all links on CineSubz</a></footer>`:`<p lang="si">ලබාගත හැකි ගොනු සහ වීඩියෝ ගුණාත්මකභාවය CineSubz පිටුවෙන් බලන්න.</p><a class="catalog-link" target="_blank" rel="noopener noreferrer" href="${source}">View downloads on CineSubz</a>`}</div>`
}
let downloads=false,list=false,saved=new Set(JSON.parse(localStorage.getItem('reelList')||'[]')),current
for(const m of movies){
 const info=metadata[m[0]]||{}
 if(!m[3])m[3]=languageOf(info)
 if(m[4]==='Unclassified'&&info.genre)m[4]=info.genre
}
if(q)filters.forEach((el,i)=>{
let opts=[...new Set(movies.flatMap(m=>String(m[[3,4,2][i]]).split(', ')))].filter(Boolean).sort()
if(i===2)opts.reverse()
el.add(new Option(['All Languages','All Genres','All Years'][i],''))
opts.forEach(x=>el.add(new Option(x,x)));el.onchange=resetPage
})
function pin(id,large=false){
let on=saved.has(id),title=on?'Remove from My List':'Add to My List'
return '<button aria-label="'+title+'" title="'+title+'" class="'+(large?'save':'pin')+(on?' active':'')+'" onclick="toggle('+id+')"><svg viewBox="0 0 24 24" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="2"><path d="M5 4Q5 2 7 2H17Q19 2 19 4V21L12 16L5 21Z"/></svg>'+(large?(on?'Saved':'My List'):'')+'</button>'}
function toggle(id){
 saved.has(id)?saved.delete(id):saved.add(id)
 localStorage.setItem('reelList',JSON.stringify([...saved]))
 if(q)render()
 else $('bookmark').innerHTML=pin(id,true)
}
function pageURL(id){return 'movie.html?id='+id}
function show(id){location.assign(pageURL(id))}
const matchingIds={0:86596,1:5109,2:148222,3:93175,4:86594,5:11027,6:5995,7:81701,8:83603,10:34619,11:76999}
function destination(id){
 if(id===9)return ['Netflix','https://www.netflix.com/lk/title/60023642']
 const source=external.get(matchingIds[id]??id)
 if(!source)return null
 const url=new URL(source.url)
 if(url.protocol!=='https:'||url.hostname!=='cinesubz.lk'||!url.pathname.startsWith('/movies/'))return null
 url.hash='playeroptions'
 return ['CineSubz',url.href]
}
function playLink(id,compact=false){
 const target=destination(id)
 if(!target)return ''
 const [name,url]=target
 const note=name==='Netflix'?'Netflix සාමාජිකත්වයක් අවශ්‍ය විය හැක.':'CineSubz පිටුවේ CS Player හෝ Evo Player තිබේ නම් එකක් තෝරන්න.'
 return '<a class="playSource" href="'+url+'" target="_blank" rel="noopener noreferrer">▶ '+(compact?name:'Watch on '+name)+'</a>'+(compact?'':'<p class="playNote" lang="si">'+note+'</p>')
}
function watchCard(id){
 if(video[id])return '<button class="playSource" onclick="show('+id+')">▶ Play here</button>'
 return playLink(id,true)
}
const spotlight=[[0,'hero.jpg'],[7,'space.jpg'],[1,'gotham.jpg']]
let selectedFilm=0
function featureFilm(index){
 selectedFilm=index
 const [id,art]=spotlight[index]
 const [,title,year,,genre,description]=movies.find(m=>m[0]===id)
 const runtime=Number(metadata[id]?.runtime)
 const duration=runtime?'<span>'+Math.floor(runtime/60)+'h '+runtime%60+'m</span>':''
 $('hero').style.backgroundColor='#09090c'
 $('hero').style.cssText='--still:url('+art+'); display:'+($('hero').style.display||'flex')
 $('feature').innerHTML='<small>FEATURED MOVIE</small><h1>'+title+'</h1><div class="line">'+rating(id)+'<span>'+year+'</span>'+duration+'<span>'+genre+'</span></div><p lang="si">'+description+'</p><div class="actions"><a class="playSource" href="'+destination(id)[1]+'" target="_blank" rel="noopener noreferrer" title="Watch on CineSubz">▶ &nbsp;Watch Now</a><a class="details" href="'+pageURL(id)+'">More Info</a>'+pin(id,true).replace(/<\/svg>.*<\/button>/,'</svg></button>')+'</div>'
 $('slides').innerHTML=spotlight.map(([n,src],j)=>'<button aria-label="'+movies.find(m=>m[0]===n)[1]+'" aria-pressed="'+(index===j)+'" onclick="featureFilm('+j+')"><img src="'+src+'" alt=""></button>').join('')
}
function render(){
$('source').hidden=list||watch||tv
$('tv').classList.toggle('active',tv);$('watch').classList.toggle('active',watch)
$('grid').className=watch?'online':''; $('guide').hidden=!watch
$('lang').hidden=false
q.placeholder=tv?'Search TV series...':list?'Search my list...':'Search movies...'
let [l,g,y]=filters.map(el=>el.value),s=q.value.trim().toLowerCase()
$('hero').style.display=tv||watch||downloads||list||s||l||g||y?'none':'flex'
featureFilm(selectedFilm)
$('heading').textContent=tv?'TV Series':watch?'Watch Online':downloads?'Downloads':list?'My List':s?'Search Results':'All Movies'
$('mine').classList.toggle('active',list);$('all').classList.toggle('active',!list&&!downloads&&!tv&&!watch);$('downloads').classList.toggle('active',downloads)
const pool=movies.filter(([id])=>list?saved.has(id):tv?series.has(id):!series.has(id))
const choices=['','Action','Comedy','Drama','Thriller','Romance','Horror','Sci-Fi','Animation','Adventure','Fantasy','Crime','Family','Mystery','Unclassified']
if(g&&!choices.includes(g))choices.push(g)
const oldScroll=$('chips').scrollLeft
$('chips').innerHTML=choices.filter(x=>!x||pool.some(m=>m[4].split(', ').includes(x))).map(x=>'<button class="'+(x===g?'active':'')+'" data-category="'+x+'">'+(x||'All')+'</button>').join('')
$('chips').scrollLeft=oldScroll
let results=pool.filter(([id,t,date,language,genres])=>(!downloads||files[id]||external.has(id))&&(!list||saved.has(id))&&(!l||language===l)&&(!y||date==y)&&(!g||genres.split(', ').includes(g))&&cleanText(t).toLowerCase().includes(s))
if(watch)results.sort((a,b)=>Number(!!video[b[0]])-Number(!!video[a[0]]))
const count=Math.ceil(results.length/pageSize)
page=Math.min(page,count||1)
const start=(page-1)*pageSize
$('pages').hidden=count<=1
$('prev').disabled=page===1;$('next').disabled=page>=count
$('summary').textContent=results.length?(start+1)+'–'+Math.min(start+pageSize,results.length)+' of '+results.length.toLocaleString('en-US')+(tv?' series':list?' titles':watch?' films':' movies'):''
if($('num').options.length!==count)$('num').innerHTML=Array.from({length:count},(_,i)=>'<option>'+(i+1)+'</option>').join('')
$('num').value=page;$('total').textContent='of '+count
$('grid').innerHTML=results.slice(start,start+pageSize).map(([id,t,y,l])=>'<article><a class="titleLink" href="'+pageURL(id)+'"><img loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.className=&quot;missing&quot;;this.removeAttribute(&quot;src&quot;)" alt="ReelLK" src="'+(posters[id]||id+'.jpg')+'">'+'<b>'+t+'</b><div class="meta">'+[y,l].filter(Boolean).join(' • ')+'</div>'+rating(id)+'</a>'+pin(id)+(watch?watchCard(id):'')+'</article>').join('')
$('empty').hidden=!!results.length;$('empty').textContent=list&&!saved.size?'Use the bookmark on a movie to add it here.':'No movies found. Try another title or filter.'
}
if(q){
$('chips').onclick=e=>{const g=e.target.dataset.category;if(g!==undefined){$('genre').value=g;resetPage()}}
$('tv').onclick=()=>view('tv');$('watch').onclick=()=>view('watch')

function view(flag){tv=flag==='tv';watch=flag==='watch';downloads=flag==='downloads';list=flag===true;page=1;q.value='';filters.forEach(el=>el.value='');render()}
$('downloads').onclick=()=>view('downloads');$('all').onclick=()=>view(false);$('mine').onclick=()=>view(true);q.oninput=resetPage;render()

function resetPage(){page=1;render()}
function go(n){page=Math.max(n,1);render();$('heading').scrollIntoView({block:'start'})}
$('prev').onclick=()=>go(page-1)
$('next').onclick=()=>go(page+1)
$('num').onchange=e=>go(Number(e.target.value))

if(typeof window!=='undefined'){
 const state=history.state?.catalogue
 if(state){
  q.value=state.search;page=state.page;list=state.list;tv=state.tv;watch=state.watch;downloads=state.downloads
  selectedFilm=state.feature
  filters.forEach((f,i)=>f.value=state.filters[i]);render()
  requestAnimationFrame(()=>window.scrollTo(0,state.y))
 }
 window.addEventListener('pagehide',()=>history.replaceState({catalogue:{page,list,tv,watch,downloads,search:q.value,filters:filters.map(f=>f.value),y:window.scrollY,feature:selectedFilm}},''))
 window.addEventListener('pageshow',e=>{
  if(e.persisted){saved=new Set(JSON.parse(localStorage.getItem('reelList')||'[]'));render()}
 })
}
}
