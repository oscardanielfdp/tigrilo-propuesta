/* Cacao (SS27): the 14 floating flats (6 prints since Aurelia 2 became the back of Aurelia) Carito sent on 2026-12-14 (Drive "01. Flotantes - Bikinis").
   Loaded after data.js and before site.js, so the shop, Arma tu bikini, product pages and cart treat it like any collection.
   Prices are hers (she confirmed them on 2026-12-15). Sizes are examples until the collection is in Shopify.
   Model photos: her e-commerce front views of 2026-12-17 (img/cacao/ecom-*.jpg) first, then the cover and beadwork details. */
(() => {
  const I = f => '../img/cacao/' + f;
  const PH = ['portada.jpg', 'detalle-1.jpg', 'detalle-2.jpg', 'detalle-3.jpg', 'detalle-4.jpg', 'detalle-5.jpg', 'detalle-6.jpg'].map(I);
  /* e-commerce photos per print. Aurelia: celeste side, both sides mixed, vino side */
  const ECOM = { aurelia: ['aurelia', 'aurelia-mix', 'aurelia-vino'], flora: ['flora'], nativa: ['nativa'], solana: ['solana'], torampi: ['torampi'], valentina: ['valentina'] };
  const SZ = () => [['XS', 1], ['S', 1], ['M', 1], ['L', 1], ['XL', 1]];
  const PRICE = { 'triángulo': 185, 'clásico': 165, amarrable: 185 };
  const EN = { 'triángulo': 'triangle-top', 'clásico': 'classic-bottom', amarrable: 'tie-on-bottom' };
  const CUT = { 'triángulo': 'triangulo', 'clásico': 'clasico', amarrable: 'amarrable' };
  /* print key, name, bottom shape (every print has the triangle top).
     2026-12-15: Aurelia and "Aurelia 2" are the same reversible bikini, front and back. The back photo is in `back`. */
  const REVB = { aurelia: 'aurelia2', solana: 'solana2' }; /* Solana's red side arrived on 2026-12-15 (SOLANA2_*) */
  const LIST = [['aurelia', 'Aurelia', 'clásico'], ['flora', 'Flora', 'clásico'], ['nativa', 'Nativa', 'amarrable'], ['solana', 'Solana', 'clásico'], ['torampi', 'Torampi', 'clásico'], ['valentina', 'Valentina', 'amarrable']];
  const out = [];
  LIST.forEach(([p, pn, bot], i) => {
    const img = ECOM[p].map(f => I('ecom-' + f + '.jpg')).concat(PH.slice(i % PH.length), PH.slice(0, i % PH.length));
    [['top', 'triángulo'], ['bot', bot]].forEach(([kind, shape]) => {
      const id = p + '-' + EN[shape] + '-cacao';
      out.push({ id, p, pn, col: 'cacao', kind, shape, price: PRICE[shape], sizes: SZ(), img, cut: p + '-' + CUT[shape], back: REVB[p] ? REVB[p] + '-' + CUT[shape] : undefined });
      FEAT[id] = { f: ['Hecho con fibras recicladas', 'Flores de mostacilla hechas a mano en las tiras'].concat(['aurelia', 'solana'].includes(p) ? ['Reversible: dos colores en una sola pieza'] : []), pre: true };
    });
  });
  COLS.unshift({ h: 'cacao', n: 'Cacao', y: '2026', line: 'Inspirada en el cacao: sus colores vibrantes, sus texturas y sus flores delicadas.' });
  PRODS.unshift(...out);
})();
