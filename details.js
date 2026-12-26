const safeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const languages=new Intl.DisplayNames(['en'],{type:'language'})
function languageOf(m){
 return m.lang||(/^[a-z]{2}$/.test(m.original_language)?languages.of(m.original_language):'')
}
function rating(id){
 const m=metadata[id]||{}
 return '<span class="rating" title="'+(m.votes?'IMDb':'IMDb via CineSubz')+'"><strong>IMDb</strong> '+(m.score?'★ '+safeText(m.score):'—')+'</span>'
}
function facts(id,hideOverview=false){
 const m=metadata[id]||{},tv=series.has(id)
 const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>'
 const url=tv?series.get(id)[3]:external.get(matchingIds[id]??id)?.url
 const amount=x=>Number(x)>0?'$'+Number(x).toLocaleString('en-US'):''
 const date=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)?new Date(x+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}):''
 const entries=[
 ['Original title',m.original],['Original language',languageOf(m)],['Spoken languages',m.spoken_languages],
 ['Country',m.sourceCountry||m.production_countries],['Genre',m.genre||m.genres],
 [tv?'First aired':'Release date',date(m.first_air_date||m.release_date)],
 ['Series years',m.years],['Seasons',m.number_of_seasons],['Episodes',m.number_of_episodes],['Network',m.networks],
 ['Created by',m.created_by],['Director',m.director],['Writers',m.writer],['Cast',m.cast],['Music',m.music],['Cinematography',m.camera],
 ['Production',m.production_companies],['Budget',amount(m.budget)],['Box office',amount(m.revenue)],
 [tv?'CineSubz listing':'Video quality',m.quality],['Sinhala subtitles',m.subtitle],['CineSubz IMDb score',m.listingScore?m.listingScore+'/10':'']
 ].filter(r=>r[1])
 const minutes=Number(m.runtime||m.episode_run_time)
 const score=m.score?(m.votes?Number(m.votes).toLocaleString('en-US')+' votes':'via CineSubz'):'ලකුණු ලබාගත නොහැක'
 return '<section class="facts"><div class="scores">'+rating(id)+'<span>'+score+'</span>'+(minutes>0?'<span>'+minutes+' min'+(tv?' / episode':'')+'</span>':'')+'</div>'+
 (m.overview&&!hideOverview?'<p>'+safeText(m.overview)+'</p>':'')+
 '<dl>'+entries.map(([label,value])=>'<dt>'+label+'</dt><dd>'+safeText(value)+'</dd>').join('')+'</dl><div class="references">'+
 (/^tt\d+$/.test(m.tt)?link('https://www.imdb.com/title/'+m.tt+'/','IMDb'):'')+
 (/^\d+$/.test(m.id)?link('https://www.themoviedb.org/'+(tv?'tv/':'movie/')+m.id,'TMDB'):'')+
 (url?link(safeText(url),'CineSubz'):'')+'</div></section>'
}
