const floors = [
  { number: '01', name: 'STYL', subtitle: '10 MAREK / MODA / BEAUTY', stores: ['north', 'luma', 'aera', 'morrow', 'veya', 'nude-lab', 'atelier-17', 'mono', 'sillage', 'kin'] },
  { number: '02', name: 'RUCH', subtitle: '10 MAREK / SPORT / TECH', stores: ['runn', 'volt', 'sono', 'stride', 'orbit', 'pulse', 'kinetic', 'field', 'core', 'neon'] },
  { number: '03', name: 'PRZESTRZEŃ', subtitle: '10 MAREK / DOM / SZTUKA', stores: ['forma', 'glow', 'soft-objects', 'still', 'clay', 'moss', 'frame', 'grain', 'habit', 'noon'] }
];

const stores = {
  north: {
    name: 'NORTH', category: 'FASHION', size: 'large', banner: 'assets/banners/north.png',
    line: 'Geometry for a changing city.', accent: '#2457ff', tone: 'dark',
    products: [
      product('ARC JACKET 02', 'KURTKA UNISEX', '890 PLN', 'Lekka kurtka o geometrycznej konstrukcji, wysokim kołnierzu i regulowanej sylwetce.', 'north/arc-jacket-02', ['main', 'detail', 'back']),
      product('FOLD BAG 01', 'TORBA', '460 PLN', 'Modułowa torba miejska z ukrytymi kieszeniami i regulowanym paskiem.', 'north/fold-bag-01', ['main', 'detail', 'back']),
      product('LAYER COAT 04', 'PŁASZCZ UNISEX', '1 190 PLN', 'Długi płaszcz z asymetrycznym zapięciem i odpinaną warstwą wewnętrzną.', 'north/layer-coat-04', ['main', 'detail', 'back'])
    ]
  },
  luma: {
    name: 'LUMA', category: 'BEAUTY', size: 'small', banner: 'assets/banners/luma.png',
    line: 'Light, scent and quiet rituals.', accent: '#b56a33', tone: 'dark',
    products: [
      product('SCENT 04 — AFTER RAIN', 'PERFUMY / 50 ML', '340 PLN', 'Mineralny zapach mokrego kamienia, cedru i chłodnego powietrza.', 'luma/scent-04-after-rain', ['main', 'detail', 'side']),
      product('LIGHT SERUM', 'SERUM / 30 ML', '220 PLN', 'Lekkie serum nadające skórze naturalny, szklany blask.', 'luma/light-serum', ['main', 'detail', 'side']),
      product('SOFT CHROME', 'BALSAM DO UST', '110 PLN', 'Nawilżający balsam pozostawiający delikatne, metaliczne wykończenie.', 'luma/soft-chrome', ['main', 'detail', 'side'])
    ]
  },
  aera: {
    name: 'AERA', category: 'FOOTWEAR', size: 'small', banner: 'assets/banners/aera.png',
    line: 'Made to feel weightless.', accent: '#d6ff3f', tone: 'light',
    products: [
      product('CLOUD 01', 'SNEAKERSY', '590 PLN', 'Ultralekkie sneakersy z miękką, warstwową podeszwą.', 'aera/cloud-01', ['main', 'detail', 'back']),
      product('FLOW RUNNER', 'SNEAKERSY MIEJSKIE', '640 PLN', 'Elastyczny model łączący miejską sylwetkę z konstrukcją buta biegowego.', 'aera/flow-runner', ['main', 'detail', 'back']),
      product('AIR SLIDE', 'KLAPKI', '260 PLN', 'Miękkie klapki wykonane z jednego formowanego elementu.', 'aera/air-slide', ['main', 'detail', 'back'])
    ]
  },
  runn: { name: 'RUNN', category: 'SPORT', size: 'large', banner: 'assets/banners/runn.png', line: 'There is no finish line.', accent: '#caff28', tone: 'dark', products: demoProducts(['FLUX 06', 'PACE SHELL', 'MOTION KIT'], ['620 PLN', '740 PLN', '390 PLN']) },
  volt: { name: 'VOLT', category: 'TECHNOLOGY', size: 'small', banner: 'assets/banners/volt.png', line: 'Technology with less noise.', accent: '#caff28', tone: 'dark', products: demoProducts(['SIGNAL MINI', 'FRAME ONE', 'CHARGE TILE'], ['2 499 PLN', '1 299 PLN', '290 PLN']) },
  sono: { name: 'SONO', category: 'AUDIO', size: 'small', banner: 'assets/banners/sono.png', line: 'Hear the space between.', accent: '#e85f2a', tone: 'dark', products: demoProducts(['WAVE 01', 'ECHO POD', 'LINE BUDS'], ['890 PLN', '540 PLN', '420 PLN']) },
  forma: { name: 'FORMA', category: 'INTERIOR', size: 'large', banner: 'assets/banners/forma.png', line: 'Objects for slower living.', accent: '#c39d7b', tone: 'dark', products: demoProducts(['ARC LAMP', 'SOFT CHAIR', 'STONE TRAY'], ['780 PLN', '1 690 PLN', '320 PLN']) },
  glow: { name: 'GLOW', category: 'LIGHTING', size: 'small', banner: 'assets/banners/glow.png', line: 'Shape the atmosphere.', accent: '#6757ff', tone: 'dark', products: demoProducts(['HALO 02', 'COLOR BLOCK', 'LINE 120'], ['690 PLN', '540 PLN', '980 PLN']) },
  'soft-objects': { name: 'SOFT OBJECTS', category: 'EXHIBITION', size: 'small', banner: 'assets/banners/soft-objects.png', line: 'Digital forms that almost remember touch.', accent: '#ff651f', tone: 'dark', exhibition: true, products: demoProducts(['FORM NO. 12', 'SYNTHETIC MEMORY', 'FOLDED LIGHT'], ['2026', '2026', '2025']) }
};

const crowdStores = [
  ['morrow', 'MORROW', 'TAILORING', 'Quiet structure for every day.', 'north.png', '#e8ff45'],
  ['veya', 'VEYA', 'ACCESSORIES', 'Small objects, strong gestures.', 'aera.png', '#ff7657'],
  ['nude-lab', 'NUDE LAB', 'SKINCARE', 'Essential formulas. Nothing more.', 'luma.png', '#e0b894'],
  ['atelier-17', 'ATELIER 17', 'FASHION', 'Limited forms made locally.', 'forma.png', '#8ea7ff'],
  ['mono', 'MONO', 'EYEWEAR', 'One line. Many perspectives.', 'volt.png', '#f1efdf'],
  ['sillage', 'SILLAGE', 'FRAGRANCE', 'A memory left in the air.', 'luma.png', '#c993ff'],
  ['kin', 'KIN', 'JEWELLERY', 'Objects kept close.', 'glow.png', '#ffe168'],
  ['stride', 'STRIDE', 'RUNNING', 'Built for the next kilometre.', 'runn.png', '#caff28'],
  ['orbit', 'ORBIT', 'WEARABLES', 'Technology moving with you.', 'volt.png', '#6fe7ff'],
  ['pulse', 'PULSE', 'FITNESS', 'Find your natural rhythm.', 'sono.png', '#ff5d45'],
  ['kinetic', 'KINETIC', 'CYCLING', 'City speed, precise control.', 'runn.png', '#ffe234'],
  ['field', 'FIELD', 'OUTDOOR', 'Equipment for open space.', 'north.png', '#90db72'],
  ['core', 'CORE', 'TRAINING', 'Only what performance needs.', 'aera.png', '#ff904f'],
  ['neon', 'NEON', 'GAMING', 'Play beyond the frame.', 'glow.png', '#d26bff'],
  ['still', 'STILL', 'FURNITURE', 'Room for slower moments.', 'forma.png', '#c9aa8b'],
  ['clay', 'CLAY', 'CERAMICS', 'Made by hand, used every day.', 'luma.png', '#d6815b'],
  ['moss', 'MOSS', 'PLANTS', 'Living forms for urban rooms.', 'north.png', '#87bd68'],
  ['frame', 'FRAME', 'ART', 'New voices on familiar walls.', 'soft-objects.png', '#ff7043'],
  ['grain', 'GRAIN', 'WOODWORK', 'Natural material, clear function.', 'forma.png', '#c69462'],
  ['habit', 'HABIT', 'HOMEWARE', 'Useful things worth keeping.', 'aera.png', '#8bb8c7'],
  ['noon', 'NOON', 'LIGHTING', 'Daylight after dark.', 'glow.png', '#f6db54']
];

function product(name,type,price,description,stem,shots){
  return {name,type,price,description,images:shots.map((s,i)=>stem.replace('/','-')+(i?'-'+s:''))}
}
function demoProducts(names,prices){return names.map((name,i)=>({name,price:prices[i]}))}
crowdStores.forEach(([key,name,category,line,,accent])=>stores[key]={name,category,line,accent,products:[]})
const departments=[
 ['Moda miejska','Kosmetyki','Obuwie','Krawiectwo','Akcesoria','Pielęgnacja','Moda autorska','Okulary','Zapachy','Biżuteria'],
 ['Sport','Technologia','Audio','Bieganie','Smartwatche','Fitness','Kolarstwo','Outdoor','Trening','Gaming'],
 ['Wnętrza','Oświetlenie','Wystawa','Meble','Ceramika','Rośliny','Sztuka','Drewno','Szkło','Lampy']
]
const headlines=[
 ['Warstwy, które zmieniają sylwetkę.','Zapachy i codzienne rytuały.','Lekkość w każdym kroku.','Miękka linia ramion. Precyzyjny krój.','Czerwień zamknięta w jednej formie.','Lekkie formuły do codziennej pielęgnacji.','Kobalt, objętość i wyraziste cięcia.','Mocne oprawy, proste linie.','Ciepłe nuty w bursztynowym szkle.','Srebro o płynnych kształtach.'],
 ['Na trasę i poza nią.','Technologia w miejskim wydaniu.','Dźwięk blisko ciebie.','Kolejny kilometr w twoim tempie.','Rytm dnia na nadgarstku.','Siła w ruchu.','Od pierwszego podjazdu do ostatniego zakrętu.','Noc pod otwartym niebem.','Trening z wolnym ciężarem.','Kolor wchodzi do gry.'],
 ['Miękkie bryły i naturalne materiały.','Światło, które buduje przestrzeń.','Wystawa form cyfrowych.','Fotele, w których zostajesz na dłużej.','Ślady dłoni na wypalonej glinie.','Tropikalne liście w miejskim mieszkaniu.','Nowe spojrzenie na kolor.','Drewno od strony detalu.','Kobaltowe szkło na wspólny stół.','Ciepłe światło po zmroku.']
]
const types=['Buty do biegania','Kurtka biegowa','Kamizelka biegowa','Smartfon','Okulary inteligentne','Ładowarka indukcyjna','Słuchawki nauszne','Głośnik przenośny','Słuchawki bezprzewodowe','Lampa podłogowa','Fotel','Taca z trawertynu','Kinkiet','Lampa stołowa','Lampa wisząca','Rzeźba cyfrowa','Obiekt cyfrowy','Instalacja świetlna']
floors.forEach((f,i)=>f.stores.forEach((id,j)=>{
 const s=stores[id]
 Object.assign(s,{id,floor:i,loc:f.number+'.'+String(j+1).padStart(2,'0'),dept:departments[i][j],title:headlines[i][j]})
 if(i)s.products.forEach((p,k)=>{let ix=(i-1)*9+j*3+k;Object.assign(p,{images:['collection'+ix],type:types[ix]})})
 if(!s.products.length)s.products=[{name:s.dept,type:s.name,images:[id],price:'',description:s.title}]
}))
