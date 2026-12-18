/* Country, currency and language selector (2026-12-18). Loaded after site.js.
   Perú shows S/, Estados Unidos shows US$ (example conversion, see soles() in site.js, until she sets her prices per region).
   English translates the interface: menus, buttons, titles, filters, bag. Her long texts stay in Spanish until she sends her English version.
   In Shopify this is Markets (fixed prices per market) and Translate & Adapt. */
(() => {
  const SHAPE = { 'triángulo': 'Triangle', 'clásico': 'Classic', 'amarrable': 'Tie-On', 'bandeau': 'Bandeau', 'sleek': 'Sleek', 'recogido': 'Gathered', 'deportivo': 'Sport', 'con nudo': 'Knotted', 'un hombro': 'One-Shoulder', 'sostén': 'Bra', 'tiro alto': 'Mid-Rise', 'cheeky': 'Cheeky' };
  const KINDEN = { Top: 'Top', Bottom: 'Bottom', Entero: 'One-Piece' };
  const D = {
    'Envíos a todo el Perú': 'Shipping across Peru', 'Envío gratis en Lima': 'Free shipping in Lima', 'Regístrate y recibe 10% OFF en tu primera compra': 'Sign up and get 10% OFF your first order',
    'Mujer': 'Women', 'Bikinis': 'Bikinis', 'Enteras': 'One-pieces', 'Arma tu bikini': 'Build your bikini', 'Ropa': 'Clothing', 'Pronto': 'Soon', 'Hombre': 'Men', 'Accesorios': 'Accessories',
    'Pareos': 'Sarongs', 'Calzado': 'Footwear', 'Carteras': 'Bags', 'Para aventuras': 'For adventures', 'Selección Tigrilo': 'Tigrilo picks', 'Colecciones': 'Collections', 'Historia': 'Our story', 'Collabs': 'Collabs',
    'Telas recicladas': 'Recycled fabrics', 'Producción ética': 'Ethical production', 'Liderado por mujeres': 'Women-led', 'Detalles hechos a mano': 'Handmade details',
    'Inspirado en los colores del Perú.': 'Inspired by the colours of Peru.', 'Todos nuestros bikinis están hechos con materiales reciclados y confeccionados por mujeres en Perú.': 'All our bikinis are made from recycled materials and sewn by women in Peru.',
    'Ver bikinis': 'Shop bikinis', 'Comprar Hoja Nueva': 'Shop Hoja Nueva', 'Video de campaña': 'Campaign video', 'Inspirado en la Amazonía.': 'Inspired by the Amazon.', 'Diseñado para protegerla.': 'Designed to protect it.',
    'Lo nuevo · Cacao Sunset': 'New in · Cacao Sunset', 'Compra el set por estampado.': 'Shop the set by print.', 'Ver la colección': 'See the collection',
    'El top y el bottom van por separado. Elige forma y talla de cada pieza.': 'Top and bottom are sold separately. Choose the style and size of each piece.', 'Abrir en página completa': 'Open full page',
    'Producto': 'Product', 'En modelo': 'On model', 'Reversible': 'Reversible', 'Guía de tallas': 'Size guide', 'Agregar el set': 'Add the set', 'Agregar a la bolsa': 'Add to bag', 'Ver la ficha completa': 'See full details',
    'Cada una pinta una parte del Perú y de la Amazonía.': 'Each one paints a part of Peru and the Amazon.', 'Ver todas las colecciones': 'See all collections',
    'Video · Artesanas Shipibo-Konibo': 'Video · Shipibo-Konibo artisans', 'Nuestra historia': 'Our story', 'Sin ellas este sueño no sería posible.': 'Without them this dream would not be possible.', 'Conocer la historia': 'Read our story',
    'Así lo usan': 'How you wear it', 'Regístrate y recibe 10% OFF': 'Sign up and get 10% OFF', 'en tu primera compra': 'your first order', 'Colecciones nuevas e historias del estudio.': 'New collections and stories from the studio.', 'Suscribirme': 'Subscribe',
    'Tienda': 'Shop', 'Ayuda': 'Help', 'Envíos y cambios': 'Shipping and exchanges', 'Contacto y WhatsApp': 'Contact and WhatsApp', 'Notas del estudio': 'Studio notes', 'Dónde encontrarnos': 'Where to find us',
    'Tu bolsa': 'Your bag', 'Tu bolsa está vacía.': 'Your bag is empty.', 'Aquí va tu video.': 'Your video goes here.', 'Se carga solo cuando lo tocan.': 'It loads only when tapped.',
    'Todos los estampados, cada uno con su foto en modelo. Filtra por pieza, estilo o color.': 'Every print, each with its photo on model. Filter by piece, style or colour.',
    'Todo': 'All', 'Tops': 'Tops', 'Bottoms': 'Bottoms', 'Estilo': 'Style', 'Todos los estilos': 'All styles', 'Color': 'Colour', 'Todos los colores': 'All colours', 'Quitar filtros': 'Clear filters', 'Ver más estampados': 'See more prints', 'Agregar rápido': 'Quick add',
    'Verde': 'Green', 'Azul': 'Blue', 'Turquesa': 'Turquoise', 'Rosa': 'Pink', 'Naranja': 'Orange', 'Amarillo': 'Yellow', 'Rojo': 'Red', 'Vino': 'Wine', 'Tierra': 'Earth', 'Blanco': 'White',
    'Ropas de baño enteras de todas las colecciones.': 'One-piece swimsuits from every collection.',
    'Elige el estampado y combina el top y el bottom que quieras, cada uno en su talla.': 'Choose the print and combine any top and bottom, each in its own size.', 'Elige el estampado': 'Choose the print', 'Cambia el modelo o el estampado con las flechas': 'Change the style or the print with the arrows', 'Elige la talla de cada pieza': 'Choose the size of each piece',
    'Colaboraciones': 'Collaborations', 'Botellas Recicladas': 'Recycled bottles', 'POR CADA BIKINI': 'PER BIKINI', 'Conservación': 'Conservation', 'Compromiso con': 'Commitment to', 'la Amazonía': 'the Amazon', 'Carito, fundadora': 'Carito, founder',
    'Misión': 'Mission', 'Visión': 'Vision', 'Alianzas creativas': 'Creative partnerships', 'Ver las collabs': 'See the collabs', 'Ver todas': 'See all', 'Ver los shorts': 'See the shorts',
    'Shorts reversibles, junto a Adventure Seeker.': 'Reversible shorts, with Adventure Seeker.', 'La historia de Hombre': 'The story of Men', 'Shorts reversibles': 'Reversible shorts',
    'Hecho en Perú': 'Made in Peru', 'Detalles': 'Details', 'Tela y cuidado': 'Fabric and care', 'Hecho a mano': 'Handmade', 'Para el mar': 'For the sea', 'Completa el look': 'Complete the look',
    'Un bikini equivale a unas 8 botellas recicladas.': 'One bikini is about 8 recycled bottles.', 'Confeccionado por mujeres en Perú.': 'Sewn by women in Peru.', 'Kené y mostacillas de artesanas Shipibo-Konibo.': 'Kené and beadwork by Shipibo-Konibo artisans.', 'Protección UV. Resiste el cloro y el agua de mar.': 'UV protection. Resists chlorine and sea water.',
    'Quitar': 'Remove', 'Te puede servir': 'You may also like', 'Pareo': 'Sarong', 'Completa tu look': 'Complete your look', 'Subtotal': 'Subtotal', 'Total': 'Total', 'Ir a pagar': 'Checkout',
    'Envío gratis en Lima. En otras ciudades se calcula con tu dirección al pagar.': 'Free shipping in Lima. Other cities are calculated with your address at checkout.',
    'Envíos a todo el Perú. Gratis en Lima. La guía de tallas está junto a cada pieza.': 'Shipping across Peru. Free in Lima. The size guide is next to each piece.',
    'Elige al menos una pieza': 'Choose at least one piece',
    'Tigrilo Swim · Perú': 'Tigrilo Swim · Peru', 'Aquí va tu misión.': 'Your mission goes here.', 'Aquí va tu visión.': 'Your vision goes here.', 'Creemos en crear con propósito.': 'We believe in creating with purpose.',
    'Cada colección pinta una parte de la Amazonía y del Perú. Las anteriores siguen a la venta mientras queden piezas.': 'Each collection paints a part of the Amazon and Peru. Earlier ones stay on sale while pieces last.',
    'Hecho con fibras recicladas': 'Made with recycled fibres', 'Flores de mostacilla hechas a mano en las tiras': 'Handmade beaded flowers on the straps', 'Reversible: dos colores en una sola pieza': 'Reversible: two colours in one piece',
    'Tela de fibras recicladas, suave y elástica.': 'Soft, stretchy recycled-fibre fabric.', 'Enjuagar con agua fría después de usar. Lavar a mano y secar a la sombra.': 'Rinse in cold water after wearing. Hand wash and dry in the shade.',
    'Protección UV': 'UV protection', 'Resistente al cloro y al agua de mar': 'Resists chlorine and sea water', 'Una parte de cada venta apoya a Hoja Nueva': 'Part of every sale supports Hoja Nueva',
    'Tiras regulables': 'Adjustable straps', 'Copas removibles': 'Removable cups', 'Mostacillas hechas a mano por artesanas Shipibo-Konibo': 'Beadwork handmade by Shipibo-Konibo artisans', 'Un bikini equivale a unas 8 botellas recicladas': 'One bikini is about 8 recycled bottles',
    '@Menú': 'Menu', '@Buscar': 'Search', '@Bolsa': 'Bag', '@Ver el otro lado': 'See the other side', '@Anterior': 'Previous', '@Siguiente': 'Next', '@Tu correo': 'Your email', '@Cerrar': 'Close', '@Cerrar video': 'Close video', '@Pieza': 'Piece', '@Talla': 'Size', '@Quitar uno': 'Remove one', '@Agregar uno': 'Add one', '@Ver foto': 'See photo', '@Colecciones': 'Collections', '@Foto del otro lado en camino': 'Photo of the other side coming soon'
  };
  /* capitalised shape names (filters and pills) */
  Object.entries(SHAPE).forEach(([es, en]) => { D[es[0].toUpperCase() + es.slice(1)] = en; });
  const NAME = /\b(Top|Bottom|Entero) (triángulo|clásico|amarrable|bandeau|sleek|recogido|deportivo|con nudo|un hombro|sostén|tiro alto|cheeky) ([A-ZÁÉÍÓÚ][\wáéíóúñ]*(?: [A-ZÁÉÍÓÚ][\wáéíóúñ]*)*)/g;
  const names = t => t.replace(NAME, (m, k, sh, pn) => `${pn} ${SHAPE[sh]} ${KINDEN[k]}`).replace(/\bShort reversible ([A-Z][\w ]*[\w])/g, '$1 Reversible Short');
  const RULES = [
    [/^(\d+) piezas? · desde (.+)$/, (m, n, p) => `${n} ${n === '1' ? 'piece' : 'pieces'} · from ${p}`],
    [/^(\d+) piezas?( ·)?$/, (m, n, d) => `${n} ${n === '1' ? 'piece' : 'pieces'}${d || ''}`],
    [/^Total \((\d+) piezas?\)$/, (m, n) => `Total (${n} ${n === '1' ? 'piece' : 'pieces'})`],
    [/^Viendo (\d+) de (\d+) (estampados?|piezas?)$/, (m, a, b, w) => `Showing ${a} of ${b} ${w.startsWith('estampado') ? 'prints' : 'pieces'}`],
    [/^Colección (.+?) · (SS\d+)$/, (m, c, ss) => `${c} Collection · ${ss}`],
    [/^Estampado · (.+)$/, (m, p) => `Print · ${p}`],
    [/^Estampado (.+)$/, (m, p) => `${p} print`],
    [/^Conocer la colección (.+)$/, (m, c) => `Discover the ${c} collection`],
    [/^Del mismo estampado y de la colección (.+)\.$/, (m, c) => `Same print, and more from the ${c} collection.`],
    [/^Ver todo (.+)$/, (m, c) => `See all ${c}`], [/^Ver solo (.+)$/, (m, c) => `See only ${c}`], [/^Ver (Cacao|Hoja Nueva|Mariposa|Agua Dulce|Hombre)$/, (m, c) => `See ${c}`],
    [/^(.+) · Ver el set$/, (m, c) => `${c} · See the set`], [/^(.+) · Ver el short$/, (m, c) => `${c} · See the short`],
    [/^Set (.+)$/, (m, p) => `${p} set`],
    [/^Elegir talla de (.+)$/, (m, x) => `Choose size for ${names(x)}`], [/^Incluir (.+)$/, (m, x) => `Include ${names(x)}`],
    [/^(.+), talla (\w+), agregado$/, (m, x, z) => `${names(x)}, size ${z}, added`],
    [/^Completa el set (.+)$/, (m, p) => `Complete the ${p} set`]
  ];
  const tr = (t, attr) => {
    const k = (attr ? '@' : '') + t;
    if (D[k]) return D[k];
    for (const [re, f] of RULES) if (re.test(t)) return t.replace(re, f);
    const n = names(t).replace(/Colección ([^·]+?) · (SS\d+)/g, '$1 Collection · $2');
    return n !== t ? n : null;
  };
  const LBL = { pe: ['PE', 'S/', 'Perú'], us: ['US', 'US$', 'Estados Unidos'] };
  const label = () => `${LBL[LOC][0]} · ${LBL[LOC][1]} · ${LANG.toUpperCase()}`;
  /* the pill becomes a button that opens the selector */
  $$('.cur').forEach(el => { const b = document.createElement('button'); b.className = 'cur'; b.type = 'button'; b.dataset.loc = ''; b.setAttribute('aria-haspopup', 'true'); b.textContent = label(); el.replaceWith(b); });
  const pop = document.createElement('div');
  pop.className = 'locpop'; pop.id = 'locpop'; pop.hidden = true;
  pop.innerHTML = `<b>${LANG === 'en' ? 'Country and currency' : 'País y moneda'}</b>
    ${['pe', 'us'].map(c => `<button data-setloc="${c}" class="${LOC === c ? 'on' : ''}">${LANG === 'en' && c === 'pe' ? 'Peru' : LANG === 'en' && c === 'us' ? 'United States' : LBL[c][2]} <span>${LBL[c][1]}</span></button>`).join('')}
    <b>${LANG === 'en' ? 'Language' : 'Idioma'}</b>
    ${[['es', 'Español'], ['en', 'English']].map(([l, n]) => `<button data-setlang="${l}" class="${LANG === l ? 'on' : ''}">${n}</button>`).join('')}
    ${LOC === 'us' ? `<small>${LANG === 'en' ? 'Example US$ prices.' : 'Precios en US$ de ejemplo.'}</small>` : ''}`;
  document.body.appendChild(pop);
  const place = btn => { const r = btn.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + 'px'; pop.style.left = Math.max(12, Math.min(innerWidth - 232, r.right - 220)) + 'px'; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-loc],[data-setloc],[data-setlang]');
    if (!b) { if (!e.target.closest('#locpop')) pop.hidden = true; return; }
    if (b.hasAttribute('data-loc')) { e.stopPropagation(); place(b); pop.hidden = !pop.hidden; return; }
    sessionStorage.setItem('tg-cart', JSON.stringify(cart));
    if (b.dataset.setloc) localStorage.setItem('tg-loc', b.dataset.setloc);
    if (b.dataset.setlang) localStorage.setItem('tg-lang', b.dataset.setlang);
    location.reload();
  }, true);
  addEventListener('scroll', () => { pop.hidden = true; }, { passive: true });
  $$('.foot .bt span').forEach(sp => { if (/^Perú · S\/$/.test(sp.textContent.trim())) sp.textContent = `${LANG === 'en' && LOC === 'pe' ? 'Peru' : LANG === 'en' ? 'United States' : LBL[LOC][2]} · ${LBL[LOC][1]}`; });
  if (LANG !== 'en') return;
  document.documentElement.lang = 'en';
  const ATTRS = ['aria-label', 'title', 'placeholder'];
  const fixNode = n => {
    if (n.nodeType === 3) {
      const t = n.nodeValue.trim(); if (!t || !/[a-záéíóúñ]/i.test(t)) return;
      const e = tr(t); if (e && e !== t) n.nodeValue = n.nodeValue.replace(t, e);
      return;
    }
    if (n.nodeType !== 1 || n.closest('script,style,#cpins')) return;
    ATTRS.forEach(a => { const v = n.getAttribute && n.getAttribute(a); if (v) { const e = tr(v, true) || tr(v); if (e && e !== v) n.setAttribute(a, e); } });
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let c; while ((c = w.nextNode())) { if (c.nodeType === 3) fixNode(c); else ATTRS.forEach(a => { const v = c.getAttribute(a); if (v) { const e = tr(v, true) || tr(v); if (e && e !== v) c.setAttribute(a, e); } }); }
  };
  let busy = false;
  const run = muts => { if (busy) return; busy = true; muts.forEach(m => { if (m.type === 'characterData') fixNode(m.target); else m.addedNodes.forEach(fixNode); }); busy = false; };
  fixNode(document.body);
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
