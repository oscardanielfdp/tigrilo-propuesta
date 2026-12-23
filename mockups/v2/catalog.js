/* Overrides on her store feed (data.js), loaded after cacao.js and before site.js. Round of 2026-12-17.
   1. Hoja Nueva and Mariposa flats she uploaded on 2026-12-15, in her Photoshop frame (same scale as Cacao).
      Amelia, Leah and Nahla sleek and clásico are cut from her store flats and placed in the same frame (2026-12-18).
   2. Flats, main photo and second photo of each piece, checked one by one on 2026-12-22 (v2.16).
   3. Alma and Chicha hidden for now. They stay in data.js and in ARCHIVE: in Shopify they are switched off, not deleted. */
(() => {
  const NOACC = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  /* Illari triángulo and sleek (Carito, 2026-12-22): flats in her Drive, not in her store yet. Price and sizes are examples,
     taken from the same models in Mariposa. No photo on model yet, so there is nothing to swipe to */
  const add = (after, x) => PRODS.splice(PRODS.findIndex(y => y.id === after) + 1, 0, { p: 'illari', pn: 'Illari', col: 'butterfly', img: [], alt: null, cut: '', ...x });
  add('illari-strapless-bandeau-top', { id: 'illari-triangle-top', kind: 'top', shape: 'triángulo', price: 185, sizes: [['XS', 1], ['S', 1], ['M', 1], ['L', 1], ['XL', 1]] });
  add('illari-gathered-bottom-pre-order', { id: 'illari-sleek-bottom', kind: 'bot', shape: 'sleek', price: 165, sizes: [['S', 1], ['M', 1], ['L', 1]] });
  /* cutouts that exist in img/products/, made with crop-flats.py --mode frame */
  const FLATS = {
    azura: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'recogido', 'sleek'],
    kira: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'sleek'],
    mara: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'recogido', 'sleek'],
    margarita: ['triangulo', 'amarrable', 'clasico', 'recogido', 'sleek'],
    amelia: ['triangulo', 'sleek', 'clasico'], illari: ['bandeau', 'triangulo', 'recogido', 'sleek'], kaikene: ['triangulo', 'amarrable'], kusi: ['bandeau', 'recogido'],
    leah: ['triangulo', 'amarrable', 'sleek', 'clasico'], nahla: ['triangulo', 'sleek', 'clasico'], ninakene: ['triangulo', 'amarrable'], sami: ['bandeau', 'recogido'],
    tamarakene: ['triangulo', 'amarrable'], thalia: ['triangulo', 'amarrable', 'clasico', 'sleek']
  };
  PRODS.forEach(x => {
    if (!['hoja-nueva', 'butterfly'].includes(x.col) || !['top', 'bot'].includes(x.kind)) return;
    const s = NOACC(x.shape);
    if ((FLATS[x.p] || []).includes(s)) x.cut = x.p + '-' + s;
  });
  /* Agua Dulce: Andi tiro alto, cut from her store flat (2026-12-18) */
  const andi = PRODS.find(y => y.p === 'andi' && y.kind === 'bot' && y.shape === 'tiro alto');
  if (andi) andi.cut = 'andi-midrise';
  /* Agua Dulce bottoms checked one by one against her store photos (2026-12-22): Lola and Marini "clásico" were showing
     the "tiro alto" flat. Each model has its own flat now, and Marini tiro alto and Inti clásico have theirs (her 2024 flats). */
  const cutOf = (p, shape, cut) => { const x = PRODS.find(y => y.p === p && y.kind === 'bot' && y.shape === shape); if (x) x.cut = cut; };
  cutOf('lola', 'clásico', 'lola-classic'); cutOf('lola', 'tiro alto', 'lola-tiroalto');
  cutOf('marini', 'clásico', 'marini-classic'); cutOf('marini', 'tiro alto', 'marini-tiroalto');
  cutOf('inti', 'clásico', 'inti-classic');
  /* 3. One-pieces (2026-12-22): model photo, whole head, cut above the knee, same height and margins in all 15.
     `photo` is the front, `alt` the back. `skip` are the store photos they come from, so the gallery does not repeat them.
     The square-neck "Full" is another model, added below. */
  const I = '../img/photos/', ONE = { deportivo: 'deportivo', 'con nudo': 'nudo', 'un hombro': 'hombro' };
  const BACK = { 'mara-deportivo': 2, 'margarita-deportivo': 3, 'kira-deportivo': 2, 'azura-deportivo': 2, 'mara-nudo': 1, 'margarita-nudo': 3, 'kira-nudo': 1, 'azura-nudo': 3, 'mara-hombro': 3, 'margarita-hombro': 2, 'kira-hombro': 2, 'azura-hombro': 3, 'sami-hombro': 2, 'kusi-hombro': 1, 'illari-hombro': 2 };
  PRODS.filter(x => x.kind === 'one').forEach(x => {
    const k = x.p + '-' + ONE[x.shape];
    x.photo = I + 'entera-' + k + '.jpg'; x.alt = I + 'entera-' + k + '-b.jpg'; x.skip = [0, BACK[k]];
  });
  /* Full (Carito, 2026-12-22): its own model, S/ 399 as she wrote. Sizes are an example, copied from the deportivo of the same print.
     Her flat photo is the main one. No photo on model yet. Not in her store: to be created in Shopify */
  ['azura', 'mara', 'margarita'].forEach(p => {
    const i = PRODS.findIndex(y => y.p === p && y.shape === 'deportivo'), d = PRODS[i];
    PRODS.splice(i + 1, 0, { ...d, id: p + '-full-one-piece', shape: 'full', price: 399, img: [], cut: '', photo: I + 'entera-' + p + '-full.jpg', alt: null, skip: [] });
  });
  /* 4. Second photo of each top and bottom (hover on a computer, swipe on a phone): the front view on model of that same model.
     Position in her store photos. null: she has no photo of that model on someone yet, so there is nothing to swipe to. */
  const ALT = {
    'mara bot clásico': 1, 'margarita bot recogido': 2, 'margarita top bandeau': 2, 'kira bot recogido': 1,
    'leah bot amarrable': 2, 'amelia bot amarrable': 1, 'nahla bot amarrable': 2, 'tamarakene bot amarrable': 1, 'ninakene bot amarrable': 2, 'kaikene bot amarrable': 2,
    'marini bot amarrable': 3, 'marini bot tiro alto': null, 'inti top triángulo': 1, 'inti bot clásico': 2, 'inti bot cheeky': 1,
    'lola top triángulo': 2, 'lola top sostén': 2, 'lola bot amarrable': 1, 'lola bot tiro alto': null, 'lola bot clásico': 4,
    'andi top triángulo': 5, 'andi top sostén': 3, 'marini top sostén': 3, 'andi bot tiro alto': null, 'andi bot amarrable': 1
  };
  ['thalia', 'leah', 'amelia', 'nahla'].forEach(p => ['sleek', 'clásico'].forEach(s => { ALT[p + ' bot ' + s] = null; }));
  PRODS.filter(x => x.kind === 'top' || x.kind === 'bot').forEach(x => {
    const k = x.p + ' ' + x.kind + ' ' + x.shape;
    if (k in ALT) x.alt = ALT[k] === null ? null : x.img[ALT[k]] + '?width=900';
  });
  /* 5. Pieces without a flat yet: the whole model instead of a tight detail, framed like the one-pieces */
  [['margarita', 'top', 'bandeau'], ['kira', 'bot', 'recogido'], ['amelia', 'bot', 'amarrable'], ['nahla', 'bot', 'amarrable']].forEach(([p, k, s]) => {
    const x = PRODS.find(y => y.p === p && y.kind === k && y.shape === s); if (x) x.photo = I + 'pieza-' + p + '-' + s + '.jpg';
  });
  /* Alma and Chicha: hidden, not deleted */
  const HIDE = ['alma', 'chicha'];
  window.ARCHIVE = PRODS.filter(x => HIDE.includes(x.col));
  for (let i = PRODS.length - 1; i >= 0; i--) if (HIDE.includes(PRODS[i].col)) PRODS.splice(i, 1);
  for (let i = COLS.length - 1; i >= 0; i--) if (HIDE.includes(COLS[i].h)) COLS.splice(i, 1);
})();
