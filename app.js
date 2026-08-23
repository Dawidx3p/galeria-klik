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

crowdStores.forEach(([key, name, category, line, banner, accent]) => {
  stores[key] = {
    name, category, line, accent, size: 'small', tone: 'dark', placeholder: true,
    banner: 'assets/banners/store-placeholder.png', products: []
  };
});

function product(name, type, price, description, stem, shots) {
  return { name, type, price, description, images: shots.map((shot, i) => `assets/products/${stem}${i ? `-${shot}` : ''}.png`) };
}

function demoProducts(names, prices) {
  return names.map((name, i) => ({ name, type: 'COMING NEXT', price: prices[i], description: 'Materiały produktowe dla tej kolekcji pojawią się w kolejnym etapie.', images: [] }));
}

let floorIndex = 0;
let currentStore = null;
let currentProduct = null;
let touchStartX = 0;
let touchStartY = 0;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function renderFloors() {
  $('#floorTrack').innerHTML = floors.map((floor, index) => `
    <article class="floor" data-floor="${index}">
      <div class="floor-heading">
        <span>${floor.number} / ${floor.name}</span>
        <p>${floor.subtitle}</p>
      </div>
      ${floor.stores.map(key => storeCard(key)).join('')}
    </article>
  `).join('');
}

function storeCard(key) {
  const store = stores[key];
  if (store.placeholder) return `
    <div class="store-card placeholder-store" aria-label="Przestrzeń dla przyszłej marki" style="--banner:url('${store.banner}')">
      <div class="store-shade"></div>
      <div class="store-meta"><span>NOWA PRZESTRZEŃ</span><span>01 POLE</span></div>
      <div class="placeholder-mark" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="store-enter">WKRÓTCE</div>
    </div>`;
  return `
    <button class="store-card ${store.size}" data-store="${key}" aria-label="Wejdź do ${store.name}" style="--banner:url('${store.banner}');--accent:${store.accent}">
      <div class="store-shade"></div>
      <div class="store-meta"><span>${store.category}</span><span>${store.size === 'large' ? '02 POLA' : '01 POLE'}</span></div>
      <div class="store-title"><h2>${store.name}</h2><p>${store.line}</p></div>
      <div class="store-enter">WEJDŹ <b>↗</b></div>
    </button>`;
}

function setFloor(index, preservePosition = true) {
  const previousHeight = $$('.floor')[floorIndex]?.scrollHeight || 1;
  const progress = preservePosition ? window.scrollY / previousHeight : 0;
  floorIndex = ((index % floors.length) + floors.length) % floors.length;
  $('#floorTrack').style.transform = `translateX(-${floorIndex * (100 / floors.length)}%)`;
  $('#floorNumber').textContent = floors[floorIndex].number;
  $('#floorName').textContent = floors[floorIndex].name;
  $('#navFloorNumber').textContent = floors[floorIndex].number;
  const previous = (floorIndex - 1 + floors.length) % floors.length;
  const next = (floorIndex + 1) % floors.length;
  $('#previousFloor').textContent = floors[previous].number;
  $('#previousFloorName').textContent = floors[previous].name;
  $('#nextFloor').textContent = floors[next].number;
  $('#nextFloorName').textContent = floors[next].name;
  requestAnimationFrame(() => window.scrollTo({ top: progress * $$('.floor')[floorIndex].scrollHeight, behavior: 'auto' }));
  closeSheet();
}

function openStore(key) {
  const store = stores[key];
  if (!store || store.placeholder) return;
  currentStore = key;
  $('#brandContent').innerHTML = `
    <section class="brand-hero" style="--hero:url('${store.banner}');--accent:${store.accent}">
      <div class="brand-hero-copy"><span>${store.category} / CURATED NOW</span><h1>${store.name}</h1><p>${store.line}</p></div>
      <div class="down-cue">03 ${store.exhibition ? 'PRACE' : 'PRODUKTY'} ↓</div>
    </section>
    <section class="product-list" style="--accent:${store.accent}">
      <header><span>${store.exhibition ? 'WYSTAWA' : 'WYBRANE TERAZ'}</span><b>03</b></header>
      ${store.products.map((item, index) => productCard(item, index, store)).join('')}
    </section>`;
  showView('#brandView');
}

function productCard(item, index, store) {
  const hasImage = item.images.length > 0;
  return `
    <button class="product-card ${hasImage ? '' : 'placeholder'}" data-product="${index}" ${hasImage ? '' : 'data-demo-product'}>
      <div class="product-card-image" ${hasImage ? `style="background-image:url('${item.images[0]}')"` : `style="background-image:url('${store.banner}')"`}></div>
      <div class="product-card-copy"><span>${item.type}</span><h2>${item.name}</h2><p>${item.price}</p><b>${hasImage ? 'OBEJRZYJ' : 'WKRÓTCE'} ↗</b></div>
    </button>`;
}

function openProduct(index) {
  const store = stores[currentStore];
  const item = store.products[index];
  if (!item.images.length) { toast('ZDJĘCIA PRODUKTU POWSTANĄ W KOLEJNYM ETAPIE'); return; }
  currentProduct = index;
  $('#productContent').innerHTML = `
    <section class="product-composition" style="--accent:${store.accent}">
      <div class="composition-label"><span>${store.name}</span><b>DOTKNIJ ZDJĘCIA</b></div>
      <button class="composition-image side left" data-image-slot="1" aria-label="Pokaż drugie zdjęcie jako główne"><img src="${item.images[1]}" alt="${item.name} — detal"></button>
      <button class="composition-image main" data-image-slot="0" aria-label="Główne zdjęcie produktu"><img src="${item.images[0]}" alt="${item.name}"></button>
      <button class="composition-image side right" data-image-slot="2" aria-label="Pokaż trzecie zdjęcie jako główne"><img src="${item.images[2]}" alt="${item.name} — alternatywne ujęcie"></button>
      <div class="composition-count"><span id="imageCounter">01</span> / 03</div>
      <div class="composition-name" aria-hidden="true">${store.name}</div>
      <div class="composition-scroll">INFORMACJE ↓</div>
    </section>
    <section class="product-details" style="--accent:${store.accent}">
      <span>${store.name} / ${String(index + 1).padStart(3, '0')}</span>
      <h1>${item.name}</h1>
      <div class="product-price"><b>${item.price}</b><small>VAT INCLUDED</small></div>
      <p>${item.description}</p>
      <dl><div><dt>KATEGORIA</dt><dd>${item.type}</dd></div><div><dt>DOSTĘPNOŚĆ</dt><dd>U PARTNERA</dd></div></dl>
      <a href="#" data-shop-link>PRZEJDŹ DO SKLEPU <b>↗</b></a>
    </section>`;
  showView('#productView');
}

function swapProductImage(clicked) {
  if (clicked.classList.contains('main')) return;
  const main = $('.composition-image.main');
  const mainImage = main.querySelector('img');
  const clickedImage = clicked.querySelector('img');
  const mainSrc = mainImage.src;
  const mainAlt = mainImage.alt;
  const mainSlot = main.dataset.imageSlot;
  main.classList.add('swapping');
  clicked.classList.add('swapping');
  setTimeout(() => {
    mainImage.src = clickedImage.src;
    mainImage.alt = clickedImage.alt;
    main.dataset.imageSlot = clicked.dataset.imageSlot;
    clickedImage.src = mainSrc;
    clickedImage.alt = mainAlt;
    clicked.dataset.imageSlot = mainSlot;
    $('#imageCounter').textContent = String(Number(main.dataset.imageSlot) + 1).padStart(2, '0');
    main.classList.remove('swapping');
    clicked.classList.remove('swapping');
  }, 240);
}

function showView(id) {
  $$('.view').forEach(view => view.classList.remove('active'));
  $(id).classList.add('active');
  $('.bottom-nav').classList.toggle('hidden', id !== '#galleryView');
  window.scrollTo(0, 0);
}

function showSheet(type) {
  const content = $('#sheetContent');
  if (type === 'menu' || type === 'floors') content.innerHTML = `
    <div class="sheet-kicker">GALERIA KLIK / 3 PIĘTRA</div>
    <h2>Gdzie chcesz się znaleźć?</h2>
    <div class="floor-map">${floors.map((floor, i) => `
      <button class="floor-map-card ${i === floorIndex ? 'current' : ''}" data-floor-jump="${i}">
        <span class="floor-map-number">${floor.number}</span>
        <span class="floor-map-copy"><b>${floor.name}</b><small>${floor.stores.filter(key => !stores[key].placeholder).map(key => stores[key].name).join(' · ')}</small></span>
        <span class="floor-map-arrow">${i === floorIndex ? 'TU JESTEŚ' : '→'}</span>
      </button>`).join('')}</div>`;
  if (type === 'search') content.innerHTML = `<h2>Znajdź przestrzeń</h2><input id="searchInput" placeholder="Nazwa marki..." autocomplete="off"><div id="searchResults">${Object.entries(stores).filter(([, store]) => !store.placeholder).map(([key, store]) => `<button class="sheet-row" data-store-result="${key}"><span>${store.name}</span><small>${store.category}</small></button>`).join('')}</div>`;
  if (type === 'favorites') content.innerHTML = '<h2>Ulubione</h2><p>Zapisane przestrzenie i produkty pojawią się tutaj w kolejnym etapie.</p>';
  $('#sheet').classList.add('open');
  $('#sheet').setAttribute('aria-hidden', 'false');
  $('.menu-button').setAttribute('aria-expanded', 'true');
  setTimeout(() => $('#searchInput')?.focus(), 300);
}

function closeSheet() {
  $('#sheet').classList.remove('open');
  $('#sheet').setAttribute('aria-hidden', 'true');
  $('.menu-button').setAttribute('aria-expanded', 'false');
}
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1900); }

document.addEventListener('click', event => {
  const store = event.target.closest('[data-store]');
  if (store) openStore(store.dataset.store);
  const result = event.target.closest('[data-store-result]');
  if (result) { closeSheet(); openStore(result.dataset.storeResult); }
  const productButton = event.target.closest('[data-product]');
  if (productButton) openProduct(Number(productButton.dataset.product));
  const imageButton = event.target.closest('[data-image-slot]');
  if (imageButton) swapProductImage(imageButton);
  const floorButton = event.target.closest('[data-floor-jump]');
  if (floorButton) { showView('#galleryView'); setFloor(Number(floorButton.dataset.floorJump), false); }

  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'home') { showView('#galleryView'); setFloor(0, false); }
  if (action === 'previous-floor') setFloor(floorIndex - 1);
  if (action === 'next-floor') setFloor(floorIndex + 1);
  if (action === 'scroll-down') window.scrollBy({ top: Math.min(window.innerHeight * .28, 260), behavior: 'smooth' });
  if (action === 'back') showView('#galleryView');
  if (action === 'close-product') showView('#brandView');
  if (action === 'menu') {
    if ($('#sheet').classList.contains('open')) closeSheet();
    else showSheet('menu');
  }
  if (['floors', 'search', 'favorites'].includes(action)) showSheet(action);
  if (action === 'close-sheet') closeSheet();
  if (event.target.closest('[data-shop-link]')) { event.preventDefault(); toast('DEMO: TU OTWORZY SIĘ SKLEP PARTNERA'); }
});

document.addEventListener('input', event => {
  if (event.target.id !== 'searchInput') return;
  const query = event.target.value.toLowerCase();
  $$('[data-store-result]').forEach(row => row.hidden = !row.textContent.toLowerCase().includes(query));
});

document.addEventListener('touchstart', event => { touchStartX = event.touches[0].clientX; touchStartY = event.touches[0].clientY; }, { passive: true });
document.addEventListener('touchend', event => {
  if (!$('#galleryView').classList.contains('active')) return;
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.35) setFloor(floorIndex + (dx < 0 ? 1 : -1));
}, { passive: true });

document.addEventListener('keydown', event => {
  if ($('#galleryView').classList.contains('active') && event.key === 'ArrowRight') setFloor(floorIndex + 1);
  if ($('#galleryView').classList.contains('active') && event.key === 'ArrowLeft') setFloor(floorIndex - 1);
  if (event.key === 'Escape') {
    closeSheet();
    if ($('#productView').classList.contains('active')) showView('#brandView');
    else if ($('#brandView').classList.contains('active')) showView('#galleryView');
  }
});

renderFloors();
setFloor(0, false);
