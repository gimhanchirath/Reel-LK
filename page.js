function titleView([id,t,y,l,g,s,v]){
 const tv=series.has(id),m=metadata[id]||{}
 const poster=posters[id]||id+'.jpg'
 const trailer='https://www.youtube.com/'+(v?'watch?v='+v:'results?search_query='+encodeURIComponent(cleanText(t)+' '+y+' official trailer'))
 const provider='https://www.google.com/search?q='+encodeURIComponent(cleanText(t)+' '+y+' streaming providers Sri Lanka')
 const source=links(id)||links(matchingIds[id])
 const posterTag='<img referrerpolicy="no-referrer" src="'+poster+'" alt="" onerror="this.onerror=null;this.src=\'fallback.svg\'">'
 const tags=[y,l,g].filter(Boolean).join(' &nbsp; • &nbsp; ')
 const target=destination(id)
 const play=video[id]?'<a class="playSource" href="#play">▶ Play here</a>':tv?'<a class="playSource" href="#sources">Episodes</a>':target?'<a class="playSource" target="_blank" rel="noopener noreferrer" href="'+target[1]+'">▶ Watch on '+target[0]+'</a>':''
 const synopsis=s||m.overview
 return '<div class="cover">'+posterTag+'</div><div class="layout"><div class="portrait">'+posterTag+'</div>'+
 '<div class="headline"><small>'+(tv?'TV SERIES':'MOVIE')+'</small><h1>'+t+'</h1><div class="meta">'+tags+'</div>'+rating(id)+
 (m.runtime?'<span class="length">'+safeText(m.runtime)+' min</span>':'')+'</div>'+
 '<div class="intro">'+(synopsis?'<p>'+(s?s:safeText(synopsis))+'</p>':'')+
 '<div class="choices">'+play+'<a class="trailer" target="_blank" rel="noopener noreferrer" href="'+trailer+'">'+(v?'Watch Trailer':'Find Trailer')+'</a><div id="bookmark">'+pin(id,true)+'</div></div>'+
 '<a class="provider" target="_blank" rel="noopener noreferrer" href="'+provider+'">Find streaming services in Sri Lanka</a></div></div>'+
 (video[id]?'<div id="play">'+player(id)+playLink(id)+'</div>':'')+
 '<div class="columns"><div><h2>Details</h2>'+facts(id,!s)+'</div>'+
 (source?'<div id="sources"><h2>'+(tv?'Episodes':'Downloads')+'</h2>'+source+'</div>':'')+'</div>'
}
if(typeof window!=='undefined'){
 const raw=new URLSearchParams(location.search).get('id')
 const movie=movies.find(m=>String(m[0])===raw)
 if(movie){
  document.title=cleanText(movie[1])+' ('+movie[2]+') • ReelLK'
  $('titlePage').innerHTML=titleView(movie)
 }else{
  $('titlePage').innerHTML='<h1>Title unavailable</h1><a href="./">Browse ReelLK</a>'
  $('copy').hidden=true
 }
 if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){
  $('back').onclick=e=>{e.preventDefault();history.back()}
 }
 $('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('copy').textContent='Copied ✓';setTimeout(()=>$('copy').textContent='Copy link',2200)}
  catch{window.prompt('Copy this link',location.href)}
 }
}
