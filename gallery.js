const $=s=>document.querySelector(s), keys=Object.keys(stores), modal=$('dialog')
const paths={search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6',heart:'M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13Z',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17',arrow:'M4 20L20 4M5 4h15v15',right:'M2 12h20m-8-8 8 8-8 8'}
const icon=(k,n=22)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const pic=(id,alt='',cls='')=>`<img class="${cls}" src="assets/${id}.webp" alt="${alt}">`
const floorName=f=>['Styl','Ruch','Przestrzeń'][f]
const subtitle=['Moda, uroda i dodatki','Sport, dźwięk i technologia','Dom, design i sztuka']
const main=$('main')
const rows=keys.flatMap(k=>[k,...(stores[k].products.length===3?[0,1,2].map(j=>k+'/'+j):[])])
const groupNames=['Marki','Produkty']
const details=[
 'Lekka sylwetka z kontrastową podeszwą w kolorze limonki.',
 'Grafitowa warstwa wierzchnia z kapturem i widocznym zamkiem.',
 'Kamizelka z kieszeniami na bidony po obu stronach klatki piersiowej.',
 'Grafitowa obudowa i wyraźnie zaznaczony moduł aparatów.',
 'Przezroczyste szkła w chłodnej, metalicznej oprawie.',
 'Niski profil i okrągłe oznaczenie miejsca na telefon.',
 'Szeroki pałąk i miękkie nauszniki w odcieniu palonej pomarańczy.',
 'Kompaktowa forma z ciemnym, plecionym wykończeniem.',
 'Dwie lekkie słuchawki i kieszonkowe etui ładujące.',
 'Długi łuk przenosi punkt światła nad fotel lub stolik.',
 'Zaokrąglone oparcie i faktura jasnej tkaniny bouclé.',
 'Falista krawędź podkreśla naturalne pory jasnego kamienia.',
 'Pierścień ciepłego światła wokół ciemnej tarczy.',
 'Kolorowe płaszczyzny szkła zmieniają barwę światła.',
 'Pozioma linia światła zawieszona na dwóch cienkich przewodach.',
 'Przezroczysta bryła załamuje światło jak zastygły bursztyn.',
 'Lustrzana powierzchnia zmienia kolory na załamaniach pętli.',
 'Zagięcia białej płaszczyzny tworzą rytm światła i cienia.'
]
let level=0,current='',layer='',query='',mapLevel=0,likes=[],noticeTimer
const shots={},positions={}
try{likes=JSON.parse(localStorage.klikSaved||'[]').filter(x=>rows.includes(x))}catch{}
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l')
const escapeHTML=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const lookup=id=>{
  const [key,j]=id.split('/'),s=stores[key],p=s?.products[j]
  return {s,p,j,name:p?.name||s?.name}
}
const titleCase=t=>t.charAt(0)+t.slice(1).toLowerCase()
const like=id=>`<button class="like" data-like="${id}" aria-label="Zapisz ${lookup(id).name}" aria-pressed="${likes.includes(id)}">${icon('heart',20)}</button>`
const price=p=>p.price.replace(' PLN',' zł')
const shotOf=id=>shots[id]||0
const address=(i,products=false)=>String(i+1)+(products?'/produkty':'')
const productMode=()=>current.endsWith('/produkty')
$('#find').innerHTML=icon('search',20)+'<span>Szukaj</span><kbd>/</kbd>'
$('#map').innerHTML=icon('map',18)+'Mapa'

function refresh(){
  $('#saved').innerHTML=icon('heart')+(likes.length?'<sup>'+likes.length+'</sup>':'')
  $('#saved').setAttribute('aria-label','Zapisane, '+likes.length)
  document.querySelectorAll('[data-like]').forEach(b=>{
    const id=b.dataset.like,on=likes.includes(id)
    b.setAttribute('aria-pressed',String(on))
    b.setAttribute('aria-label',(on?'Usuń z zapisanych · ':'Zapisz · ')+lookup(id).name)
  })
}
function toggle(id){
  const on=!likes.includes(id)
  likes=on?[id,...likes]:likes.filter(x=>x!==id)
  let message=(on?'Zapisano · ':'Usunięto · ')+lookup(id).name
  try{localStorage.klikSaved=JSON.stringify(likes)}catch{message+=' · tylko w tej sesji'}
  if(layer==='zapisane'){
    const index=[...modal.querySelectorAll('.like')].findIndex(x=>x.dataset.like===id)
    $('#panel').innerHTML=saved()
    const buttons=modal.querySelectorAll('.like')
    ;(buttons[Math.min(index,buttons.length-1)]||$('[data-close]')).focus()
  }
  refresh()
  clearTimeout(noticeTimer)
  $('#notice').textContent=message
  noticeTimer=setTimeout(()=>$('#notice').textContent='',1700)
}
function tile(id){
  const s=stores[id]
  return `<article class="tile"><a href="#${id}">${pic(id)}
    <div class="label"><span>${s.dept}</span><b>${s.name}</b></div>
    <i>${icon('arrow',18)}</i></a>${like(id)}</article>`
}
function productCard(id){
  const {s,p}=lookup(id)
  return `<article class="product"><a href="#${id}">
    <div class="cover">${pic(p.images[0])}</div>
    <small>${s.name} · ${titleCase(p.type)}</small><div class="line"><b>${p.name}</b><span>${price(p)}</span></div></a>${like(id)}</article>`
}
function gallery(){
  const f=floors[level],next=(level+1)%3,products=productMode()
  const items=f.stores.flatMap(k=>stores[k].products.length===3?[0,1,2].map(i=>k+'/'+i):[])
  return `<div class="intro floor${level+1}">
    <div class="heading"><small>Piętro ${f.number}</small><h1>${floorName(level)}<span>.</span></h1></div>
    <p>${subtitle[level]}</p>
    <div class="switch" aria-label="Widok piętra">${groupNames.map((name,i)=>`<a href="#${address(level,i)}" ${Number(products)===i?'aria-current="page"':''}>${name} <span>${i?items.length:f.stores.length}</span></a>`).join('')}</div>
  </div>
  ${products?'<div class="collection">'+items.map(productCard).join('')+'</div>':'<div class="mosaic">'+f.stores.map(tile).join('')+'</div>'}
  <a class="next" href="#${address(next,products)}">${pic('floor'+(next+1))}<div><small>Kolejne piętro · ${floors[next].number}</small><h2>${floorName(next)} →</h2></div></a>`
}
const floorLink=()=>{
  const listing=history.state?.listing&&current.includes('/')
  return `<a href="#${address(level,listing)}">← ${floorName(level)}${listing?' · Produkty':''}</a>`
}
function brand(s){
  const f=floors[level],n=f.stores.indexOf(s.id),full=s.products.length===3
  return `<div class="crumb">${floorLink()}<span>/</span>${s.name}<button data-map>${icon('map',16)} Lokal ${s.loc}</button></div>
  <div data-store="${s.id}" class="shop ${full?'':'solo'}">
    <div class="photo">${pic(s.id,s.name)}</div>
    <div class="info"><small>${s.dept}</small><h1>${s.name}</h1><p>${s.title}</p>${like(s.id)}</div>
  </div>
  ${full?`<h2>${s.exhibition?'Wystawa':'Kolekcja'} <sup>03</sup></h2><div class="collection">${s.products.map((_,j)=>productCard(s.id+'/'+j)).join('')}</div>`:''}
  <div class="line section"><h2>Na tym piętrze</h2><a href="#${level+1}">Wszystkie marki →</a></div>
  <div class="near">${[1,2,3].map(d=>tile(f.stores[(n+d)%10])).join('')}</div>`
}
function thumbs(p){
  return p.images.length<2?'':`<div class="thumbs">${p.images.map((v,i)=>`<button data-image="${i}" aria-pressed="${i===shotOf(current)}" aria-label="Ujęcie ${i+1} z ${p.images.length}">${pic(v)}</button>`).join('')}</div>`
}
function item(s,j){
  const p=s.products[j],index=Number(p.images[0].replace('collection',''))
  return `<div class="crumb">${floorLink()}<span>/</span><a href="#${s.id}">${s.name}</a><span>/</span>${titleCase(p.type)}</div>
  <div class="item"><div class="photos">
    <div class="photo">${pic(p.images[shotOf(current)],p.name)}</div>
    ${thumbs(p)}</div>
    <div class="info"><small>${s.name} · ${p.type}</small><h1>${p.name}</h1><h3>${s.exhibition?'Rok '+p.price:price(p)}</h3>
    <p>${p.description||details[index]}</p>${like(s.id+'/'+j)}
    <a class="under" href="#${s.id}">Zobacz całą ${s.exhibition?'wystawę':'kolekcję'} →</a></div>
  </div>
  <h2>Więcej od ${s.name}</h2><div class="collection">${[1,2].map(n=>productCard(s.id+'/'+((+j+n)%3))).join('')}</div>`
}
const aliases={aera:'buty obuwie sneakersy klapki',runn:'sport',luma:'uroda',mono:'okulary przeciwsłoneczne',kin:'pierścionki',veya:'torebka torba',sillage:'perfumy',clay:'wazon',noon:'lampy lampa',neon:'pad kontroler gry',orbit:'zegarek',moss:'monstera',still:'fotel',field:'namiot',habit:'karafka szklanki',kinetic:'rower'}
function matches(id,words){
  const {s,p}=lookup(id)
  const base=[s.name,s.dept,s.category,p?.name,p?.type,p?.description,p?'':aliases[s.id],
    s.id==='aera'||p?.type==='Buty do biegania'?'buty obuwie':'',
    p?.type==='Smartfon'?'telefon':'',p?.type==='TORBA'?'torebka':'',p?.type==='Kinkiet'?'lampa':'',p?.type==='Fotel'?'meble':'']
  const hay=plain(base.join(' '))
  return words.every(w=>hay.includes(w))
}
function results(ids,removable=false){
  return ids.map(id=>{
    const {s,p,name}=lookup(id)
    return `<div class="resultLine"><a class="result" href="#${id}">${pic(p?p.images[0]:s.id)}<div><b>${name}</b><span>${p?s.name+' · '+price(p):s.dept+' · Piętro '+floors[s.floor].number}</span></div>${icon('arrow',16)}</a>${removable?like(id):''}</div>`
  }).join('')
}
function searchResults(){
  const words=plain(query).trim().split(/\s+/)
  const ids=rows.filter(id=>matches(id,words))
  if(!ids.length)return '<p>Brak wyników. Spróbuj np. „buty” albo „lampa”.</p><button class="reset" data-reset>Wyczyść wyszukiwanie</button>'
  return groupNames.map((name,i)=>{
    const matches=ids.filter(id=>Number(id.includes('/'))===i)
    return matches.length?`<h3>${name} · ${matches.length}</h3>${results(matches)}`:''
  }).join('')
}
const saved=()=>likes.length?results(likes,true):'<p>Użyj serca przy marce lub produkcie. Zapisane pozycje znajdziesz tutaj na tym urządzeniu.</p>'
function floorMap(){
  const f=floors[mapLevel],here=current.split('/')[0]
  return `<div class="mapTabs">${floors.map((v,i)=>`<button data-floor="${i}" aria-pressed="${i===mapLevel}">${v.number} ${floorName(i)}</button>`).join('')}</div>
  <a class="map" href="#${mapLevel+1}">${pic('floor'+(mapLevel+1))}<div><small>Piętro ${f.number}</small><h2>${floorName(mapLevel)}</h2>${subtitle[mapLevel]}</div>${icon('arrow',18)}</a>
  <div class="shops">${f.stores.map((k,i)=>`<a href="#${k}" ${k===here?'aria-current="location"':''}><span>${k===here?'Tu jesteś':stores[k].loc}</span><b>${stores[k].name}</b><div>${stores[k].dept}</div></a>${i===4?'<div class="aisle">← Aleja główna →</div>':''}`).join('')}</div>
  `
}
function adjustShot(step){
  const {p}=lookup(current)
  if(!p||p.images.length<2)return
  const i=shots[current]=(step+p.images.length)%p.images.length
  $('.item .photo img').src='assets/'+p.images[i]+'.webp'
  document.querySelectorAll('[data-image]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.image===i))
}
function showPanel(){
  let title='',html=''
  if(layer==='mapa'){
    title='Mapa galerii'
    html=floorMap()
  }else if(layer==='szukaj'){
    title='Szukaj w galerii'
    html=`<div class="searchBox">${icon('search')}<input type="search" aria-label="Marka, kategoria lub produkt" placeholder="Marka, kategoria lub produkt" value="${escapeHTML(query)}"></div><div id="hits" aria-live="polite">${searchResults()}</div>`
  }else if(layer==='zapisane'){
    title='Zapisane'
    html=saved()
  }else return
  modal.className=layer
  $('#heading').textContent=title
  $('#panel').innerHTML=html
  modal.showModal()
  if(layer==='szukaj'){
    $('input').focus({preventScroll:true})
    $('input').oninput=e=>{
      query=e.target.value
      $('#hits').innerHTML=searchResults()
      modal.scrollTop=0
    }
  }
  modal.scrollTop=history.state?.dy||0
}
function page(){
  const [id,j]=current.split('/'),s=keys.includes(id)?stores[id]:null
  level=s?s.floor:Number(id)-1
  $('#tabs').innerHTML=floors.map((f,i)=>`<a href="#${address(i,productMode())}" ${i===level?'class="active" aria-current="location"':''}><span>${f.number}</span>${floorName(i)}</a>`).join('')
  main.innerHTML=s?j!==undefined?item(s,j):brand(s):gallery()
  document.title=(lookup(current).name||floorName(level)+(productMode()?' · Produkty':''))+' — Galeria Klik'
}
function route(){
  const [raw,overlay]=location.hash.slice(1).split('~')
  const id=rows.includes(raw)||/^[123](\/produkty)?$/.test(raw)?raw:'1'
  const previous=current
  if(current!==id||!main.children.length){
    current=id
    page()
    if(previous)main.focus({preventScroll:true})
  }
  if(modal.open)modal.close()
  layer=['mapa','szukaj','zapisane'].includes(overlay)?overlay:''
  if(history.state?.q!=null)query=history.state.q
  mapLevel=history.state?.mapLevel??level
  if(layer)showPanel()
  if(!layer&&previous!==current&&previous){
    const from=[...main.querySelectorAll('a')].find(a=>a.hash==='#'+previous)
    if(from&&(history.state?.y||previous.includes('/')))from.focus({preventScroll:true})
  }
  refresh()
  scrollTo(0,history.state?.y??positions[current]??0)
}
history.scrollRestoration='manual'
function navigate(target){
  if(target===current&&!layer){scrollTo(0,0);return}
  const [id,overlay]=target.split('~')
  positions[current]=scrollY
  history.replaceState({...history.state,y:scrollY,q:query,mapLevel,dy:modal.scrollTop},'')
  const parent=current.includes('/')?current.split('/')[0]:''
  const restore=parent===id||(!/^\d/.test(current)&&id===address(level,id.endsWith('/produkty')))
  const y=overlay?scrollY:restore?positions[id]||0:0
  const listing=productMode()||(history.state?.listing&&current.includes('/'))
  history.pushState({y,listing,overlay:!!overlay,mapLevel:level,q:query},'','#'+target)
  route()
}
function closePanel(){
  if(history.state?.overlay)history.back()
  else{history.replaceState({y:scrollY},'','#'+current);route()}
}
modal.oncancel=e=>{e.preventDefault();closePanel()}
$('#find').onclick=()=>navigate(current+'~szukaj')
$('#saved').onclick=()=>navigate(current+'~zapisane')
$('#map').onclick=()=>navigate(current+'~mapa')
document.onclick=e=>{
  const target=e.target.closest('button,a')
  if(!target){
    if(e.target===modal){
      const r=modal.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()
    }
    return
  }
  const d=target.dataset
  if(target.hash&&target.hash==='#'+current&&layer){e.preventDefault();closePanel();return}
  if(target.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault()
    if(target.classList.contains('skip'))main.focus()
    else navigate(target.hash.slice(1))
  }else if(d.like)toggle(d.like)
  else if(d.image!=null)adjustShot(+d.image)
  else if(d.floor!=null){
    mapLevel=+d.floor
    $('#panel').innerHTML=floorMap()
    modal.scrollTop=0
    $('[data-floor="'+mapLevel+'"]').focus({preventScroll:true})
  }else if(d.map!=null)navigate(current+'~mapa')
  else if(d.close!=null)closePanel()
  else if(d.reset!=null){$('input').value='';$('input').dispatchEvent(new Event('input'));$('input').focus()}
}
let start
document.addEventListener('touchstart',e=>{
  start=e.touches.length===1&&e.touches[0].clientX>26&&e.touches[0].clientX<innerWidth-26?e.touches[0]:null
},{passive:true})
function step(dir){
  if(!layer&&$('.item'))adjustShot(shotOf(current)+dir)
  else if(!layer&&$('.intro'))navigate(address((level+dir+3)%3,productMode()))
}
document.addEventListener('touchend',e=>{
  if(!start)return
  const end=e.changedTouches[0],x=end.clientX-start.clientX
  if(Math.abs(x)>75&&Math.abs(end.clientY-start.clientY)<40)step(x<0?1:-1)
  start=null
},{passive:true})
document.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return
  if(e.key==='/'&&!layer){e.preventDefault();$('#find').click()}
  if(['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1)
  if(e.key==='Escape'&&!layer&&!$('.intro'))navigate(current.includes('/')?current.split('/')[0]:String(level+1))
}
window.onpopstate=route
route()
