/* Tigrilo v2 working prototype: views, interactions and the guide notes layer. Product data comes from data.js (her live store). */
const P = n => '../img/products/' + n + '.webp';
const F = n => '../img/photos/' + n + '.jpg';
const W = (u, w = 700) => u + '?width=' + w;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const byId = Object.fromEntries(PRODS.map(x => [x.id, x]));
const colOf = h => COLS.find(c => c.h === h);
const piecesOf = p => PRODS.filter(x => x.p === p);
const tops = p => piecesOf(p).filter(x => x.kind === 'top');
const bots = p => piecesOf(p).filter(x => x.kind === 'bot');
const printsIn = list => [...new Set(list.map(x => x.p))];
const firstOf = p => tops(p)[0] || bots(p)[0] || piecesOf(p)[0];
const KIND = { top: 'Top', bot: 'Bottom', one: 'Entero', short: 'Short' };
const pname = x => x.kind === 'short' ? 'Short reversible ' + x.pn : KIND[x.kind] + ' ' + x.shape + ' ' + x.pn;
const soles = n => 'S/ ' + n;
const avail = (x, z) => !!(x.sizes.find(s => s[0] === z) || [])[1];
const firstAvail = x => (x.sizes.find(s => s[1]) || x.sizes[0])[0];
const swBg = p => `background-image:url(../img/swatches/${p}.webp);background-size:170%;background-position:50% 78%`;
/* editorial photo per print, picked by hand from her store photos (index into all photos of that print) */
const EDIT = { mara: 1, margarita: 6, kira: 1, azura: 1, sami: 4, kusi: 8, illari: 7, thalia: 3, leah: 1, amelia: 3, nahla: 6, tamarakene: 1, ninakene: 1, kaikene: 1, marini: 7, inti: 0, lola: 7, andi: 2, tita: 5, almendra: 1, lima: 3, usai: 4 };
const imgsOf = p => [...new Set(piecesOf(p).flatMap(x => x.img))];
const editorial = p => { const l = imgsOf(p); return l[EDIT[p]] || l[l.length - 1]; };
const SHOP = PRODS.filter(x => x.col !== 'hombre');

/* ---------------- notes per view ---------------- */
const NOTES = {
  inicio: [
    ['.hero', 'Portada', 'La portada que elegiste, con tus dos frases. Cada diapositiva puede ser un video. Primero carga la foto y luego el video, así la página no se pone lenta.'],
    ['.slide.on .play', 'Video', 'Mientras llegan tus videos, queda la foto con este botón. Tócalo para ver cómo se abre.'],
    ['.hdr nav', 'Menú', 'Menú corto: Bikinis, Colecciones, Historia y Tiendas. Colecciones abre la misma tienda filtrada, no una página aparte.'],
    ['.hdr .cur', 'País y moneda', 'La clienta cambia de país y moneda aquí. Lo marcaste como buenísimo y se queda.'],
    ['#homePrints', 'Lo nuevo', 'Cada estampado lleva directo a su ficha para comprar el set. Son tus productos reales de Hoja Nueva, tomados de tu tienda actual.'],
    ['#homeBuilder .stage', 'Arma tu bikini', 'Lo pediste en la portada. Es la misma herramienta que está dentro de la ficha. Por ahora usa las fotos flotando de Agua Dulce, que son las únicas que tenemos.'],
    ['.cols', 'Colecciones', 'Cada colección abre la tienda ya filtrada. Las anteriores siguen a la venta, como capítulos de tu atlas.'],
    ['.story .vid', 'Historia', 'Las artesanas como protagonistas, con un video en vez de la foto grande.'],
    ['.ig', 'Así lo usan', 'Tú eliges estas fotos y las subes desde Shopify, sin app. Que se actualice solo con tu Instagram queda para la segunda etapa.'],
    ['.press', 'Prensa y alianzas', 'Aquí van tus logos de prensa y alianzas. Pásanos los que tengas.'],
    ['.news form', 'Newsletter', 'Formulario de Shopify para suscribirse. Ya viene incluido.']
  ],
  bikinis: [
    ['.chead h1', 'Una sola tienda', 'Bikinis y Colecciones son la misma página. Bikinis muestra todo y cada colección muestra solo lo suyo, con su nombre y su frase arriba. En Shopify es una sola plantilla, así que no mantienes dos cosas.'],
    ['.ctabs', 'Colecciones', 'Tus colecciones reales, tomadas de tu tienda actual. Cambias de colección sin salir de la página.'],
    ['.pz', 'Pieza', 'Botones en vez de desplegable: Todo, Tops, Bottoms o Enteros.'],
    ['.szf', 'Tallas', 'Talla de top y talla de bottom por separado. Si usas M arriba y L abajo, eliges las dos y solo ves lo que hay en tus tallas. Sale de tu stock real.'],
    ['.grid .edit', 'Foto por estampado', 'Cada estampado empieza con una foto grande en modelo, como en Freja. Así se ven todos los bikinis puestos y no solo el primero. Tócala para ir al set.'],
    ['.grid .card .tile', 'Ficha y agregar rápido', 'Toca la foto para entrar a la ficha. Si pasas el mouse, sale otra foto y las tallas para agregar sin entrar. En celular es el botón +.'],
    ['.more .btn', 'Ver más', 'Se ven 12 piezas y luego «Ver más». La página carga rápido y el footer queda a la mano.']
  ],
  ficha: [
    ['.info h1', 'Ficha del set', 'Es la ficha que marcaste en tu página 7: top y bottom del mismo estampado en una sola página, cada uno con su talla, un total y un solo botón.'],
    ['.gal .seg', 'En modelo o producto', 'El botón de la opción B. «En modelo» muestra tus fotos. «Producto» muestra las dos piezas flotando y las cambias con las flechas. Es el Arma tu bikini dentro de la ficha, como pediste en tu página 4.'],
    ['.gal .thumbs', 'Fotos', 'Tus fotos reales de la tienda. Toca una para verla grande.'],
    ['.info .psw', 'Mismo estampado', 'Solo se combina el mismo estampado. Si cambias el círculo, cambian las dos piezas.'],
    ['.blk .pills', 'Forma', 'Cada pieza cambia de forma aquí o con las flechas de la foto de producto. Solo salen las formas que existen en ese estampado.'],
    ['.blk .szr', 'Tallas', 'Las tallas agotadas salen tachadas solas, según tu stock en Shopify.'],
    ['.blk .gl', 'Guía de tallas', 'Se abre en un panel al costado que no tapa toda la pantalla.'],
    ['.blk .hd input', 'Una sola pieza', 'Si quiere solo una pieza, desmarca la otra y el total se ajusta.'],
    ['.acc', 'Desplegables', 'Debajo del botón y con el mismo fondo. Son campos que llenas en Shopify y ahí mismo se traducen al inglés. Esto resuelve lo que te costaba personalizar.']
  ],
  carrito: [
    ['#cartBd .grp', 'El set junto', 'El set se ve junto. Se puede cambiar talla y cantidad aquí mismo.'],
    ['#cartBd .up', 'Complemento', 'Sugerimos un complemento, como te gustó. Aquí un short de la colección de hombre.'],
    ['#cartFt p', 'Envío', 'El envío lo calcula el checkout de Shopify con la dirección. No hace falta pedir distrito antes. Aquí solo avisamos.'],
    ['#cartFt .btn', 'Códigos', 'Los códigos de descuento van en el checkout. Ya vienen con Shopify.']
  ],
  historia: [
    ['.story .vid', 'Video', 'Aquí va un video de las artesanas en vez de la foto grande. Solo se carga si lo tocan.'],
    ['.strip', 'Fotos', 'Fotos de tu Instagram. Los nombres de cada artesana los confirmamos contigo.'],
    ['.snotes', 'Notas del estudio', 'Tus notas del estudio, como las de Escvdo. Es el blog de Shopify, sin costo extra. Los títulos son de ejemplo.']
  ],
  tiendas: [
    ['.stores', 'Tus tiendas', 'Una página simple con tus tiendas. Cuando sumes una, la agregas tú. No necesita app.'],
    ['.store .lnk', 'Mapa', 'Cada tienda abre Google Maps. Confírmanos direcciones y horarios.']
  ]
};

/* ---------------- state ---------------- */
const cart = [];
let route = 'inicio';
let notesOn = /notes=1/.test(location.search);
if (notesOn) document.body.classList.add('notes');

function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

/* ---------------- set builder (product page and home) ---------------- */
function builder(root, x, opts = {}) {
  const st = { p: x.p, t: null, b: null, size: {}, use: { t: true, b: true }, model: !opts.home, ph: 0 };
  const pick = (want) => {
    const T = tops(st.p), B = bots(st.p);
    st.t = (T.find(y => want && y.id === want.id) || T.find(y => st.t && y.shape === st.t.shape) || T[0]) || null;
    st.b = (B.find(y => want && y.id === want.id) || B.find(y => st.b && y.shape === st.b.shape) || B[0]) || null;
    st.use.t = !!st.t; st.use.b = !!st.b;
    if (st.t) st.size.t = firstAvail(st.t); if (st.b) st.size.b = firstAvail(st.b);
    st.ph = 0;
  };
  pick(x);
  const cycle = (k, d) => { const list = k === 't' ? tops(st.p) : bots(st.p), cur = st[k]; st[k] = list[(list.indexOf(cur) + d + list.length) % list.length]; st.size[k] = firstAvail(st[k]); };
  const prints = opts.home ? printsIn(PRODS.filter(y => y.cut)) : printsIn(PRODS.filter(y => y.col === x.col && (y.kind === 'top' || y.kind === 'bot')));
  const blk = k => {
    const y = st[k]; if (!y) return '';
    const list = k === 't' ? tops(st.p) : bots(st.p);
    return `<div class="blk ${st.use[k] ? '' : 'off'}" data-k="${k}">
      <div class="hd"><input type="checkbox" ${st.use[k] ? 'checked' : ''} data-use="${k}" aria-label="Incluir pieza"><b>${pname(y)}</b><span>${soles(y.price)}</span></div>
      <div class="bd"><div class="pills">${list.map(z => `<button class="${z === y ? 'on' : ''}" data-shape="${k}:${z.id}">${z.shape[0].toUpperCase() + z.shape.slice(1)}</button>`).join('')}</div>
      <div class="szr">${y.sizes.map(([z, a]) => `<button class="sz ${st.size[k] === z ? 'on' : ''} ${a ? '' : 'out'}" data-size="${k}:${z}">${z}</button>`).join('')}<a class="gl" data-act="guide" data-tab="${k}">Guía de tallas</a></div></div></div>`;
  };
  const piece = k => {
    const y = st[k]; if (!y) return '';
    const im = y.cut ? `<img class="${st.use[k] ? '' : 'off'}" src="${P(y.cut)}" alt="">` : `<div class="slot pslot">${pname(y)}<br>foto flotando · shooting del 10</div>`;
    return `<div class="pc"><button class="sa" data-cyc="${k}:-1" aria-label="Forma anterior">&#8249;</button>${im}<button class="sa" data-cyc="${k}:1" aria-label="Forma siguiente">&#8250;</button></div>`;
  };
  function draw() {
    const sel = [st.t, st.b].filter(Boolean);
    const photos = [...new Set(sel.flatMap(y => y.img))].slice(0, 6);
    const n = (st.use.t && st.t ? 1 : 0) + (st.use.b && st.b ? 1 : 0);
    const tot = (st.use.t && st.t ? st.t.price : 0) + (st.use.b && st.b ? st.b.price : 0);
    const c = colOf(x.col);
    root.innerHTML = `
      <div class="gal">
        <div class="stage ${st.model ? 'model' : ''}">
          <div class="seg"><button class="${st.model ? 'on' : ''}" data-model="1">En modelo</button><button class="${st.model ? '' : 'on'}" data-model="0">Producto</button></div>
          ${piece('t')}${piece('b')}
          <img class="mod" src="${W(photos[st.ph] || photos[0], 1100)}" alt="">
        </div>
        ${opts.home ? '' : `<div class="thumbs">${photos.map((f, i) => `<button class="${st.model && i === st.ph ? 'on' : ''}" data-ph="${i}"><img src="${W(f, 240)}" alt="" loading="lazy"></button>`).join('')}</div>`}
      </div>
      <div class="info">
        ${opts.home ? `<span class="cap">Arma tu bikini</span>` : `<span class="crumb"><a href="#bikinis">Bikinis</a> / <a href="#bikinis/${c.h}">${c.n}</a></span>`}
        <h1>${st.t ? st.t.pn : st.b.pn}</h1><p class="sub">${opts.home ? 'Elige el estampado, la forma y la talla de cada pieza.' : 'Colección ' + c.n + ' · ' + c.y}</p>
        <span class="cap">Estampado · ${(st.t || st.b).pn}</span>
        <div class="psw">${prints.map(p => `<button class="${p === st.p ? 'on' : ''}" data-print="${p}" title="${firstOf(p).pn}" style="${swBg(p)}"></button>`).join('')}</div>
        ${blk('t')}${blk('b')}
        <div class="tot"><span>Total (${n} ${n === 1 ? 'pieza' : 'piezas'})</span><b>${soles(tot)}</b></div>
        <button class="btn full" data-add>${n === 2 ? 'Agregar el set' : 'Agregar a la bolsa'}</button>
        ${opts.home ? `<a class="lnk tolink" href="#ficha/${(st.t || st.b).id}">Ver la ficha completa</a>` : `<div class="ship"><span>Envíos a todo el Perú</span><span>Hecho en Perú</span><span>Telas recicladas</span></div>
        <div class="acc">
          <details open><summary>Detalles</summary><p>${c.line}</p></details>
          <details><summary>Tela y composición</summary><p>Hecho con telas recicladas y confeccionado por mujeres en Perú.</p></details>
          <details><summary>Cuidado</summary><p>Lavar a mano en agua fría. Secar a la sombra.</p></details>
          <details><summary>Envíos y cambios</summary><p>Envíos a todo el Perú. Gratis en Lima.</p></details>
        </div>`}
      </div>`;
    layoutPins();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button,[data-act]'); if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.print) { st.p = d.print; pick(); return draw(); }
    if (d.shape) { const [k, id] = d.shape.split(':'); st[k] = byId[id]; st.size[k] = firstAvail(st[k]); return draw(); }
    if (d.size) { const [k, z] = d.size.split(':'); st.size[k] = z; return draw(); }
    if (d.cyc) { const [k, dir] = d.cyc.split(':'); cycle(k, +dir); return draw(); }
    if (d.model !== undefined) { st.model = d.model === '1'; return draw(); }
    if (d.ph !== undefined) { st.ph = +d.ph; st.model = true; return draw(); }
    if (b.hasAttribute('data-add')) {
      if (!(st.use.t && st.t) && !(st.use.b && st.b)) return toast('Elige al menos una pieza');
      const set = st.use.t && st.t && st.use.b && st.b ? 'Set ' + st.t.pn : '';
      if (st.use.t && st.t) addToCart(st.t, st.size.t, set);
      if (st.use.b && st.b) addToCart(st.b, st.size.b, set);
      openCart();
    }
  });
  root.addEventListener('change', e => { const u = e.target.dataset.use; if (u) { st.use[u] = e.target.checked; draw(); } });
  draw();
}

/* single product page: one-pieces and men's shorts */
function single(root, x) {
  const st = { size: firstAvail(x), ph: 0 };
  const c = colOf(x.col);
  const others = PRODS.filter(y => y.col === x.col && y.kind === x.kind);
  function draw() {
    root.innerHTML = `
      <div class="gal"><div class="stage model"><img class="mod" src="${W(x.img[st.ph], 1100)}" alt=""></div>
        <div class="thumbs">${x.img.map((f, i) => `<button class="${i === st.ph ? 'on' : ''}" data-ph="${i}"><img src="${W(f, 240)}" alt="" loading="lazy"></button>`).join('')}</div></div>
      <div class="info">
        <span class="crumb"><a href="#bikinis">Bikinis</a> / <a href="#bikinis/${c.h}">${c.n}</a></span>
        <h1>${x.pn}</h1><p class="sub">${pname(x)} · Colección ${c.n}</p>
        <span class="cap">Estampado · ${x.pn}</span>
        <div class="psw">${others.map(y => `<a class="${y === x ? 'on' : ''}" href="#ficha/${y.id}" title="${y.pn}" style="${swBg(y.p)}"></a>`).join('')}</div>
        <div class="blk"><div class="hd"><b>${pname(x)}</b><span>${soles(x.price)}</span></div>
          <div class="bd"><div class="szr">${x.sizes.map(([z, a]) => `<button class="sz ${st.size === z ? 'on' : ''} ${a ? '' : 'out'}" data-size="${z}">${z}</button>`).join('')}<a class="gl" data-act="guide" data-tab="t">Guía de tallas</a></div></div></div>
        <button class="btn full" data-add>Agregar a la bolsa</button>
        <div class="ship"><span>Envíos a todo el Perú</span><span>Hecho en Perú</span><span>Telas recicladas</span></div>
        <div class="acc"><details open><summary>Detalles</summary><p>${c.line}</p></details><details><summary>Tela y composición</summary><p>Hecho con telas recicladas.</p></details><details><summary>Envíos y cambios</summary><p>Envíos a todo el Perú. Gratis en Lima.</p></details></div>
      </div>`;
    layoutPins();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ph !== undefined) { st.ph = +b.dataset.ph; draw(); }
    if (b.dataset.size) { st.size = b.dataset.size; draw(); }
    if (b.hasAttribute('data-add')) { addToCart(x, st.size); openCart(); }
  });
  draw();
}

/* ---------------- cart ---------------- */
function addToCart(x, size, set = '') {
  const ex = cart.find(c => c.id === x.id && c.size === size);
  if (ex) ex.qty++; else cart.push({ id: x.id, size, qty: 1, set });
  renderCart();
}
const thumbOf = x => x.cut ? `<img class="ct" src="${P(x.cut)}" alt="">` : `<img class="cc" src="${W(x.img[0], 200)}" alt="">`;
function renderCart() {
  $('#cc').textContent = cart.reduce((a, c) => a + c.qty, 0);
  const bd = $('#cartBd'), ft = $('#cartFt');
  if (!cart.length) { bd.innerHTML = '<p class="empty">Tu bolsa está vacía.</p>'; ft.innerHTML = ''; return; }
  const groups = {}; cart.forEach((c, i) => { (groups[c.set || 'Piezas sueltas'] = groups[c.set || 'Piezas sueltas'] || []).push([c, i]); });
  const up = PRODS.find(y => y.kind === 'short' && !cart.some(c => c.id === y.id));
  bd.innerHTML = Object.entries(groups).map(([g, list]) => `<div class="grp">${g}</div>` + list.map(([c, i]) => { const x = byId[c.id]; return `
    <div class="cit"><div class="t">${thumbOf(x)}</div>
      <div><b>${pname(x)}</b>
        <select data-csize="${i}">${x.sizes.map(([z]) => `<option ${z === c.size ? 'selected' : ''}>${z}</option>`).join('')}</select><br>
        <span class="qty"><button data-q="${i}:-1">−</button><span>${c.qty}</span><button data-q="${i}:1">+</button></span>
        <a class="rm" data-rm="${i}">Quitar</a></div>
      <span>${soles(x.price * c.qty)}</span></div>`; }).join('')).join('') +
    (up ? `<div class="up"><img src="${W(up.img[0], 200)}" alt=""><p>${pname(up)}<small>Para ellos · ${soles(up.price)}</small></p><button data-up="${up.id}">Agregar</button></div>` : '');
  const sub = cart.reduce((a, c) => a + byId[c.id].price * c.qty, 0);
  ft.innerHTML = `<div class="l"><span>Subtotal</span><span>${soles(sub)}</span></div><div class="l t"><span>Total</span><span>${soles(sub)}</span></div>
    <p>Envío gratis en Lima. En otras ciudades se calcula con tu dirección al pagar.</p><button class="btn full" data-act="pay">Ir a pagar</button>`;
  layoutPins();
}
$('#cart').addEventListener('click', e => {
  const t = e.target.closest('[data-q],[data-rm],[data-up]'); if (!t) return;
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(':').map(Number); cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); }
  if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
  if (t.dataset.up) cart.push({ id: t.dataset.up, size: 'M', qty: 1, set: 'Para ellos' });
  renderCart();
});
$('#cart').addEventListener('change', e => { const i = e.target.dataset.csize; if (i !== undefined) { cart[+i].size = e.target.value; toast('Talla cambiada a ' + e.target.value); } });

/* ---------------- panels ---------------- */
function openSide(id) { $$('.side').forEach(s => s.classList.toggle('on', s.id === id)); $('#dim').classList.add('on'); setTimeout(layoutPins, 400); }
function closeSide() { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); if (route === 'carrito') go('ficha/' + SET_DEFAULT, true); setTimeout(layoutPins, 400); }
function openCart() { renderCart(); openSide('cart'); }
function guide(tab = 't') {
  const T = [['XS', '78 a 82', '66 a 70', '2'], ['S', '83 a 87', '71 a 75', '4'], ['M', '88 a 92', '76 a 80', '6'], ['L', '93 a 97', '81 a 85', '8'], ['XL', '98 a 102', '86 a 90', '10']];
  const B = [['XS', '60 a 64', '86 a 90', '2'], ['S', '65 a 69', '91 a 95', '4'], ['M', '70 a 74', '96 a 100', '6'], ['L', '75 a 79', '101 a 105', '8'], ['XL', '80 a 84', '106 a 110', '10']];
  const rows = tab === 't' ? T : B, h = tab === 't' ? ['Talla', 'Busto', 'Bajo busto', 'US'] : ['Talla', 'Cintura', 'Cadera', 'US'];
  $('#guideBd').innerHTML = `<div class="tabs"><button class="${tab === 't' ? 'on' : ''}" data-gtab="t">Tops</button><button class="${tab === 'b' ? 'on' : ''}" data-gtab="b">Bottoms</button><button data-gtab="t">Hombre</button></div>
    <p style="font-size:13px;color:#6b7a70;margin-bottom:10px">Medidas del cuerpo en centímetros.</p>
    <table class="sg"><tr>${h.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
    <div class="how"><svg viewBox="0 0 110 150" fill="none" stroke="#1f3a2c" stroke-width="1.2"><path d="M40 10c-4 8-4 16 0 22M70 10c4 8 4 16 0 22M36 34c-10 4-14 14-12 30l6 40h50l6-40c2-16-2-26-12-30"/><path d="M26 56h58" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M28 70h54" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M32 104l-2 40M78 104l2 40"/></svg>
    <p>${tab === 't' ? 'Mide el busto en la parte más llena y el bajo busto justo debajo, con la cinta paralela al piso.' : 'Mide la cintura en la parte más angosta y la cadera en la parte más ancha.'}</p></div>
    <p class="ex">Medidas de ejemplo. Van las tuyas.</p>`;
  openSide('guide');
}
$('#guide').addEventListener('click', e => { const t = e.target.closest('[data-gtab]'); if (t) guide(t.dataset.gtab); });
function video(poster) { $('#vposter').src = poster; $('#vmodal').classList.add('on'); }

/* ---------------- views ---------------- */
const SET_DEFAULT = 'kira-triangle-bikini-top-pre-order';
const NEW = printsIn(PRODS.filter(x => x.col === 'hoja-nueva'));
const VIEWS = {
  inicio() {
    return `
    <section class="hero" id="hero">
      <div class="slide on"><img src="${F('cantagallo-portrait')}" alt="">
        <div class="tx"><span class="cap">Tigrilo Swim · Perú</span><h1>Inspirado en los colores del Perú.</h1><p>Todos nuestros bikinis están hechos con materiales reciclados y confeccionados por mujeres en Perú.</p>
        <div class="bt"><a class="btn light" href="#bikinis">Ver bikinis</a><a class="btn line" href="#inicio/arma">Arma tu bikini</a></div></div>
        <button class="play" data-video="cantagallo-portrait"><i>&#9654;</i>Video de campaña</button></div>
      <div class="slide"><img src="${F('teal-boat')}" alt="">
        <div class="tx"><span class="cap">Hoja Nueva · 2025</span><h1>Inspirado en la Amazonía. <em>Diseñado para protegerla.</em></h1>
        <div class="bt"><a class="btn light" href="#bikinis/hoja-nueva">Comprar Hoja Nueva</a><a class="btn line" href="#inicio/arma">Arma tu bikini</a></div></div>
        <button class="play" data-video="teal-boat"><i>&#9654;</i>Video de campaña</button></div>
      <button class="arr l" data-slide="-1">&#8249;</button><button class="arr r" data-slide="1">&#8250;</button>
      <div class="dots"><button class="on" data-dot="0"></button><button data-dot="1"></button></div>
    </section>
    <div class="vals"><span>Telas recicladas</span><span>Producción ética</span><span>Liderado por mujeres</span><span>Detalles hechos a mano</span></div>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Lo nuevo · Hoja Nueva</h2><p>Compra el set por estampado.</p></div><a class="lnk" href="#bikinis/hoja-nueva">Ver la colección</a></div>
      <div class="prints" id="homePrints">${NEW.map(p => { const x = firstOf(p); return `<a class="pcard" href="#ficha/${x.id}"><div class="im"><img class="ph" src="${W(x.img[0], 700)}" alt=""><img class="cut" src="${W(x.img[1] || x.img[0], 700)}" alt=""></div><div class="ft"><i class="sw" style="${swBg(p)}"></i><div><b>${x.pn}</b><small>${piecesOf(p).length} piezas · desde ${soles(Math.min(...piecesOf(p).map(y => y.price)))}</small></div></div></a>`; }).join('')}</div>
    </div></section>
    <section class="sec off" id="arma"><div class="wrap">
      <div class="shead"><div><h2>Arma tu bikini</h2><p>El top y el bottom van por separado. Elige forma y talla de cada pieza.</p></div></div>
      <div class="bld" id="homeBuilder"></div>
    </div></section>
    <section class="cols">${[['hoja-nueva', 'kira'], ['butterfly', 'kusi'], ['agua-dulce', null], ['hombre', 'sundrift']].map(([h, p]) => `<a class="col" href="#bikinis/${h}"><img src="${p ? W(h === 'hombre' ? firstOf(p).img[0] : editorial(p), 800) : F('inti-umbrella')}" alt=""><span>${colOf(h).n}</span></a>`).join('')}</section>
    <section class="story">
      <div class="vid" data-video="art-2"><img src="${F('art-2')}" alt=""><span class="pl">&#9654;</span><span class="vl">Video · Artesanas Shipibo-Konibo</span></div>
      <div class="green"><span class="cap">Nuestra historia</span><div><h2>Sin ellas este sueño no sería posible.</h2><p>Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.</p><a class="btn light" href="#historia">Conocer la historia</a></div></div>
    </section>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Así lo usan</h2><p>@tigriloswim</p></div></div>
      <div class="ig">${['lola-couple', 'carusha-couple', 'green-beach', 'canoe', 'boat-shirt'].map(f => `<img src="${F(f)}" alt="">`).join('')}</div>
    </div></section>
    <section class="sec off" style="padding:50px 0"><div class="wrap">
      <p class="cap" style="text-align:center;margin-bottom:20px">Prensa y alianzas</p>
      <div class="press"><span>Logo</span><span>Logo</span><span>Logo</span><span>Logo</span><span>Logo</span></div>
    </div></section>
    <section class="sec"><div class="wrap news">
      <div><h2>Novedades de Tigrilo</h2><p style="color:#6b7a70">Colecciones nuevas e historias del estudio.</p></div>
      <form onsubmit="event.preventDefault();toast('Gracias. Así se vería la suscripción.')"><input placeholder="Tu correo"><button>Suscribirme</button></form>
    </div></section>`;
  },
  bikinis(arg) {
    const [h] = (arg || '').split('/');
    const c = colOf(h);
    return `
    <div class="wrap chead"><span class="crumb">${c ? '<a href="#bikinis">Bikinis</a> / Colecciones' : 'Tienda'}</span><h1>${c ? c.n : 'Bikinis'}</h1><p>${c ? c.line + ' · ' + c.y : 'Todas las colecciones, ordenadas por estampado.'}</p></div>
    <div class="wrap"><div class="ctabs"><a class="${c ? '' : 'on'}" href="#bikinis">Todas</a>${COLS.map(k => `<a class="${c === k ? 'on' : ''}" href="#bikinis/${k.h}">${k.n}</a>`).join('')}</div></div>
    <div class="bar"><div class="in" id="filt"></div></div>
    <div class="wrap" id="colBody"></div>`;
  },
  ficha() { return `<div class="wrap"><div class="pdp" id="pdp"></div></div>`; },
  historia() {
    return `
    <section class="story" style="min-height:680px">
      <div class="vid" data-video="art-2"><img src="${F('art-2')}" alt=""><span class="pl">&#9654;</span><span class="vl">Video · Artesanas Shipibo-Konibo</span></div>
      <div class="green"><span class="cap">Nuestra historia</span><div><h2>Sin ellas este sueño no sería posible.</h2><p>Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.</p></div><span></span></div>
    </section>
    <section class="sec"><div class="wrap">
      <div class="strip">${[['art-1', 'Kené · Pucallpa'], ['art-3', 'Bordado · Cantagallo'], ['art-jovita', 'Cantagallo'], ['carito-sucy', 'Carito y Sucy']].map(([f, t]) => `<figure><img src="${F(f)}" alt=""><figcaption>${t}</figcaption></figure>`).join('')}</div>
    </div></section>
    <div class="wrap"><div class="nums"><div><b>Kené</b><span>Diseño Shipibo-Konibo</span></div><div><b>1 ≈ 8</b><span>Botellas recicladas por bikini</span></div><div><b>Perú</b><span>Hecho con amor</span></div></div></div>
    <section class="sec"><div class="wrap found"><img src="${F('carito-boat')}" alt=""><div><span class="cap">Carito, fundadora</span><h2>La naturaleza inspira. Las artesanas le dan vida.</h2><p>Siempre soñé con crear una colección que combinara la biodiversidad del Perú, la conservación y el trabajo de artesanas peruanas.</p></div></div></section>
    <section class="sec off"><div class="wrap">
      <div class="shead"><div><h2>Notas del estudio</h2></div><a class="lnk">Ver todas</a></div>
      <div class="snotes">${[['ink', 'Alma', 'Pintado a mano con tinta natural de caoba.'], ['art-jovita', 'Kené con Jovita Maynas', 'Cómo nace un estampado en Pucallpa.'], ['amazon-green', 'Hoja Nueva', 'Cada traje de baño apoya la rehabilitación de felinos silvestres.']].map(([f, t, d]) => `<article class="note"><img src="${F(f)}" alt=""><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
    </div></section>`;
  },
  tiendas() {
    const S = [['The Showroom', 'Miraflores, Lima'], ['Casa Lerner', 'Lima'], ['Astral Point', 'Punta Hermosa'], ['JW Marriott Lima', 'Miraflores, Lima'], ['Atlas', 'Westfield UTC, San Diego']];
    return `
    <div class="wrap chead"><span class="crumb">Tigrilo</span><h1>Dónde encontrarnos</h1><p>Tiendas donde puedes ver y probarte Tigrilo.</p></div>
    <section class="sec" style="padding-top:36px"><div class="wrap"><div class="stores">${S.map(([n, c]) => `<div class="store"><span class="cap">${c.includes('San Diego') ? 'Estados Unidos' : 'Perú'}</span><b>${n}</b><span>${c}</span><a class="lnk" href="https://www.google.com/maps/search/${encodeURIComponent(n + ' ' + c)}" target="_blank" rel="noopener">Ver en Google Maps</a></div>`).join('')}</div></div></section>`;
  }
};

function card(x) {
  return `<div class="card" data-id="${x.id}"><a class="tile" href="#ficha/${x.id}"><img class="a" src="${W(x.img[0])}" alt="" loading="lazy"><img class="b" src="${W(x.img[1] || x.img[0])}" alt="" loading="lazy">
    <div class="qa"><small>Agregar rápido</small><div class="szs">${x.sizes.map(([z, a]) => `<button class="${a ? '' : 'out'}" data-quick="${x.id}:${z}">${z}</button>`).join('')}</div></div>
    <button class="plus" data-plus="${x.id}" aria-label="Agregar">+</button></a>
    <h3><a href="#ficha/${x.id}">${pname(x)}</a></h3><div class="pr">${soles(x.price)}</div></div>`;
}

/* shop body: one template for all bikinis and for each collection */
const shop = { col: '', kind: '', print: '', szT: '', szB: '', shown: 12 };
function scope() { return shop.col ? PRODS.filter(x => x.col === shop.col) : SHOP; }
function renderFilters() {
  const el = $('#filt'); if (!el) return;
  const sc = scope(), kinds = ['top', 'bot', 'one'].filter(k => sc.some(x => x.kind === k));
  const prints = printsIn(sc.filter(x => !shop.kind || x.kind === shop.kind));
  const sizesT = ['XS', 'S', 'M', 'L', 'XL'];
  const sel = (key, label) => `<select class="sel" data-f="${key}" aria-label="${label}"><option value="">${label}</option>${sizesT.map(z => `<option ${shop[key] === z ? 'selected' : ''}>${z}</option>`).join('')}</select>`;
  const showT = !shop.kind || shop.kind === 'top' || shop.kind === 'one', showB = !shop.kind || shop.kind === 'bot';
  el.innerHTML = (kinds.length > 1 ? `<div class="pz">${[['', 'Todo'], ...kinds.map(k => [k, { top: 'Tops', bot: 'Bottoms', one: 'Enteros' }[k]])].map(([k, l]) => `<button class="${shop.kind === k ? 'on' : ''}" data-kind="${k}">${l}</button>`).join('')}</div>` : '') +
    `<div class="fr"><select class="sel fsel" data-f="print" aria-label="Estampado"><option value="">Estampado</option>${prints.map(p => `<option value="${p}" ${shop.print === p ? 'selected' : ''}>${firstOf(p).pn}</option>`).join('')}</select>
    <div class="szf">${shop.col === 'hombre' ? '' : (showT ? sel('szT', shop.kind ? 'Talla' : 'Talla top') : '') + (showB ? sel('szB', shop.kind ? 'Talla' : 'Talla bottom') : '')}</div></div>`;
}
function renderShop() {
  const body = $('#colBody'); if (!body) return;
  const list = scope().filter(x => (!shop.kind || x.kind === shop.kind) && (!shop.print || x.p === shop.print)
    && (!shop.szT || !(x.kind === 'top' || x.kind === 'one') || avail(x, shop.szT))
    && (!shop.szB || x.kind !== 'bot' || avail(x, shop.szB)));
  const vis = list.slice(0, shop.shown), out = [];
  let last = '';
  vis.forEach(x => {
    if (x.p !== last && x.kind !== 'short') { const c = colOf(x.col); out.push(`<a class="edit" href="#ficha/${firstOf(x.p).id}"><img src="${W(editorial(x.p), 1000)}" alt="" loading="lazy"><span><b>${x.pn}</b>${c.n} · Ver el set</span></a>`); }
    last = x.p; out.push(card(x));
  });
  body.innerHTML = list.length ? `<div class="grid">${out.join('')}</div>` + `<div class="more"><span class="count">Viendo ${vis.length} de ${list.length}</span>${list.length > shop.shown ? `<div class="pb"><i style="width:${vis.length / list.length * 100}%"></i></div><button class="btn line" data-more>Ver más</button>` : ''}</div>`
    : `<p class="empty">No hay piezas con esas tallas. Prueba con otra talla.</p>`;
  layoutPins();
}

/* ---------------- router ---------------- */
function go(h, silent) {
  if (!silent) location.hash = h; else history.replaceState(null, '', '#' + h);
  render();
}
function render() {
  let h = (location.hash || '#inicio').slice(1);
  if (h.startsWith('coleccion')) h = 'bikinis';
  let legacy = '';
  if (h.startsWith('estampado-')) { legacy = h.slice(10); h = 'bikinis'; }
  const i = h.indexOf('/'), name = i < 0 ? h : h.slice(0, i), arg = i < 0 ? '' : h.slice(i + 1);
  route = VIEWS[name] ? name : (name === 'carrito' ? 'carrito' : 'inicio');
  const view = route === 'carrito' ? 'ficha' : route;
  $('#view').innerHTML = VIEWS[view](arg);
  $$('.hdr nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === view));
  $('#mnav').classList.remove('on');
  if (view === 'inicio') { builder($('#homeBuilder'), byId['andi-triangle-top'], { home: true }); startSlider(); }
  if (view === 'ficha') { const x = byId[route === 'carrito' ? SET_DEFAULT : arg] || byId[SET_DEFAULT]; (x.kind === 'top' || x.kind === 'bot' ? builder : single)($('#pdp'), x); }
  if (view === 'bikinis') { const [c, p] = arg.split('/'); Object.assign(shop, { col: colOf(c) ? c : '', kind: '', print: p || legacy, szT: '', szB: '', shown: 12 }); renderFilters(); renderShop(); }
  if (route === 'carrito') {
    if (!cart.length) { addToCart(byId[SET_DEFAULT], 'S', 'Set Kira'); addToCart(byId['kira-tie-on-bikini-bottom-pre-order'], 'M', 'Set Kira'); }
    openCart();
  } else { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); }
  if (view === 'inicio' && arg === 'arma') setTimeout(() => window.scrollTo(0, $('#arma').getBoundingClientRect().top + scrollY - 70), 30); else window.scrollTo(0, 0);
  parent.postMessage({ t: 'route', route: view === 'ficha' && route !== 'carrito' ? 'ficha' : route, notes: (NOTES[route] || []).map(n => [n[1], n[2]]) }, '*');
  setTimeout(layoutPins, 60); setTimeout(layoutPins, 700);
}
window.addEventListener('hashchange', render);

/* slider */
let slideTimer;
function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => { if (!document.hidden && !$('#vmodal').classList.contains('on')) slide(1); }, 7000);
}
function slide(d, to) {
  const ss = $$('.slide'); if (!ss.length) return clearInterval(slideTimer);
  const cur = ss.findIndex(s => s.classList.contains('on')), n = to !== undefined ? to : (cur + d + ss.length) % ss.length;
  ss.forEach((s, i) => s.classList.toggle('on', i === n)); $$('.dots button').forEach((b, i) => b.classList.toggle('on', i === n));
  layoutPins();
}

/* ---------------- global clicks ---------------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-slide],[data-dot],[data-video],[data-kind],[data-more],[data-quick],[data-plus]');
  if (!t) return;
  const d = t.dataset;
  if (d.quick || d.plus) e.preventDefault();
  if (d.act === 'menu') $('#mnav').classList.toggle('on');
  if (d.act === 'cart') openCart();
  if (d.act === 'guide') guide(d.tab || 't');
  if (d.act === 'close') closeSide();
  if (d.act === 'vclose') $('#vmodal').classList.remove('on');
  if (d.act === 'pay') toast('Aquí sigue el checkout de Shopify.');
  if (d.slide) { slide(+d.slide); startSlider(); }
  if (d.dot) { slide(0, +d.dot); startSlider(); }
  if (d.video) video(F(d.video));
  if (d.kind !== undefined) { shop.kind = d.kind; shop.print = ''; shop.shown = 12; renderFilters(); renderShop(); }
  if (t.hasAttribute('data-more')) { shop.shown += 12; renderShop(); }
  if (d.quick) { const [id, z] = d.quick.split(':'), x = byId[id]; addToCart(x, z); toast(pname(x) + ', talla ' + z + ', agregado'); }
  if (d.plus) { const x = byId[d.plus], z = firstAvail(x); addToCart(x, z); toast(pname(x) + ', talla ' + z + ', agregado'); }
});
document.addEventListener('change', e => { const f = e.target.dataset.f; if (f) { shop[f] = e.target.value; shop.shown = 12; if (f === 'print') renderFilters(); renderShop(); } });

/* ---------------- guide pins ---------------- */
let openBub = -1;
function layoutPins() {
  const layer = $('#pins'); if (!layer) return;
  layer.innerHTML = '';
  if (!notesOn) return;
  const list = NOTES[route] || [];
  const sideOpen = !!$('.side.on');
  layer.style.zIndex = sideOpen ? 92 : 55;
  list.forEach(([sel, title, text], i) => {
    const el = $$(sel).find(x => x.offsetParent !== null || x.closest('.side.on') || getComputedStyle(x).position === 'sticky');
    if (!el || (sideOpen && !el.closest('.side.on'))) return;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return;
    const fixed = !!el.closest('.side');
    const small = r.height < 48;
    const out = r.left > 34, bleed = r.left < 4;
    const x = fixed ? r.left - 10 : Math.min(Math.max(out ? r.left - 16 : bleed ? r.left + 18 : r.right - 6, 14), innerWidth - 18);
    const y = fixed ? r.top + Math.min(18, r.height / 2) : (out && small ? r.top + r.height / 2 : out || bleed ? r.top + 18 : r.top - 4) + (fixed ? 0 : scrollY);
    const pin = document.createElement('div');
    pin.className = 'pin'; pin.textContent = i + 1; pin.dataset.i = i;
    pin.style.left = x + 'px'; pin.style.top = y + 'px';
    if (fixed) { pin.style.position = 'fixed'; pin.style.zIndex = 90; }
    layer.appendChild(pin);
    if (openBub === i) {
      const b = document.createElement('div'); b.className = 'bub';
      b.innerHTML = `<b>${i + 1} · ${title}</b>${text}`;
      const w = innerWidth < 820 ? 240 : 280, left = Math.min(Math.max(x + 22, 10), innerWidth - w - 12);
      b.style.left = (x + 22 + w > innerWidth ? Math.max(10, x - w - 22) : left) + 'px'; b.style.top = (y - 10) + 'px';
      if (fixed) { b.style.position = 'fixed'; b.style.zIndex = 91; }
      layer.appendChild(b);
    }
  });
}
$('#pins').addEventListener('click', e => { const p = e.target.closest('.pin'); if (!p) return; const i = +p.dataset.i; openBub = openBub === i ? -1 : i; layoutPins(); parent.postMessage({ t: 'pin', i: openBub }, '*'); });
document.addEventListener('click', e => { if (!e.target.closest('#pins') && openBub > -1 && !e.target.closest('.bub')) { openBub = -1; layoutPins(); parent.postMessage({ t: 'pin', i: -1 }, '*'); } }, true);
window.addEventListener('resize', layoutPins);
new ResizeObserver(() => layoutPins()).observe(document.body);
document.addEventListener('toggle', layoutPins, true);
window.addEventListener('message', e => {
  const m = e.data || {};
  if (m.t === 'notes') { notesOn = m.on; document.body.classList.toggle('notes', notesOn); openBub = -1; layoutPins(); }
  if (m.t === 'go') go(m.route);
  if (m.t === 'focus') {
    const n = (NOTES[route] || [])[m.i]; if (!n) return;
    const el = $$(n[0]).find(x => x.offsetParent !== null); if (!el) return;
    if (!el.closest('.side')) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'smooth' });
    openBub = m.i; setTimeout(() => { layoutPins(); const p = $(`.pin[data-i="${m.i}"]`); if (p) p.classList.add('hl'); }, 450);
  }
});

renderCart();
render();
