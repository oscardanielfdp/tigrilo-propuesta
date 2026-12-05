/* Tigrilo v2 working prototype: data, views, interactions and the guide notes layer. */
const P = n => '../img/products/' + n + '.webp';
const F = n => '../img/photos/' + n + '.jpg';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const PRINTS = {
  andi:    { name: 'Andi',    note: 'Celebrando nuestras raíces', model: 'hero-andi-kayak' },
  marini:  { name: 'Marini',  note: 'Inspirado en la biodiversidad marina del Perú', model: 'marini-couple' },
  lola:    { name: 'Lola',    note: 'Coral', model: 'lola-couple' },
  inti:    { name: 'Inti',    note: 'Amarillo Inti', model: 'inti-umbrella' },
  carusha: { name: 'Carusha', note: 'Kené Shipibo con Jovita Maynas', model: 'carusha-couple' }
};
const ORDER = ['andi', 'marini', 'lola', 'inti', 'carusha'];
const PHOTOS = { andi: ['hero-andi-kayak', 'andi-kayak-2', 'andi-crouch'], marini: ['marini-couple', 'marini-chair'], lola: ['lola-couple'], inti: ['inti-umbrella'], carusha: ['carusha-couple', 'carusha-flat'] };
const DESC = {
  andi: 'Celebrando nuestras raíces. Colección Agua Dulce, un homenaje al folklore y color peruano.',
  marini: 'Inspirado en la biodiversidad marina del Perú y técnicas de teñido shibori.',
  lola: 'Colección Agua Dulce, un homenaje al folklore y color peruano.',
  inti: 'Colección Agua Dulce, un homenaje al folklore y color peruano.',
  carusha: 'Estampado Kené Shipibo diseñado por Jovita Maynas. Pucallpa, Perú.'
};
const SHAPES = {
  sosten: { n: 'Sostén con aro', kind: 'top', price: 195 }, triangulo: { n: 'Triángulo', kind: 'top', price: 185 },
  amarrable: { n: 'Amarrable', kind: 'bot', price: 165 }, sleek: { n: 'Sleek', kind: 'bot', price: 185 }, recogido: { n: 'Recogido', kind: 'bot', price: 185 },
  clasico: { n: 'Clásico', kind: 'bot', price: 185 }, cheeky: { n: 'Cheeky', kind: 'bot', price: 185 }, midrise: { n: 'Tiro medio', kind: 'bot', price: 185 }
};
const STOCK = {
  andi: ['sosten', 'triangulo', 'sleek', 'recogido', 'amarrable'],
  marini: ['sosten', 'triangulo', 'clasico', 'sleek', 'recogido', 'cheeky', 'amarrable'],
  lola: ['sosten', 'triangulo', 'clasico', 'sleek', 'recogido', 'midrise', 'amarrable'],
  inti: ['triangulo', 'sleek', 'recogido', 'cheeky'],
  carusha: ['sosten', 'triangulo', 'sleek', 'recogido', 'amarrable']
};
const SHORTS = ['andi', 'carusha', 'inti'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const tops = p => STOCK[p].filter(s => SHAPES[s].kind === 'top');
const bots = p => STOCK[p].filter(s => SHAPES[s].kind === 'bot');
const soldOut = id => { const n = [...id].reduce((a, c) => a + c.charCodeAt(0), 0); return n % 3 === 0 ? SIZES[n % 5] : 'XL'; };
const pname = (p, s) => SHAPES[s].kind === 'top' ? (s === 'sosten' ? 'Sostén con aro ' : 'Top triángulo ') + PRINTS[p].name : 'Bottom ' + SHAPES[s].n.toLowerCase() + ' ' + PRINTS[p].name;
const soles = n => 'S/ ' + n;
const swBg = p => `background-image:url(${P(p + '-sleek')})`;
const pieces = p => { const t = tops(p), b = bots(p), out = []; for (let i = 0; i < Math.max(t.length, b.length); i++) { if (t[i]) out.push([p, t[i]]); if (b[i]) out.push([p, b[i]]); } return out; };

/* ---------------- notes per view ---------------- */
const NOTES = {
  inicio: [
    ['.hero', 'Portada', 'Es la portada que elegiste, con tus dos frases. Cada diapositiva puede ser un video. Primero carga la foto y después el video, para que la página no se ponga lenta.'],
    ['.slide.on .play', 'Video', 'Mientras nos pasas los videos, queda la foto con este botón. Tócalo para ver cómo se abriría.'],
    ['.hdr .cur', 'País y moneda', 'Aquí la clienta cambia de país y moneda. Lo marcaste como buenísimo, se queda.'],
    ['#homePrints', 'Estampados', 'Cada estampado lleva a su página, con todas sus piezas juntas. Pasa el mouse para ver la prenda sola.'],
    ['#homeBuilder .stage', 'Arma tu bikini', 'Lo pediste en la portada. Es la misma herramienta de la ficha, así que se actualiza sola cuando subes productos.'],
    ['.cols', 'Colecciones', 'Tus colecciones con foto grande sobre fondo blanco, como en Gabuteau.'],
    ['.story .vid', 'Historia', 'Las artesanas como protagonistas, con un video a la izquierda en vez de foto.'],
    ['.ig', 'Así lo usan', 'Tú eliges estas fotos y las subes desde Shopify. No necesita app. Que se actualice solo con tu Instagram queda para la segunda etapa.'],
    ['.press', 'Prensa y alianzas', 'Aquí van tus logos de prensa y alianzas. Pásanos los que tengas y los ponemos.'],
    ['.news form', 'Newsletter', 'Formulario de Shopify para que la gente se suscriba. Ya viene incluido.']
  ],
  coleccion: [
    ['.chips', 'Estampados', 'Toca un estampado y la lista se filtra aquí mismo, sin cambiar de página.'],
    ['.views', 'Dos opciones', 'Dos formas de mostrar una colección grande. Recomendamos la grilla con «Ver más». Prueba las dos y nos dices.'],
    ['.grid .card .tile', 'Agregar rápido', 'Pasa el mouse por un producto. Sale la foto en modelo y las tallas para agregar sin entrar a la ficha. En celular es el botón +.'],
    ['.grid .edit', 'Foto editorial', 'Una foto grande dentro de la grilla, como en Freja. Le da aire a la colección.'],
    ['.more .btn', 'Ver más', 'Se ven 12 piezas y luego «Ver más». La página carga rápido y el footer siempre queda a la mano.'],
    ['.filt .sel', 'Filtros', 'Filtros por forma y talla. Salen solos de los datos de cada producto.'],
    ['.chead h1', 'Fondo', 'Fondo blanco y productos sobre gris claro, como tus fotos de estudio. Las fotos del shooting del 10 van aquí.']
  ],
  estampado: [
    ['.phero h1', 'Página por estampado', 'Cada estampado tiene su página con todas sus piezas. Así se recorre sin saltar de un lado a otro.'],
    ['.pswitch', 'Otro estampado', 'Desde aquí pasas a otro estampado sin volver atrás.'],
    ['#printBuilder .stage', 'Arma tu set aquí', 'Abajo armas el set con este estampado ya elegido. No hace falta volver a la ficha.']
  ],
  ficha: [
    ['.info h1', 'Ficha y Arma tu bikini', 'La ficha y Arma tu bikini son lo mismo. No hay que mantener dos herramientas.'],
    ['.info .psw', 'Mismo estampado', 'Solo se combina dentro del mismo estampado, como nos dijiste. Si cambias de estampado, cambian las dos piezas.'],
    ['.seg', 'Producto o en modelo', 'El botón que te gustó de la opción B, sin fondos de color.'],
    ['.stage .pc .sa', 'Flechas', 'Cambias la forma con las flechas, pegadas a la prenda y sin sombra.'],
    ['.blk .szr', 'Tallas', 'Cada pieza con su talla. Las agotadas se tachan solas según tu stock en Shopify.'],
    ['.blk .gl', 'Guía de tallas', 'Abre la guía en un panel al costado que no tapa toda la pantalla.'],
    ['.blk .hd input', 'Una sola pieza', 'Si solo quiere una pieza, desmarca la otra y el total se ajusta.'],
    ['.info .btn.full', 'Botón', 'Verde oscuro en vez de negro, como pediste.'],
    ['.acc', 'Desplegables', 'Los detalles van debajo del botón, con el mismo fondo. Son campos que llenas en Shopify y ahí mismo se traducen al inglés.'],
    ['.thumbs .slot', 'Foto pendiente', 'Aquí va la foto de espalda del shooting del 10.']
  ],
  carrito: [
    ['#cartBd .grp', 'El set junto', 'El set se ve junto. Se puede cambiar talla y cantidad aquí mismo.'],
    ['#cartBd .up', 'Complemento', 'Sugerimos un complemento del mismo estampado, como te gustó.'],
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

/* ---------------- builder (product page, home, print page) ---------------- */
function builder(root, opts = {}) {
  const st = { p: opts.p || 'andi', ts: 'sosten', bs: 'amarrable', size: { t: 'S', b: 'M' }, use: { t: true, b: true }, model: false };
  const fix = () => { if (!STOCK[st.p].includes(st.ts)) st.ts = tops(st.p)[0]; if (!STOCK[st.p].includes(st.bs)) st.bs = bots(st.p)[0]; };
  const cycle = (k, d) => { const list = k === 't' ? tops(st.p) : bots(st.p), cur = k === 't' ? st.ts : st.bs; const n = list[(list.indexOf(cur) + d + list.length) % list.length]; if (k === 't') st.ts = n; else st.bs = n; };
  const blk = k => {
    const s = k === 't' ? st.ts : st.bs, id = st.p + '-' + s, so = soldOut(id), list = k === 't' ? tops(st.p) : bots(st.p);
    return `<div class="blk ${st.use[k] ? '' : 'off'}" data-k="${k}">
      <div class="hd"><input type="checkbox" ${st.use[k] ? 'checked' : ''} data-use="${k}"><b>${pname(st.p, s)}</b><span>${soles(SHAPES[s].price)}</span></div>
      <div class="bd"><div class="pills">${list.map(x => `<button class="${x === s ? 'on' : ''}" data-shape="${k}:${x}">${SHAPES[x].n}</button>`).join('')}</div>
      <div class="szr">${SIZES.map(z => `<button class="sz ${st.size[k] === z ? 'on' : ''} ${so === z ? 'out' : ''}" data-size="${k}:${z}">${z}</button>`).join('')}<a class="gl" data-act="guide" data-tab="${k}">Guía de tallas</a></div></div></div>`;
  };
  function draw() {
    fix();
    const pr = PRINTS[st.p], T = SHAPES[st.ts].price, B = SHAPES[st.bs].price;
    const n = (st.use.t ? 1 : 0) + (st.use.b ? 1 : 0), tot = (st.use.t ? T : 0) + (st.use.b ? B : 0);
    const photos = PHOTOS[st.p];
    root.innerHTML = `
      <div class="gal">
        <div class="stage ${st.model ? 'model' : ''}">
          <div class="seg"><button class="${st.model ? '' : 'on'}" data-model="0">Producto</button><button class="${st.model ? 'on' : ''}" data-model="1">En modelo</button></div>
          <div class="pc"><button class="sa" data-cyc="t:-1" aria-label="Forma anterior">&#8249;</button><img class="${st.use.t ? '' : 'off'}" src="${P(st.p + '-' + st.ts)}" alt=""><button class="sa" data-cyc="t:1" aria-label="Forma siguiente">&#8250;</button></div>
          <div class="pc"><button class="sa" data-cyc="b:-1" aria-label="Forma anterior">&#8249;</button><img class="${st.use.b ? '' : 'off'}" src="${P(st.p + '-' + st.bs)}" alt=""><button class="sa" data-cyc="b:1" aria-label="Forma siguiente">&#8250;</button></div>
          <img class="mod" src="${F(photos[0])}" alt="">
        </div>
        ${opts.thumbs ? `<div class="thumbs">${photos.slice(0, 3).map(f => `<div><img src="${F(f)}" alt=""></div>`).join('')}${photos.length < 3 ? '<div class="slot">Foto en modelo<br>del shooting</div>'.repeat(3 - photos.length) : ''}<div class="slot">Espalda del top<br>shooting del 10</div></div>` : ''}
      </div>
      <div class="info">
        ${opts.crumb ? `<span class="crumb">Bikinis / Agua Dulce</span>` : `<span class="cap">Arma tu bikini</span>`}
        <h1>${pr.name}</h1><p class="sub">${pr.note}</p>
        <span class="cap">Estampado · ${pr.name}</span>
        <div class="psw">${ORDER.map(p => `<button class="${p === st.p ? 'on' : ''}" data-print="${p}" title="${PRINTS[p].name}" style="${swBg(p)}"></button>`).join('')}</div>
        ${blk('t')}${blk('b')}
        <div class="tot"><span>Total (${n} ${n === 1 ? 'pieza' : 'piezas'})</span><b>${soles(tot)}</b></div>
        <button class="btn full" data-add>${n === 2 ? 'Agregar el set' : 'Agregar a la bolsa'}</button>
        ${opts.acc ? `<div class="ship"><span>Envíos a todo el Perú</span><span>Hecho en Perú</span><span>Telas recicladas</span></div>
        <div class="acc">
          <details open><summary>Detalles</summary><p>${DESC[st.p]}</p></details>
          <details><summary>Tela y composición</summary><p>Hecho con botellas recicladas y confeccionado por mujeres en Perú.</p></details>
          <details><summary>Cuidado</summary><p>Lavar a mano en agua fría. Secar a la sombra.</p></details>
          <details><summary>Envíos y cambios</summary><p>Envíos a todo el Perú. Gratis en Lima.</p></details>
        </div>` : ''}
      </div>`;
    layoutPins();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button,[data-act]'); if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.print) { st.p = d.print; return draw(); }
    if (d.shape) { const [k, s] = d.shape.split(':'); if (k === 't') st.ts = s; else st.bs = s; return draw(); }
    if (d.size) { const [k, z] = d.size.split(':'); st.size[k] = z; return draw(); }
    if (d.cyc) { const [k, dir] = d.cyc.split(':'); cycle(k, +dir); return draw(); }
    if (d.model !== undefined) { st.model = d.model === '1'; return draw(); }
    if (b.hasAttribute('data-add')) {
      if (!st.use.t && !st.use.b) return toast('Elige al menos una pieza');
      const set = st.use.t && st.use.b ? 'Set ' + PRINTS[st.p].name : '';
      if (st.use.t) addToCart(st.p, st.ts, st.size.t, set);
      if (st.use.b) addToCart(st.p, st.bs, st.size.b, set);
      openCart();
    }
  });
  root.addEventListener('change', e => { const u = e.target.dataset.use; if (u) { st.use[u] = e.target.checked; draw(); } });
  draw();
}

/* ---------------- cart ---------------- */
function addToCart(p, s, size, set = '') {
  const id = p + '-' + s, ex = cart.find(x => x.id === id && x.size === size);
  if (ex) ex.qty++; else cart.push({ id, p, s, size, qty: 1, set });
  renderCart();
}
function renderCart() {
  $('#cc').textContent = cart.reduce((a, x) => a + x.qty, 0);
  const bd = $('#cartBd'), ft = $('#cartFt');
  if (!cart.length) { bd.innerHTML = '<p class="empty">Tu bolsa está vacía.</p>'; ft.innerHTML = ''; return; }
  const groups = {}; cart.forEach((x, i) => { (groups[x.set || 'Piezas sueltas'] = groups[x.set || 'Piezas sueltas'] || []).push([x, i]); });
  const short = cart.map(x => x.p).find(p => SHORTS.includes(p) && !cart.some(x => x.id === 'short-' + p));
  bd.innerHTML = Object.entries(groups).map(([g, list]) => `<div class="grp">${g}</div>` + list.map(([x, i]) => `
    <div class="cit"><div class="t"><img src="${P(x.s === 'short' ? 'short-' + x.p : x.id)}" alt=""></div>
      <div><b>${x.s === 'short' ? 'Short reversible ' + PRINTS[x.p].name : pname(x.p, x.s)}</b>
        <select data-csize="${i}">${(x.s === 'short' ? ['S', 'M', 'L', 'XL'] : SIZES).map(z => `<option ${z === x.size ? 'selected' : ''}>${z}</option>`).join('')}</select><br>
        <span class="qty"><button data-q="${i}:-1">−</button><span>${x.qty}</span><button data-q="${i}:1">+</button></span>
        <a class="rm" data-rm="${i}">Quitar</a></div>
      <span>${soles(price(x) * x.qty)}</span></div>`).join('')).join('') +
    (short ? `<div class="up"><img src="${P('short-' + short)}" alt=""><p>Short reversible ${PRINTS[short].name}<small>2 en 1, para ellos · S/ 210</small></p><button data-short="${short}">Agregar</button></div>` : '');
  const sub = cart.reduce((a, x) => a + price(x) * x.qty, 0);
  ft.innerHTML = `<div class="l"><span>Subtotal</span><span>${soles(sub)}</span></div><div class="l t"><span>Total</span><span>${soles(sub)}</span></div>
    <p>Envío gratis en Lima. En otras ciudades se calcula con tu dirección al pagar.</p><button class="btn full" data-act="pay">Ir a pagar</button>`;
  layoutPins();
}
const price = x => x.s === 'short' ? 210 : SHAPES[x.s].price;
$('#cart').addEventListener('click', e => {
  const t = e.target.closest('[data-q],[data-rm],[data-short]'); if (!t) return;
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(':').map(Number); cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); }
  if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
  if (t.dataset.short) cart.push({ id: 'short-' + t.dataset.short, p: t.dataset.short, s: 'short', size: 'M', qty: 1, set: 'Para ellos' });
  renderCart();
});
$('#cart').addEventListener('change', e => { const i = e.target.dataset.csize; if (i !== undefined) { cart[+i].size = e.target.value; toast('Talla cambiada a ' + e.target.value); } });

/* ---------------- panels ---------------- */
function openSide(id) { $$('.side').forEach(s => s.classList.toggle('on', s.id === id)); $('#dim').classList.add('on'); setTimeout(layoutPins, 400); }
function closeSide() { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); if (route === 'carrito') go('ficha', true); setTimeout(layoutPins, 400); }
function openCart() { renderCart(); openSide('cart'); }
function guide(tab = 't') {
  const T = [['XS', '78 a 82', '66 a 70', '2'], ['S', '83 a 87', '71 a 75', '4'], ['M', '88 a 92', '76 a 80', '6'], ['L', '93 a 97', '81 a 85', '8'], ['XL', '98 a 102', '86 a 90', '10']];
  const B = [['XS', '60 a 64', '86 a 90', '2'], ['S', '65 a 69', '91 a 95', '4'], ['M', '70 a 74', '96 a 100', '6'], ['L', '75 a 79', '101 a 105', '8'], ['XL', '80 a 84', '106 a 110', '10']];
  const rows = tab === 't' ? T : B, h = tab === 't' ? ['Talla', 'Busto', 'Bajo busto', 'US'] : ['Talla', 'Cintura', 'Cadera', 'US'];
  $('#guideBd').innerHTML = `<div class="tabs"><button class="${tab === 't' ? 'on' : ''}" data-gtab="t">Tops</button><button class="${tab === 'b' ? 'on' : ''}" data-gtab="b">Bottoms</button><button data-gtab="t">Hombre</button></div>
    <p style="font-size:13px;color:#6b7a70;margin-bottom:10px">Medidas del cuerpo en centímetros.</p>
    <table class="sg"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
    <div class="how"><svg viewBox="0 0 110 150" fill="none" stroke="#1f3a2c" stroke-width="1.2"><path d="M40 10c-4 8-4 16 0 22M70 10c4 8 4 16 0 22M36 34c-10 4-14 14-12 30l6 40h50l6-40c2-16-2-26-12-30"/><path d="M26 56h58" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M28 70h54" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M32 104l-2 40M78 104l2 40"/></svg>
    <p>${tab === 't' ? 'Mide el busto en la parte más llena y el bajo busto justo debajo, con la cinta paralela al piso.' : 'Mide la cintura en la parte más angosta y la cadera en la parte más ancha.'}</p></div>
    <p class="ex">Medidas de ejemplo. Van las tuyas.</p>`;
  openSide('guide');
}
$('#guide').addEventListener('click', e => { const t = e.target.closest('[data-gtab]'); if (t) guide(t.dataset.gtab); });
function video(poster) { $('#vposter').src = poster; $('#vmodal').classList.add('on'); }

/* ---------------- views ---------------- */
const VIEWS = {
  inicio() {
    return `
    <section class="hero" id="hero">
      <div class="slide on"><img src="${F('cantagallo-portrait')}" alt="">
        <div class="tx"><span class="cap">Tigrilo Swim · Perú</span><h1>Inspirado en los colores del Perú.</h1><p>Todos nuestros bikinis están hechos con materiales reciclados y confeccionados por mujeres en Perú.</p>
        <div class="bt"><a class="btn light" href="#ficha">Arma tu bikini</a><a class="btn line" href="#coleccion">Ver la colección</a></div></div>
        <button class="play" data-video="cantagallo-portrait"><i>&#9654;</i>Video de campaña</button></div>
      <div class="slide"><img src="${F('teal-boat')}" alt="">
        <div class="tx"><span class="cap">Hoja Nueva · 2026</span><h1>Inspirado en la Amazonía. <em>Diseñada para protegerla.</em></h1>
        <div class="bt"><a class="btn light" href="#coleccion">Comprar Hoja Nueva</a><a class="btn line" href="#ficha">Arma tu bikini</a></div></div>
        <button class="play" data-video="teal-boat"><i>&#9654;</i>Video de campaña</button></div>
      <button class="arr l" data-slide="-1">&#8249;</button><button class="arr r" data-slide="1">&#8250;</button>
      <div class="dots"><button class="on" data-dot="0"></button><button data-dot="1"></button></div>
    </section>
    <div class="vals"><span>Telas recicladas</span><span>Producción ética</span><span>Liderado por mujeres</span><span>Detalles hechos a mano</span></div>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Compra por estampado</h2></div><a class="lnk" href="#coleccion">Ver todos</a></div>
      <div class="prints" id="homePrints">${ORDER.map(p => `<a class="pcard" href="#estampado-${p}"><div class="im"><img class="ph" src="${F(PRINTS[p].model)}" alt=""><img class="cut" src="${P(p + '-' + tops(p)[0])}" alt=""></div><div class="ft"><i class="sw" style="${swBg(p)}"></i><div><b>${PRINTS[p].name}</b><small>${STOCK[p].length} piezas</small></div></div></a>`).join('')}</div>
    </div></section>
    <section class="sec off"><div class="wrap">
      <div class="shead"><div><h2>Arma tu bikini</h2><p>El top y el bottom van por separado. Elige forma y talla de cada pieza.</p></div></div>
      <div class="bld" id="homeBuilder"></div>
    </div></section>
    <section class="cols">
      <a class="col" href="#coleccion"><img src="${F('amazon-green')}" alt=""><span>Hoja Nueva</span></a>
      <a class="col" href="#coleccion"><img src="${F('inti-umbrella')}" alt=""><span>Agua Dulce</span></a>
      <a class="col" href="#coleccion"><img src="${F('hammock')}" alt=""><span>Risas del Cielo</span></a>
      <a class="col" href="#coleccion"><img src="${F('inti-short')}" alt=""><span>Hombre</span></a>
    </section>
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
  coleccion() {
    return `
    <div class="wrap chead"><span class="crumb">Colecciones / Agua Dulce</span><h1>Agua Dulce</h1><p>Un homenaje al folklore y color peruano.</p></div>
    <div class="bar"><div class="in">
      <div class="chips"><button class="chip all on" data-chip="all">Todos</button>${ORDER.map(p => `<button class="chip" data-chip="${p}"><i class="sw" style="${swBg(p)}"></i>${PRINTS[p].name}</button>`).join('')}</div>
      <div class="filt"><select class="sel" data-kind><option value="">Forma</option><option value="top">Tops</option><option value="bot">Bottoms</option></select><select class="sel"><option>Talla</option>${SIZES.map(z => `<option>${z}</option>`).join('')}</select>
      <div class="views"><button class="on" data-view="grid">Grilla</button><button data-view="rows">Por estampado</button></div></div>
    </div></div>
    <div class="wrap" id="colBody"></div>`;
  },
  estampado(p) {
    p = PRINTS[p] ? p : 'andi';
    const pr = PRINTS[p];
    return `
    <section class="phero"><div class="tx"><span class="crumb">Estampados · Agua Dulce 2024</span><h1>${pr.name}</h1><p class="note">${pr.note}</p><i class="sw big" style="${swBg(p)}"></i>
      <div class="pswitch"><span class="cap" style="margin-right:6px">Otros</span>${ORDER.filter(x => x !== p).map(x => `<a class="chip" href="#estampado-${x}"><i class="sw" style="${swBg(x)}"></i>${PRINTS[x].name}</a>`).join('')}</div></div>
      <div class="im"><img src="${F(pr.model)}" alt=""></div></section>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Todas las piezas ${pr.name}</h2><p>${STOCK[p].length} piezas</p></div></div>
      <div class="grid" style="padding-top:0">${pieces(p).map(card).join('')}</div>
    </div></section>
    <section class="sec off"><div class="wrap"><div class="shead"><div><h2>Arma tu set ${pr.name}</h2></div></div><div class="bld" id="printBuilder" data-p="${p}"></div></div></section>`;
  },
  ficha() { return `<div class="wrap"><div class="pdp" id="pdp"></div></div>`; },
  historia() {
    return `
    <section class="story" style="min-height:680px">
      <div class="vid" data-video="art-2"><img src="${F('art-2')}" alt=""><span class="pl">&#9654;</span><span class="vl">Video · Artesanas Shipibo-Konibo</span></div>
      <div class="green"><span class="cap">Nuestra historia</span><div><h2>Sin ellas este sueño no sería posible.</h2><p>Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.</p></div><span></span></div>
    </section>
    <section class="sec"><div class="wrap">
      <div class="strip">${[['art-1', 'Kené · Pucallpa'], ['art-3', 'Bordado · Cantagallo'], ['art-jovita', 'Cantagallo'], ['carito-sucy', 'Carito y Sucy']].map(([f, c]) => `<figure><img src="${F(f)}" alt=""><figcaption>${c}</figcaption></figure>`).join('')}</div>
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
function card([p, s]) {
  const id = p + '-' + s, so = soldOut(id);
  return `<div class="card" data-id="${id}"><div class="tile">${s === tops(p)[0] && p === 'andi' ? '<span class="tag">Nuevo</span>' : ''}<img class="cut" src="${P(id)}" alt="" loading="lazy"><img class="mod" src="${F(PRINTS[p].model)}" alt="" loading="lazy">
    <div class="qa"><small>Agregar rápido</small><div class="szs">${SIZES.map(z => `<button class="${so === z ? 'out' : ''}" data-quick="${id}:${z}">${z}</button>`).join('')}</div></div>
    <button class="plus" data-plus="${id}" aria-label="Agregar">+</button></div>
    <h3>${pname(p, s)}</h3><div class="pr">${soles(SHAPES[s].price)}</div></div>`;
}

/* collection body: grid with "Ver más" or rows by print */
const col = { chip: 'all', kind: '', view: 'grid', shown: 12 };
function renderCol() {
  const body = $('#colBody'); if (!body) return;
  const list = (col.chip === 'all' ? ORDER : [col.chip]).flatMap(pieces).filter(([p, s]) => !col.kind || SHAPES[s].kind === col.kind);
  if (col.view === 'rows') {
    body.innerHTML = `<div class="rows">${(col.chip === 'all' ? ORDER : [col.chip]).map(p => { const l = pieces(p).filter(([, s]) => !col.kind || SHAPES[s].kind === col.kind); return `<div class="row"><div class="rh"><i class="sw" style="${swBg(p)}"></i><b>${PRINTS[p].name}</b><span>${PRINTS[p].note} · ${l.length} piezas</span><a class="lnk" href="#estampado-${p}">Ver todo ${PRINTS[p].name}</a></div><div class="sc">${l.map(card).join('')}</div></div>`; }).join('')}</div>`;
  } else {
    const vis = list.slice(0, col.shown), cards = vis.map(card);
    if (cards.length > 4) cards.splice(4, 0, `<div class="edit"><img src="${F(col.chip === 'all' ? 'hero-andi-kayak' : PRINTS[col.chip].model)}" alt=""><span>Agua Dulce · 2024</span></div>`);
    body.innerHTML = `<div class="grid">${cards.join('')}</div>` + (list.length > col.shown ? `<div class="more"><span class="count">Viendo ${vis.length} de ${list.length}</span><div class="pb"><i style="width:${vis.length / list.length * 100}%"></i></div><button class="btn line" data-more>Ver más</button></div>` : `<div class="more"><span class="count">${list.length} piezas</span></div>`);
  }
  layoutPins();
}

/* ---------------- router ---------------- */
function go(h, silent) {
  if (!silent) location.hash = h; else history.replaceState(null, '', '#' + h);
  render();
}
function render() {
  const h = (location.hash || '#inicio').slice(1);
  const [name, arg] = h.split('-');
  route = VIEWS[name] ? name : (name === 'carrito' ? 'carrito' : 'inicio');
  const view = route === 'carrito' ? 'ficha' : route;
  $('#view').innerHTML = VIEWS[view](arg);
  $$('.hdr nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === view));
  $('#mnav').classList.remove('on');
  if (view === 'inicio') { builder($('#homeBuilder'), { p: 'marini' }); startSlider(); }
  if (view === 'ficha') builder($('#pdp'), { thumbs: true, acc: true, crumb: true });
  if (view === 'estampado') builder($('#printBuilder'), { p: $('#printBuilder').dataset.p });
  if (view === 'coleccion') { Object.assign(col, { chip: 'all', kind: '', view: 'grid', shown: 12 }); renderCol(); }
  if (route === 'carrito') {
    if (!cart.length) { addToCart('andi', 'sosten', 'S', 'Set Andi'); addToCart('andi', 'amarrable', 'M', 'Set Andi'); }
    openCart();
  } else { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); }
  window.scrollTo(0, 0);
  parent.postMessage({ t: 'route', route, notes: (NOTES[route] || []).map(n => [n[1], n[2]]) }, '*');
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
  const t = e.target.closest('[data-act],[data-slide],[data-dot],[data-video],[data-chip],[data-view],[data-more],[data-quick],[data-plus]');
  if (!t) return;
  const d = t.dataset;
  if (d.act === 'menu') $('#mnav').classList.toggle('on');
  if (d.act === 'cart') openCart();
  if (d.act === 'guide') guide(d.tab || 't');
  if (d.act === 'close') closeSide();
  if (d.act === 'vclose') $('#vmodal').classList.remove('on');
  if (d.act === 'pay') toast('Aquí sigue el checkout de Shopify.');
  if (d.slide) { slide(+d.slide); startSlider(); }
  if (d.dot) { slide(0, +d.dot); startSlider(); }
  if (d.video) video(F(d.video));
  if (d.chip) { col.chip = d.chip; col.shown = 12; $$('.chip[data-chip]').forEach(c => c.classList.toggle('on', c === t)); renderCol(); }
  if (d.view) { col.view = d.view; $$('.views button').forEach(b => b.classList.toggle('on', b === t)); renderCol(); }
  if (t.hasAttribute('data-more')) { col.shown += 12; renderCol(); }
  if (d.quick) { const [id, z] = d.quick.split(':'), [p, s] = id.split('-'); addToCart(p, s, z); toast(pname(p, s) + ', talla ' + z + ', agregado'); }
  if (d.plus) { const [p, s] = d.plus.split('-'); addToCart(p, s, 'S'); toast(pname(p, s) + ', talla S, agregado'); }
});
document.addEventListener('change', e => { if (e.target.matches('[data-kind]')) { col.kind = e.target.value; col.shown = 12; renderCol(); } });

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
    const el = $$(sel).find(x => x.offsetParent !== null || x.closest('.side.on'));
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
