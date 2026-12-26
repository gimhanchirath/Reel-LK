const fs=require('fs'),assert=require('node:assert/strict'),elements={}
global.document={getElementById:id=>elements[id]??={value:'',add(){},options:[],classList:{toggle(){}},style:{},showModal(){},scrollIntoView(){}}}
global.localStorage={getItem:()=>null,setItem(){}};global.Option=class{}
eval(['catalog','archive','tags','shows','metadata','details','movies','page'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')+`
assert.equal(new Set(movies.map(m=>m[0])).size,movies.length)
assert($('grid').innerHTML.includes(pageURL(imported[0][0])));assert(fs.existsSync('dist/movie.html'))
assert.equal(imported.length,archive.length+catalog.length)
assert.equal($('grid').innerHTML.match(/<article>/g).length,30)
for(const [index,[id,image]] of spotlight.entries()){
 featureFilm(index);assert(fs.existsSync('dist/'+image));assert($('feature').innerHTML.includes(movies.find(r=>r[0]===id)[1]));assert($('feature').innerHTML.includes(destination(id)[1]));assert($('slides').innerHTML.includes('aria-pressed="true"'));assert($('feature').innerHTML.includes('More Info'))
}
featureFilm(0)
view('tv');assert(shows.length>=600);assert.equal($('heading').textContent,'TV Series');assert($('grid').innerHTML.includes(shows[0][1]));assert(titleView(movies.find(m=>m[0]===shows[0][0])).includes('episodes-section'))

view('watch');assert.equal($('grid').innerHTML.match(/<article>/g).length,30)
let counts={}
for(const [id] of movies){
 if(series.has(id)){assert(!destination(id));continue}
 const provider=video[id]?'ReelLK':destination(id)[0]
 counts[provider]=(counts[provider]||0)+1
 assert(watchCard(id).includes(video[id]?'Play here':destination(id)[1]))
}
console.log(counts)
assert(titleView(movies.find(m=>m[0]===12)).includes('iframe'))
view('downloads')
go(2);assert.equal($('heading').textContent,'Downloads');assert($('grid').innerHTML.includes(imported[30][1]));assert(external.has(imported[30][0]))
go(Math.ceil((entries.length+1)/30));assert($('grid').innerHTML.includes('Sintel'))
for(const [id,t,y,l,g,url,pic,opt] of entries){
 const html=titleView(movies.find(m=>m[0]===id));assert(html.includes(new URL(url).href+'#playeroptions'));assert(html.includes(new URL(url).href+'#links'))
 for(const [,link] of opt)assert(html.includes(link))
}
for(const [id] of movies){
 const block=facts(id);assert(block.includes('IMDb'));assert(!block.includes('>undefined<'))
 if(metadata[id]?.votes)assert(block.includes('votes'))
}
view(false);q.value='Ramayana';resetPage();assert($('grid').innerHTML.includes('Ramayana'))
toggle(archive[0][0]);view(true);assert.equal($('grid').innerHTML.match(/<article>/g).length,1)
console.log('OK',entries.length,'external',movies.length,'total',archive.filter(r=>!r[4]).length,'missing images')
`)

for(const name of ['index','movie']){
 const html=fs.readFileSync('dist/'+name+'.html','utf8')
 for(const token of ['name="monetag"','https://5gvci.com/act/files/tag.min.js?z=12531483','https://uplcm.com/4/12531506','src="monetag.js"'])assert.equal(html.split(token).length,2)
}
const adTags=[]
const adContext={document:{body:{appendChild:t=>adTags.push(t)},createElement:()=>({dataset:{}}),querySelector:s=>adTags.find(t=>s.includes(t.dataset.zone))}}
for(let n=0;n<2;n++)require('vm').runInNewContext(fs.readFileSync('dist/monetag.js','utf8'),adContext)
assert.deepEqual(adTags.map(t=>t.dataset.zone),['12531480','12531491','12531494'])
console.log('Monetag markup and loader checks passed')
