/* Tigrilo mockups: shared data, nav, frame cloning and interactions */
const IMG = 'img/';
const P = n => IMG + 'products/' + n + '.webp';
const F = n => IMG + 'photos/' + n + '.jpg';

const PRINTS = {
  andi:    { name: 'Andi',    hex: '#e2685c', plate: '#f4d9cf', model: 'hero-andi-kayak', note: 'Celebrando nuestras raíces' },
  marini:  { name: 'Marini',  hex: '#59b9bd', plate: '#d3ebe9', model: 'marini-couple',   note: 'Biodiversidad marina y shibori' },
  lola:    { name: 'Lola',    hex: '#e6594f', plate: '#f6d6d0', model: 'lola-couple',     note: 'Coral' },
  inti:    { name: 'Inti',    hex: '#e9a83a', plate: '#f5e3b9', model: 'inti-umbrella',   note: 'Amarillo Inti' },
  carusha: { name: 'Carusha', hex: '#2fa3a0', plate: '#cde7e3', model: 'carusha-couple',  note: 'Kené Shipibo con Jovita Maynas' }
};
const ORDER = ['andi', 'marini', 'lola', 'inti', 'carusha'];
const PHOTOS = { andi: ['andi-kayak-2', 'hero-andi-kayak', 'andi-crouch', 'andi-couple'], marini: ['marini-couple', 'marini-chair'], lola: ['lola-couple'], inti: ['inti-umbrella'], carusha: ['carusha-couple', 'carusha-flat'] };
const SHORTS = ['andi', 'carusha', 'inti'];
const DESC = {
  andi: 'Celebrando nuestras raíces. Colección Agua Dulce, un homenaje al folklore y color peruano.',
  marini: 'Inspirado en la biodiversidad marina del Perú y técnicas de teñido shibori.',
  lola: 'Colección Agua Dulce, un homenaje al folklore y color peruano.',
  inti: 'Colección Agua Dulce, un homenaje al folklore y color peruano.',
  carusha: 'Estampado Kené Shipibo diseñado por Jovita Maynas. Pucallpa, Perú.'
};

const SHAPES = {
  triangulo: { n: 'Triángulo', kind: 'top', price: 185, a: 2, b: 2, d: 'Tiras regulables y copa removible' },
  sosten:    { n: 'Sostén con aro', kind: 'top', price: 195, a: 4, b: 4, d: 'Más sujeción para busto mediano o grande' },
  amarrable: { n: 'Amarrable', kind: 'bot', price: 165, a: 2, d: 'Se ajusta con lazos a los lados' },
  cheeky:    { n: 'Cheeky', kind: 'bot', price: 185, a: 2, d: 'Corte atrevido atrás' },
  sleek:     { n: 'Sleek', kind: 'bot', price: 185, a: 3, d: 'Pierna alta que alarga' },
  recogido:  { n: 'Recogido', kind: 'bot', price: 185, a: 3, d: 'Fruncido al centro' },
  clasico:   { n: 'Clásico', kind: 'bot', price: 185, a: 4, d: 'Cobertura completa atrás' },
  midrise:   { n: 'Tiro medio', kind: 'bot', price: 185, a: 5, d: 'Sube hasta el ombligo' }
};
const STOCK = {
  andi:    ['sosten', 'triangulo', 'sleek', 'recogido', 'amarrable'],
  marini:  ['sosten', 'triangulo', 'clasico', 'sleek', 'recogido', 'cheeky', 'amarrable'],
  lola:    ['sosten', 'triangulo', 'clasico', 'sleek', 'recogido', 'midrise', 'amarrable'],
  inti:    ['triangulo', 'sleek', 'recogido', 'cheeky'],
  carusha: ['sosten', 'triangulo', 'sleek', 'recogido', 'amarrable']
};
const PIECES = [];
ORDER.forEach(p => STOCK[p].forEach(s => PIECES.push({ id: p + '-' + s, print: p, shape: s, kind: SHAPES[s].kind, img: P(p + '-' + s), price: SHAPES[s].price })));
const TOPS = PIECES.filter(x => x.kind === 'top');
const BOTS = PIECES.filter(x => x.kind === 'bot');
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const soldOut = id => { const s = [...id].reduce((a, c) => a + c.charCodeAt(0), 0); return s % 3 === 0 ? SIZES[s % 5] : 'XL'; };
const label = x => (x.kind === 'top' ? 'Top ' : 'Bottom ') + SHAPES[x.shape].n.toLowerCase() + ' ' + PRINTS[x.print].name;
const soles = n => 'S/ ' + n;
const dots = (n, on) => Array.from({ length: 5 }, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('');

/* Icons */
const IC = {
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 8h16M4 16h16"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="m15 5-7 7 7 7"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="m9 5 7 7-7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m5 12 4.5 4.5L19 7"/></svg>'
};

const NAV = {
  a: (count = 0) => `<nav class="nv nv-a"><div class="nv-l"><span class="nv-burger">${IC.menu}</span><a>Bikinis</a><a>Enteros</a><a>Hombre</a><a>Colecciones</a><a>Arma tu bikini</a></div>
    <div class="nv-logo">TIGRILO<small>SWIM</small></div>
    <div class="nv-r"><a class="nv-t">Journal</a><a class="nv-t">ES · S/</a><span>${IC.search}</span><span class="nv-bag">${IC.bag}<b>${count}</b></span></div></nav>`,
  b: (count = 0) => `<nav class="nv nv-b"><div class="nv-l"><span class="nv-burger">${IC.menu}</span><div class="nv-logo">TIGRILO<small>SWIM</small></div><span class="nv-est">Est. 2019 · Lima</span></div>
    <div class="nv-m"><a>Tienda</a><a>El atlas</a><a>Diario de campo</a><a>Nuestra historia</a></div>
    <div class="nv-r"><a class="nv-t">ES · S/</a><span class="nv-t nv-bagt">Bolsa (${count})</span><span class="nv-bag nv-bagi">${IC.bag}</span></div></nav>`,
  c: (count = 0) => `<nav class="nv nv-c"><div class="nv-l"><span class="nv-burger">${IC.menu}</span><a>Tienda</a><a>Colecciones</a><a>Hombre</a></div>
    <div class="nv-logo">TIGRILO<small>SWIM</small></div>
    <div class="nv-r"><a class="nv-t">Nuestra historia</a><span>${IC.search}</span><span class="nv-bag">${IC.bag}<b>${count}</b></span></div></nav>`,
  d: (count = 0) => `<div class="nv-ann">Envíos a todo el Perú</div><nav class="nv nv-d"><div class="nv-l"><span class="nv-burger">${IC.menu}</span><div class="nv-logo">TIGRILO</div><a>Estampados</a><a>Bikinis</a><a>Enteros</a><a>Arma tu bikini</a><a>Hombre</a><a>Historia</a></div>
    <div class="nv-r"><a class="nv-t nv-cur">PE · S/</a><a class="nv-t">Buscar</a><span class="nv-t">Bolsa (${count})</span><span class="nv-bag nv-bagi">${IC.bag}</span></div></nav>`
};

/* ---------- Combinator A: probador with arrows ---------- */
function combA(root) {
  const st = { t: TOPS.findIndex(x => x.id === 'andi-triangulo'), b: BOTS.findIndex(x => x.id === 'andi-amarrable'), tf: 'all', bf: 'all', size: { t: 'S', b: 'M' } };
  const list = k => (k === 't' ? TOPS : BOTS).map((x, i) => ({ x, i })).filter(o => (k === 't' ? st.tf : st.bf) === 'all' || o.x.shape === (k === 't' ? st.tf : st.bf));
  const step = (k, d) => { const L = list(k); let pos = L.findIndex(o => o.i === st[k]); if (pos < 0) pos = 0; st[k] = L[(pos + d + L.length) % L.length].i; draw(); };
  function row(k) {
    const arr = k === 't' ? TOPS : BOTS, L = list(k); let pos = L.findIndex(o => o.i === st[k]); if (pos < 0) { pos = 0; st[k] = L[0].i; }
    const prev = L[(pos - 1 + L.length) % L.length].x, cur = arr[st[k]], next = L[(pos + 1) % L.length].x;
    return `<button class="ca-ar" data-k="${k}" data-d="-1">${IC.l}</button>
      <div class="ca-trio"><img class="ca-side" src="${prev.img}" alt=""><img class="ca-cur ${k}" src="${cur.img}" alt="${label(cur)}"><img class="ca-side" src="${next.img}" alt=""></div>
      <button class="ca-ar" data-k="${k}" data-d="1">${IC.r}</button>
      <div class="ca-cap"><span>${label(cur)}</span><em>${pos + 1} / ${L.length}</em></div>`;
  }
  function sizes(k, x) {
    const so = soldOut(x.id);
    return SIZES.map(s => `<button class="sz ${st.size[k] === s ? 'on' : ''} ${so === s ? 'out' : ''}" data-k="${k}" data-s="${s}">${s}</button>`).join('');
  }
  function draw() {
    root.querySelector('.ca-row.t').innerHTML = row('t');
    root.querySelector('.ca-row.b').innerHTML = row('b');
    const t = TOPS[st.t], b = BOTS[st.b];
    root.querySelector('.ca-sum').innerHTML = `
      <div class="ca-line"><img src="${t.img}" alt=""><div><b>${label(t)}</b><span>${soles(t.price)}</span><div class="szs">${sizes('t', t)}</div></div></div>
      <div class="ca-line"><img src="${b.img}" alt=""><div><b>${label(b)}</b><span>${soles(b.price)}</span><div class="szs">${sizes('b', b)}</div></div></div>
      <div class="ca-tot"><span>Total del set</span><b>${soles(t.price + b.price)}</b></div>
      <button class="btn-a">Agregar el set</button><p class="ca-ship">Envío gratis en Lima</p>`;
    root.querySelector('.ca-sticky').innerHTML = `<div><small>${PRINTS[t.print].name} + ${PRINTS[b.print].name}</small><b>${soles(t.price + b.price)}</b></div><button class="btn-a">Agregar el set</button>`;
    root.querySelectorAll('[data-tf]').forEach(e => e.classList.toggle('on', e.dataset.tf === st.tf));
    root.querySelectorAll('[data-bf]').forEach(e => e.classList.toggle('on', e.dataset.bf === st.bf));
  }
  root.addEventListener('click', e => {
    const a = e.target.closest('.ca-ar'); if (a) return step(a.dataset.k, +a.dataset.d);
    const s = e.target.closest('.sz'); if (s && !s.classList.contains('out')) { st.size[s.dataset.k] = s.dataset.s; return draw(); }
    const tf = e.target.closest('[data-tf]'); if (tf) { st.tf = tf.dataset.tf; return draw(); }
    const bf = e.target.closest('[data-bf]'); if (bf) { st.bf = bf.dataset.bf; return draw(); }
    if (e.target.closest('.ca-match')) { const p = TOPS[st.t].print; const i = BOTS.findIndex(x => x.print === p && (st.bf === 'all' || x.shape === st.bf)); st.b = i >= 0 ? i : BOTS.findIndex(x => x.print === p); if (i < 0) st.bf = 'all'; draw(); }
  });
  draw();
}

/* ---------- Combinator B: lámina with chips, meters and model view ---------- */
function combB(root) {
  const st = { tp: 'andi', ts: 'triangulo', bp: 'carusha', bs: 'amarrable', view: 'prod' };
  const fix = () => { if (!STOCK[st.tp].includes(st.ts)) st.ts = STOCK[st.tp].find(s => SHAPES[s].kind === 'top'); if (!STOCK[st.bp].includes(st.bs)) st.bs = STOCK[st.bp].find(s => SHAPES[s].kind === 'bot'); };
  const chips = k => ORDER.map(p => `<button class="cb-chip ${st[k] === p ? 'on' : ''}" data-k="${k}" data-p="${p}"><i style="background-image:url(${P(p + '-sleek')})"></i><span>${PRINTS[p].name}</span></button>`).join('');
  const shapes = (k, p, kind) => STOCK[p].filter(s => SHAPES[s].kind === kind).map(s => `<button class="cb-pill ${st[k] === s ? 'on' : ''}" data-k="${k}" data-s="${s}">${SHAPES[s].n}</button>`).join('');
  function draw() {
    fix();
    const T = SHAPES[st.ts], B = SHAPES[st.bs], tp = PRINTS[st.tp], bp = PRINTS[st.bp];
    root.querySelector('.cb-plate').style.background = `linear-gradient(180deg, ${tp.plate} 0%, ${tp.plate} 48%, ${bp.plate} 52%, ${bp.plate} 100%)`;
    root.querySelector('.cb-prod').innerHTML = `
      <figure class="cb-fig t"><img src="${P(st.tp + '-' + st.ts)}" alt=""><figcaption><b>A</b> Top ${T.n.toLowerCase()}<br><em>${tp.name} · ${tp.note}</em></figcaption></figure>
      <figure class="cb-fig b"><img src="${P(st.bp + '-' + st.bs)}" alt=""><figcaption><b>B</b> Bottom ${B.n.toLowerCase()}<br><em>${bp.name} · ${bp.note}</em></figcaption></figure>`;
    root.querySelector('.cb-model').innerHTML = `<img src="${F(tp.model)}" alt=""><p>${tp.name} en modelo · Agua Dulce 2024</p>`;
    root.querySelector('.cb-plate').classList.toggle('model', st.view === 'model');
    root.querySelectorAll('.cb-tog button').forEach(b => b.classList.toggle('on', b.dataset.v === st.view));
    root.querySelector('.cb-tchips').innerHTML = chips('tp');
    root.querySelector('.cb-bchips').innerHTML = chips('bp');
    root.querySelector('.cb-tshapes').innerHTML = shapes('ts', st.tp, 'top');
    root.querySelector('.cb-bshapes').innerHTML = shapes('bs', st.bp, 'bot');
    root.querySelector('.cb-tmeter').innerHTML = `<span>Sujeción</span><span class="mt">${dots(5, T.b)}</span><span>Cobertura</span><span class="mt">${dots(5, T.a)}</span><p>${T.d}</p>`;
    root.querySelector('.cb-bmeter').innerHTML = `<span>Cobertura</span><span class="mt">${dots(5, B.a)}</span><p>${B.d}</p>`;
    root.querySelector('.cb-total').innerHTML = `<span>Top ${soles(T.price)} + Bottom ${soles(B.price)}</span><b>${soles(T.price + B.price)}</b>`;
  }
  root.addEventListener('click', e => {
    const c = e.target.closest('.cb-chip'); if (c) { st[c.dataset.k] = c.dataset.p; return draw(); }
    const s = e.target.closest('.cb-pill'); if (s) { st[s.dataset.k] = s.dataset.s; return draw(); }
    const v = e.target.closest('.cb-tog button'); if (v) { st.view = v.dataset.v; return draw(); }
  });
  draw();
}

/* ---------- Combinator C: flat-lay table per print ---------- */
function combC(root) {
  const st = { p: 'andi', t: 'andi-triangulo', b: 'andi-amarrable' };
  const rot = id => (([...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 9) - 4) * 1.4;
  function draw() {
    root.querySelectorAll('.cc-tab').forEach(t => t.classList.toggle('on', t.dataset.p === st.p));
    const items = PIECES.filter(x => x.print === st.p);
    root.querySelector('.cc-mesa').innerHTML = items.map(x => {
      const on = x.id === st.t || x.id === st.b;
      return `<button class="cc-pc ${x.kind} ${on ? 'on' : ''}" data-id="${x.id}" style="--r:${rot(x.id)}deg"><img src="${x.img}" alt="${label(x)}"><span class="cc-tag">${on ? IC.check : ''}${SHAPES[x.shape].n}<em>${soles(x.price)}</em></span></button>`;
    }).join('');
    const T = PIECES.find(x => x.id === st.t), B = PIECES.find(x => x.id === st.b);
    const line = (x, k) => x ? `<div class="cc-sel"><img src="${x.img}" alt=""><div><small>${k}</small><b>${SHAPES[x.shape].n} · ${PRINTS[x.print].name}</b><select><option>Talla S</option><option>Talla M</option><option>Talla L</option></select></div><span>${soles(x.price)}</span></div>` : `<div class="cc-sel empty"><small>${k}</small><b>Toca una pieza en la mesa</b></div>`;
    root.querySelector('.cc-panel').innerHTML = `<h4>Tu set</h4>${line(T, 'Top')}${line(B, 'Bottom')}
      <div class="cc-tot"><span>Total</span><b>${soles((T ? T.price : 0) + (B ? B.price : 0))}</b></div>
      <button class="btn-c">Agregar el set</button><p class="cc-note">Puedes elegir el top en un estampado y el bottom en otro.</p>`;
  }
  root.addEventListener('click', e => {
    const t = e.target.closest('.cc-tab'); if (t) { st.p = t.dataset.p; return draw(); }
    const pc = e.target.closest('.cc-pc'); if (pc) { const x = PIECES.find(y => y.id === pc.dataset.id); if (x.kind === 'top') st.t = st.t === x.id ? null : x.id; else st.b = st.b === x.id ? null : x.id; draw(); }
  });
  root.querySelector('.cc-tabs').innerHTML = ORDER.map(p => `<button class="cc-tab" data-p="${p}"><i style="background-image:url(${F(PRINTS[p].model)})"></i>${PRINTS[p].name}</button>`).join('');
  draw();
}

/* ---------- Small shared behaviours ---------- */
function bindCommon(scr) {
  scr.addEventListener('click', e => {
    const sz = e.target.closest('.szg .sz');
    if (sz && !sz.classList.contains('out')) { sz.parentElement.querySelectorAll('.sz').forEach(b => b.classList.remove('on')); sz.classList.add('on'); }
    const sw = e.target.closest('.swg i');
    if (sw) { sw.parentElement.querySelectorAll('i').forEach(b => b.classList.remove('on')); sw.classList.add('on'); }
    if (e.target.closest('[data-open]')) scr.querySelector('.' + e.target.closest('[data-open]').dataset.open).classList.add('open');
    if (e.target.closest('[data-close]')) e.target.closest('.panel').classList.remove('open');
    const th = e.target.closest('.thumbs img');
    if (th) { const main = scr.querySelector(th.closest('[data-main]').dataset.main); main.src = th.src; th.parentElement.querySelectorAll('img').forEach(i => i.classList.remove('on')); th.classList.add('on'); }
  });
}

/* Collections C: timeline slider */
const COLS = [
  { n: 'Alma', y: 2022, c: '#4f8580', t: 'Fundación', img: 'ink', d: 'Pintado a mano con tinta natural de caoba, sin trazos de lápiz.' },
  { n: 'Chicha', y: 2023, c: '#1f2c4c', t: 'Interrupción cultural', img: 'beads', d: 'Selva urbana, música y color fluorescente.' },
  { n: 'Agua Dulce', y: 2024, c: '#d9733a', t: 'Luz', img: 'inti-umbrella', d: 'Un homenaje al folklore y color peruano.' },
  { n: 'Risas del Cielo', y: 2025, c: '#c99a2e', t: 'Transformación', img: 'hammock', d: 'Dedicada a mis amigas del alma, distintas como las mariposas.' },
  { n: 'Hoja Nueva', y: 2026, c: '#5b6b38', t: 'Madurez', img: 'amazon-green', d: 'Cada traje de baño apoya la rehabilitación de felinos silvestres rescatados del tráfico ilegal.' },
  { n: 'Cacao', y: 2027, c: '#6a4330', t: 'Regeneración', img: null, d: 'Próximamente.' }
];
function colsC(root) {
  let i = 2;
  const draw = () => {
    const c = COLS[i];
    root.querySelector('.lc-panel').style.background = c.c;
    root.querySelector('.lc-panel').innerHTML = `<span class="lc-num">0${i + 1} / 06</span><h2>${c.n}</h2><p class="lc-y">${c.y} · ${c.t}</p><p class="lc-d">${c.d}</p><a class="lc-cta">${c.img ? 'Ver la colección' : 'Avísame cuando salga'}</a>`;
    root.querySelector('.lc-img').innerHTML = c.img ? `<img src="${F(c.img)}" alt="">` : `<div class="lc-soon" style="background:${c.c}"><span>Cacao</span><em>Verano 2027</em></div>`;
    root.querySelectorAll('.lc-tl button').forEach((b, k) => b.classList.toggle('on', k === i));
  };
  root.querySelector('.lc-tl').innerHTML = COLS.map(c => `<button><i style="background:${c.c}"></i><b>${c.y}</b><span>${c.n}</span></button>`).join('');
  root.addEventListener('click', e => {
    const b = e.target.closest('.lc-tl button'); if (b) { i = [...b.parentElement.children].indexOf(b); draw(); }
    const a = e.target.closest('.lc-ar'); if (a) { i = (i + +a.dataset.d + 6) % 6; draw(); }
  });
  draw();
}

/* ---------- Combinator D: la ficha de la propuesta ---------- */
function combD(root) {
  const st = { tp: 'andi', bp: 'andi', ts: 'sosten', bs: 'amarrable', size: { t: 'S', b: 'M' }, only: false };
  const fix = () => {
    if (!STOCK[st.tp].includes(st.ts)) st.ts = STOCK[st.tp].find(s => SHAPES[s].kind === 'top');
    if (!STOCK[st.bp].includes(st.bs)) st.bs = STOCK[st.bp].find(s => SHAPES[s].kind === 'bot');
  };
  const sws = (cur, k) => ORDER.map(p => `<button class="${p === cur ? 'on' : ''}" data-p="${p}"${k ? ` data-k="${k}"` : ''} title="${PRINTS[p].name}" style="background-image:url(${P(p + '-sleek')})"></button>`).join('');
  function blk(k) {
    const pp = k === 't' ? st.tp : st.bp, sh = k === 't' ? st.ts : st.bs, id = pp + '-' + sh, so = soldOut(id), kind = k === 't' ? 'top' : 'bot';
    return `<div class="hd"><img src="${P(id)}" alt=""><div><small>${k === 't' ? '1 · Top' : '2 · Bottom'}</small><b>${SHAPES[sh].n} ${PRINTS[pp].name}</b></div><span>${soles(SHAPES[sh].price)}</span></div>
      <div class="bsw">${sws(pp, k)}</div>
      <div class="pills">${STOCK[pp].filter(s => SHAPES[s].kind === kind).map(s => `<button class="${s === sh ? 'on' : ''}" data-k="${k}" data-s="${s}">${SHAPES[s].n}</button>`).join('')}</div>
      <div class="szs">${SIZES.map(z => `<button class="sz ${st.size[k] === z ? 'on' : ''} ${so === z ? 'out' : ''}" data-k="${k}" data-z="${z}">${z}</button>`).join('')}</div>`;
  }
  function draw() {
    fix();
    const T = SHAPES[st.ts], B = SHAPES[st.bs], same = st.tp === st.bp || st.only;
    root.querySelector('.cd-name').textContent = same ? PRINTS[st.tp].name : PRINTS[st.tp].name + ' + ' + PRINTS[st.bp].name;
    root.querySelector('.cd-sub').textContent = same ? PRINTS[st.tp].note : 'Mix & match';
    root.querySelector('.cd-sw').innerHTML = sws(st.tp === st.bp ? st.tp : '', '');
    root.querySelector('.cd-stack').innerHTML = `<img src="${P(st.tp + '-' + st.ts)}" alt=""><img class="${st.only ? 'off' : ''}" src="${P(st.bp + '-' + st.bs)}" alt="">`;
    root.querySelector('.cd-model').innerHTML = `<img src="${F(PRINTS[st.tp].model)}" alt=""><span>En modelo</span>`;
    root.querySelector('[data-k="t"].cd-blk').innerHTML = blk('t');
    const b = root.querySelector('[data-k="b"].cd-blk'); b.innerHTML = blk('b'); b.classList.toggle('off', st.only);
    const tot = T.price + (st.only ? 0 : B.price);
    root.querySelector('.cd-tot').innerHTML = `<span>Total (${st.only ? '1 pieza' : '2 piezas'})</span><b>${soles(tot)}</b>`;
  }
  root.addEventListener('click', e => {
    const sw = e.target.closest('.cd-sw button'); if (sw) { st.tp = st.bp = sw.dataset.p; return draw(); }
    const bs = e.target.closest('.bsw button'); if (bs) { st[bs.dataset.k === 't' ? 'tp' : 'bp'] = bs.dataset.p; return draw(); }
    const pl = e.target.closest('.pills button'); if (pl) { st[pl.dataset.k === 't' ? 'ts' : 'bs'] = pl.dataset.s; return draw(); }
    const z = e.target.closest('.szs .sz'); if (z && !z.classList.contains('out')) { st.size[z.dataset.k] = z.dataset.z; return draw(); }
  });
  root.querySelector('.cd-only input').addEventListener('change', e => { st.only = e.target.checked; draw(); });
  draw();
}

/* Product pages: pick a print, the photos and cutouts follow */
function prodSwitch(root) {
  const shape = root.dataset.pp; let p = root.dataset.p0;
  function draw() {
    const pr = PRINTS[p];
    root.querySelectorAll('.psw').forEach(w => { w.innerHTML = ORDER.map(q => { const ok = STOCK[q].includes(shape); return `<i class="${q === p ? 'on' : ''} ${ok ? '' : 'out'}" data-p="${q}" title="${PRINTS[q].name}${ok ? '' : ' · no viene en esta forma'}" style="background-image:url(${P(q + '-sleek')})"></i>`; }).join(''); });
    root.querySelectorAll('[data-tx]').forEach(e => { e.textContent = e.dataset.tx.replace('{P}', pr.name).replace('{N}', pr.note); });
    root.querySelectorAll('[data-desc]').forEach(e => { e.textContent = DESC[p]; });
    root.querySelectorAll('[data-f]').forEach(img => {
      const f = PHOTOS[p][+img.dataset.f];
      if (img.closest('.thumbs')) { img.style.display = f ? '' : 'none'; if (f) img.src = F(f); return; }
      const box = img.closest('figure') || img.parentElement;
      box.classList.toggle('nofoto', !f); if (f) img.src = F(f);
    });
    root.querySelectorAll('[data-c]').forEach(img => {
      const s = img.dataset.c, ok = s === 'short' ? SHORTS.includes(p) : STOCK[p].includes(s);
      (img.closest('.fl') || img.parentElement).style.display = ok ? '' : 'none';
      if (ok) img.src = P(s === 'short' ? 'short-' + p : p + '-' + s);
    });
    root.querySelectorAll('[data-only]').forEach(e => { e.style.display = e.dataset.only === p ? '' : 'none'; });
    root.querySelectorAll('.thumbs img').forEach((t, i) => t.classList.toggle('on', i === 0));
  }
  root.addEventListener('click', e => {
    const i = e.target.closest('.psw i'); if (!i) return;
    e.stopPropagation(); if (i.classList.contains('out')) return;
    p = i.dataset.p; draw();
  });
  draw();
}

/* ---------- Build: one alternative per section, built the first time it is shown ---------- */
function render(alt) {
  if (alt.dataset.built) return;
  alt.dataset.built = 1;
  const d = alt.dataset, tpl = document.getElementById(d.t);
  alt.innerHTML = `<div class="cap"><span><b>${d.l} · ${d.n}.</b> Inspiración: ${d.ref}.</span>${d.try ? `<span class="try">${d.try}</span>` : ''}</div>
    <div class="stage"><div><div class="desk"><div class="bar"><i></i><i></i><i></i><span>tigriloswim.com</span></div><div class="scr"></div></div></div>
    <div class="ph"><div class="mob"><div class="mob-in"><div class="scr"></div></div></div></div></div>`;
  const html = tpl.innerHTML.replace(/__X__/g, IC.x).replace(/__L__/g, IC.l).replace(/__R__/g, IC.r).replace(/__CHECK__/g, IC.check);
  alt.querySelectorAll('.scr').forEach(scr => {
    scr.innerHTML = html;
    scr.querySelectorAll('.navslot').forEach(n => { n.outerHTML = NAV[n.dataset.v](+n.dataset.count || 0); });
    bindCommon(scr);
    const c = scr.querySelector('[data-comb]');
    if (c) ({ a: combA, b: combB, c: combC, d: combD })[c.dataset.comb](c);
    const lc = scr.querySelector('.lc'); if (lc) colsC(lc);
    const pp = scr.querySelector('[data-pp]'); if (pp) prodSwitch(pp);
  });
}
function show(sec, L) {
  sec.querySelectorAll('.alt').forEach(a => { const on = a.dataset.l === L; if (on) render(a); a.classList.toggle('on', on); });
  sec.querySelectorAll('.bd-tabs button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  fit();
}
function build() {
  document.querySelectorAll('.sec').forEach(sec => {
    const alts = [...sec.querySelectorAll('.alt')];
    sec.querySelector('.bd-tabs').innerHTML = alts.map(a => `<button data-l="${a.dataset.l}"><i>${a.dataset.l}</i>${a.dataset.n}</button>`).join('');
    sec.querySelector('.bd-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(sec, b.dataset.l); });
    show(sec, 'A');
  });
  document.querySelectorAll('[data-all]').forEach(b => b.addEventListener('click', () => document.querySelectorAll('.sec').forEach(sec => show(sec, b.dataset.all))));
}
function fit() {
  document.querySelectorAll('.alt.on .desk .scr').forEach(s => s.style.zoom = s.parentElement.clientWidth / 1440);
  document.querySelectorAll('.alt.on .mob .scr').forEach(s => s.style.zoom = s.parentElement.clientWidth / 390);
}
window.addEventListener('resize', fit);
document.addEventListener('DOMContentLoaded', build);
