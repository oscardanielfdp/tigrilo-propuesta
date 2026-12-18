/* Overrides on her store feed (data.js), loaded after cacao.js and before site.js. Round of 2026-12-17.
   1. Hoja Nueva and Mariposa flats she uploaded on 2026-12-15, in her Photoshop frame (same scale as Cacao).
      Amelia, Leah and Nahla sleek and clásico are cut from her store flats and placed in the same frame (2026-12-18).
   2. The "Full One Piece" flats (Azura, Mara, Margarita) as the product photo of each "Entero deportivo".
   3. Alma and Chicha hidden for now. They stay in data.js and in ARCHIVE: in Shopify they are switched off, not deleted. */
(() => {
  const NOACC = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  /* cutouts that exist in img/products/, made with crop-flats.py --mode frame */
  const FLATS = {
    azura: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'recogido', 'sleek'],
    kira: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'sleek'],
    mara: ['triangulo', 'bandeau', 'amarrable', 'clasico', 'recogido', 'sleek'],
    margarita: ['triangulo', 'amarrable', 'clasico', 'recogido', 'sleek'],
    amelia: ['triangulo', 'sleek', 'clasico'], illari: ['bandeau', 'recogido'], kaikene: ['triangulo', 'amarrable'], kusi: ['bandeau', 'recogido'],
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
  /* one-pieces keep the zoomed-out model photo, except the three "Full" she sent with background */
  ['azura', 'mara', 'margarita'].forEach(p => {
    const x = PRODS.find(y => y.p === p && y.kind === 'one' && y.shape === 'deportivo');
    if (x) x.photo = '../img/photos/entero-full-' + p + '.jpg';
  });
  /* Alma and Chicha: hidden, not deleted */
  const HIDE = ['alma', 'chicha'];
  window.ARCHIVE = PRODS.filter(x => HIDE.includes(x.col));
  for (let i = PRODS.length - 1; i >= 0; i--) if (HIDE.includes(PRODS[i].col)) PRODS.splice(i, 1);
  for (let i = COLS.length - 1; i >= 0; i--) if (HIDE.includes(COLS[i].h)) COLS.splice(i, 1);
})();
