/* Tigrilo v2 working prototype: views, interactions and the guide notes layer.
   Product data, prices, stock and photos come from data.js (her live store). Spanish copy per print in STORY and FEAT. */
const P = n => '../img/products/' + n + '.webp?v=2.21';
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
/* country and language, chosen in the selector (i18n.js). US$ prices are an example conversion until she sets hers per region */
const LOC = localStorage.getItem('tg-loc') === 'us' ? 'us' : 'pe';
const LANG = localStorage.getItem('tg-lang') === 'en' ? 'en' : 'es';
if (LOC === 'us') PRODS.forEach(x => { x.price = Math.round(x.price / 3.75); });
const soles = n => (LOC === 'us' ? 'US$ ' : 'S/ ') + n;
const firstAvail = x => (x.sizes.find(s => s[1]) || x.sizes[0])[0];
/* reversible prints (2026-12-15): two-tone swatch, both colours in the filter, and a button to see the other side where we have its photo */
const REV = { aurelia: 1, solana: 1 };
/* every floating piece sits in her Photoshop frame (900 x 600), shown whole, so all pieces keep the same scale */
const FRAMED = x => !!x.cut;
const swBg = p => REV[p] ? `background-image:url(../img/swatches/${p}-rev.webp);background-size:cover` : `background-image:url(../img/swatches/${p}.webp);background-size:170%;background-position:50% 78%`;
/* editorial photo per print, picked by hand from her store photos (index into all photos of that print) */
const EDIT = { aurelia: 0, flora: 0, nativa: 0, solana: 0, torampi: 0, valentina: 0, mara: 1, margarita: 6, kira: 2, azura: 1, sami: 0, kusi: 0, illari: 1, thalia: 3, leah: 1, amelia: 3, nahla: 6, tamarakene: 1, ninakene: 1, kaikene: 1, marini: 7, inti: 0, lola: 7, andi: 2, tita: 5, almendra: 1, lima: 3, usai: 4 };
const imgsOf = p => [...new Set(piecesOf(p).flatMap(x => x.img))];
const editorial = p => { const l = imgsOf(p); return l[EDIT[p]] || l[l.length - 1]; };
/* cover of a print in 4:5 (phone shop and product page): face and whole bikini, same scale in every print. img/photos/cel-*.jpg, Cacao uses its home photo */
const CEL = ['mara', 'margarita', 'kira', 'azura', 'sami', 'kusi', 'illari', 'thalia', 'leah', 'amelia', 'nahla', 'tamarakene', 'ninakene', 'kaikene', 'marini', 'inti', 'lola', 'andi'];
const cover = p => CEL.includes(p) ? '../img/photos/cel-' + p + '.jpg' : NEW.includes(p) ? '../img/cacao/home-' + p + '.jpg' : W(editorial(p), 1000);
const WOMEN = COLS.filter(c => c.h !== 'hombre');
const SHOP = PRODS.filter(x => x.col !== 'hombre');
/* product image first: floating cutout (Agua Dulce), else the product photo made for each piece, else a fabric shot for the shorts */
const SHORTP = { sundrift: [1, 0], jungleboy: [0, 2], thehumboldt: [0, 3], theandinist: [1, 2] };
/* Men's shorts show flat photos on grey, both sides of the reversible (example photos from her 2024 flats folder) */
const FLAT = p => ['sundrift', 'theandinist', 'thehumboldt', 'jungleboy'].includes(p) ? ['../img/flats/' + p + '-a.jpg', '../img/flats/' + p + '-b.jpg'] : null;
const prodImg = x => x.photo ? { src: x.photo } : x.kind === 'short' && FLAT(x.p) ? { src: FLAT(x.p)[0] } : x.cut ? { src: P(x.cut), cut: 1 } : PIECE[x.id] ? { src: '../img/pieces/' + x.id + '.jpg' } : { src: W(x.img[x.kind === 'short' ? SHORTP[x.p][0] : 0]) };
const modelImg = x => x.alt === null ? '' : x.alt || W(x.img[x.kind === 'short' ? SHORTP[x.p][1] : 0], 900);
/* the photos of a card, in order: the piece, its other side when it is reversible, and the model. Hover shows the second, a phone swipes through all */
const slidesOf = x => [[prodImg(x).src, 'a'], ...(x.back ? [[P(x.back), 'b bk']] : []), ...(modelImg(x) ? [[modelImg(x), x.back ? 'm' : 'b']] : [])];
/* landscape photo on model per print for the shop on a computer (img/photos/ancho-*.jpg). TWO: prints that need a second one to close the row */
const WIDE = p => F('ancho-' + p);
const TWO = ['sami', 'kusi', 'illari', 'thalia', 'leah', 'amelia', 'nahla', 'inti', 'andi'];
const MEN_PHOTO = w => W(PRODS.find(x => x.p === 'theandinist').img[5], w);
const GAL_N = 6; /* every product page shows the same number of photos */

/* collections: story in her words where she wrote it (launch dates kept for reference, the site shows SEASON) */
/* 2026-12-11: Chicha and Alma hidden from Colecciones until they restock (only a few loose pieces left) */
const COL_ORDER = ['cacao', 'hoja-nueva', 'butterfly', 'agua-dulce', 'hombre'];
const COLINFO = {
  cacao: { launch: 'SS27', img: () => '../img/cacao/portada.jpg', story: 'La naturaleza encuentra su expresión en infinitas formas, colores y texturas. El cacao, con sus tonalidades vibrantes, superficies irregulares y flores delicadas, revela una belleza que habita tanto en lo exuberante como en lo sutil.</p><p class="cst">Esta colección toma inspiración de ese universo para explorar la feminidad en todas sus expresiones: fuerte y delicada, espontánea y cambiante, única e imperfecta. Una interpretación de la naturaleza a través del diseño, donde las formas orgánicas, los contrastes y las texturas celebran la belleza de ser y expresarse libremente.' },
  'hoja-nueva': { launch: 'Agosto de 2025', img: () => F('hn-portada-v'), story: 'Una colaboración con Hoja Nueva, organización de conservación que rescata, rehabilita y reintegra a su hábitat natural animales víctimas del tráfico ilegal en Madre de Dios. Los estampados cuentan una historia de resiliencia y libertad: las rosetas del tigrillo se entrelazan con hojas y líneas que evocan jaulas y se transforman en formas orgánicas, simbolizando el regreso a la vida silvestre. Cada bikini lleva el nombre de un felino del santuario. Los amarres incorporan mostacillas del colectivo Menin Yaby de Cantagallo.' },
  butterfly: { launch: 'Diciembre de 2024', img: () => F('mariposa-portada'), story: 'Dedicada a las amigas del alma, que recuerdan la inmensa diversidad de mariposas que existen en el mundo: todas con colores y formas distintas, cada una bella a su manera. Estampados de alas de mariposa y peces amazónicos, y tres Kené de la artesana Shipibo Jovita Maynas: Tamara, Nina y Kai.' },
  'agua-dulce': { launch: 'Diciembre de 2023', img: () => F('ad-portada-umbrella'), story: 'Un homenaje al folklore y al color peruano, de vuelta a las raíces de la infancia. La paleta sale de los colores más vibrantes de la costa, la sierra y la selva. Fue la primera colección con fotos de producto sin modelo.' },
  chicha: { launch: 'Enero de 2023', img: w => W(editorial('lima'), w), story: 'Verde lima, rosa neón y azul. Hecha con botellas recicladas y diseñada junto a Jovita Maynas. Quedan las últimas piezas.' },
  alma: { launch: 'Febrero de 2022', img: w => W(editorial('tita'), w), story: 'La primera colección. Nació en Pucallpa con Jovita Maynas, que lleva años diseñando, pintando y bordando las historias de sus ancestros en diseños Kené. Quedan las últimas piezas.' },
  hombre: { launch: 'Enero de 2026', img: w => MEN_PHOTO(w), story: 'Shorts reversibles hechos con Adventure Seeker, para moverse dentro y fuera del agua. Poliéster reciclado de botellas PET, secado rápido y certificado OEKO-TEX. Cada uno cuenta un lugar del Perú, del Huascarán a la corriente de Humboldt.' }
};
const colHref = h => h === 'hombre' ? '#hombre' : '#bikinis/' + h;

/* 2026-12-07 review: collections read as timeless, so they carry a fashion season (SS) instead of a launch date.
   Butterfly is shown as Mariposa, the name she uses. Cacao is the next collection, photos pending. */
colOf('butterfly').n = 'Mariposa';
const SEASON = { cacao: 'SS27', 'hoja-nueva': 'SS26', butterfly: 'SS25', 'agua-dulce': 'SS24', chicha: 'SS23', alma: 'SS22', hombre: 'SS26' };
const CACAO = { h: 'cacao', n: 'Cacao', soon: true };
const IDX_ORDER = COL_ORDER;
const cname = h => h === 'cacao' ? 'Cacao' : colOf(h).n;

/* colour filter: one short list we propose, each print in one or two colours */
const COLORS = [['verde', 'Verde', '#6f9a3a'], ['azul', 'Azul', '#2f5e8f'], ['turquesa', 'Turquesa', '#2aa3a0'], ['rosa', 'Rosa', '#e8728a'], ['naranja', 'Naranja', '#ee7a3a'], ['amarillo', 'Amarillo', '#f0b542'], ['rojo', 'Rojo', '#d8402c'], ['vino', 'Vino', '#6e1f2c'], ['tierra', 'Tierra', '#6b4a3a'], ['blanco', 'Blanco', '#f3f1ec']];
const PCOLOR = { aurelia: ['azul', 'vino'], flora: ['amarillo'], nativa: ['rosa'], solana: ['azul', 'naranja'], torampi: ['tierra'], valentina: ['naranja'], almendra: ['verde'], amelia: ['azul'], andi: ['rosa'], azura: ['azul'], illari: ['naranja'], inti: ['amarillo'], kaikene: ['tierra'], kira: ['verde'], kusi: ['tierra'], leah: ['turquesa'], lima: ['verde'], lola: ['rosa'], mara: ['turquesa'], margarita: ['blanco'], marini: ['turquesa'], nahla: ['turquesa'], ninakene: ['naranja'], sami: ['verde'], tamarakene: ['verde'], thalia: ['naranja'], tita: ['azul'], usai: ['azul'] };

/* collabs: in Shopify this is the Vendor field, already used for Adventure Seeker */
const COLLAB = x => x.col === 'hombre' ? 'Adventure Seeker' : '';
const colabTag = x => COLLAB(x) ? `<span class="colab">Tigrilo × ${COLLAB(x)}</span>` : '';
const COLLABS = [
  { k: 'adventure-seeker', n: 'Adventure Seeker', what: 'Shorts de baño para hombre', st: 'A la venta', live: true, txt: 'Shorts reversibles hechos con la marca de aventura Adventure Seeker. Cada uno cuenta un lugar del Perú, del Huascarán a la corriente de Humboldt.' },
  { k: 'fringe-mod', n: 'Fringe Mod', what: 'Pareos y prendas tejidas', st: 'Próximamente', txt: 'Pareos y piezas tejidas diseñados en conjunto. Viven en Accesorios, junto a los demás pareos, con su nombre en cada producto.' },
  { k: 'lovie', n: 'Lovie Chocolate', what: 'Pareos y chocolates', st: 'Próximamente', txt: 'Un pareo y chocolates hechos en conjunto. Para San Valentín y el Día de la Madre, el bikini puede ir con su chocolate.' }
];

/* ---------------- notes per view ---------------- */
const NOTES = {
  inicio: [
    ['.ann', 'Barra de anuncios', 'El primer mensaje es el 10% OFF y al tocarlo abre la ventana del correo. Rotan solos y los cambias en Shopify para fechas especiales, promociones o envío gratis.'],
    ['.hero', 'Portada', 'Dos diapositivas, cada una con su frase y sus botones. La primera es tu foto de portada, con el fondo turquesa extendido a la izquierda para que el texto no tape tu cara ni el bikini. La segunda es una foto tuya de Hoja Nueva junto al río. Cada una puede ser un video: primero carga la foto y luego el video, así la página no se pone lenta.'],
    ['.slide.on .play', 'Video', 'Mientras llegan los videos, queda la foto con este botón. Al tocarlo se abre el video.'],
    ['.hdr .srch', 'Buscar', 'La lupa abre el buscador. En el celular el buscador está arriba del menú. Aquí es solo la muestra, la búsqueda funcionará en la tienda.'],
    ['.hdr nav', 'Menú', 'Mujer, Hombre, Accesorios, Colecciones e Historia. Mujer y Accesorios abren su lista al pasar el mouse. En Mujer, Enteras lleva directo a las enteras. Ropa y Accesorios ya tienen su lugar y se llenan cuando suban productos. Collabs y Tiendas van en el footer.'],
    ['.hdr .cur', 'País, moneda e idioma', 'La clienta elige Perú (S/) o Estados Unidos (US$), y español o inglés. En inglés cambia todo. Los textos largos en inglés son nuestra traducción de ejemplo hasta tener la tuya, igual que los precios en US$.'],
    ['#homePrints', 'Lo nuevo', 'Los estampados de Cacao con tus fotos, cortadas arriba de la rodilla. Al pasar el mouse se ve el producto. Cada uno lleva a su ficha.'],
    ['#homeBuilder .stage', 'Arma tu bikini', 'Es la misma herramienta de la página Arma tu bikini y de la ficha de producto. En Shopify es una sola sección que se usa en los tres lugares.'],
    ['.ctiles', 'Colecciones', 'Cada colección con su foto y su temporada (SS26, primavera-verano 2026). Al tocarla se abre Bikinis con esa colección. «Ver todas» lleva a la página de colecciones.'],
    ['.story .vid', 'Conoce la historia', 'Las artesanas como protagonistas, con un video en vez de la foto grande. Lleva a la página de Historia.'],
    ['.ig', 'Tigrilo Bajo el Sol', 'En inglés es «Tigrilo in the Wild». Las fotos se eligen y se suben desde Shopify, sin app. Que se actualice solo con Instagram queda para la segunda etapa.'],
    ['.plogos', 'Prensa', 'Un banner chico y fijo con Vogue, Cover, Asia Sur, COSAS y La Parlanchina.'],
    ['.news h2', 'Descuento de bienvenida', 'Quien deja su correo recibe un código de 10% OFF para su primera compra. Shopify lo envía solo.'],
    ['#p10', 'Ventana del 10%', 'Se abre sola una vez por visita, con el correo y una x para cerrarla. También se cierra tocando fuera. Reemplaza el cuadradito del celular.'],
    ['.foot .soc', 'Redes', 'Instagram y TikTok en la barra de abajo.']
  ],
  bikinis: [
    ['.chead h1', 'La tienda', 'Todos los bikinis de mujer en una página, ordenados por colección y por estampado. Cada estampado abre con una foto grande en modelo.'],
    ['.bar .pz', 'Pieza', 'Todo, Tops, Bottoms o Enteras.'],
    ['.dd:first-child .ddb', 'Estilo', 'La forma: triángulo, bandeau, amarrable, tiro alto. Solo salen las que existen en la pieza elegida.'],
    ['.dds .dd + .dd .ddb', 'Color', 'Nueve colores, cada uno con los estampados que lo llevan. Cada estampado está en su color principal. Los reversibles salen en sus dos colores.'],
    ['.bar .cnt', 'Cuántas piezas', 'Cuenta lo que queda con los filtros y deja quitarlos de un toque.'],
    ['.chap', 'Por colección', 'La página va por capítulos con el nombre y la temporada de cada colección. «Ver solo» deja esa colección, que se quita con la x de arriba.'],
    ['.pg .edit', 'Foto en modelo', 'En la computadora, cada estampado abre con una foto horizontal, del alto de una fila, igual en todas las colecciones. En el celular va vertical. La foto la cambias cuando quieras, el formato es el mismo para todas. Al filtrar, estas fotos se apartan y las piezas quedan juntas.'],
    ['.pg .card .tile', 'Producto primero', 'La foto principal es la pieza. En la computadora, al pasar el mouse se ve puesta y salen las tallas. En el celular se desliza la foto con el dedo y los puntitos avisan que hay más. El + abre las tallas. Donde falta la foto con modelo, no hay nada que deslizar.'],
    ['.more .btn', 'Ver más', 'Se ven seis estampados y luego «Ver más». La página carga rápido y el footer queda a la mano.']
  ],
  colecciones: [
    ['.chead h1', 'Colecciones', 'Todas las colecciones, de la próxima a la primera, y Hombre al final. Cada una con su foto, su historia y sus estampados.'],
    ['.cidx', 'Índice fijo', 'Se queda arriba al bajar y marca en qué colección estás. Cada colección lleva su temporada como SS26, sin fechas ni cifras. Se escribe sin barra para que no se confunda con soles.'],
    ['#c-hoja-nueva .cim', 'Tus portadas', 'Cada colección abre con la foto que elegiste en el Drive: Hoja Nueva, Mariposa y Agua Dulce. La segunda de Agua Dulce abre la colección en el inicio.'],
    ['#c-cacao .cstrip', 'Cacao', 'Ya con tus fotos flotantes. Portada temporal hasta tener las fotos con modelo.'],
    ['.cblk .cps', 'Estampados', 'Cada estampado lleva a su ficha de producto.'],
    ['.cblk .btn', 'Ver la colección', 'Abre Bikinis con esta colección ya elegida.']
  ],
  arma: [
    ['.chead h1', 'Arma tu bikini', 'Se elige el estampado y se combinan forma y talla del top y del bottom.'],
    ['#armaBuilder .stage', 'Las dos piezas', 'Cada pieza se ve completa, con sus tiras, todas a la misma escala de tu marco de Photoshop. Las flechas cambian el modelo de esa pieza. Cuando se acaban los modelos del estampado, pasan al siguiente estampado y cambian el top y el bottom juntos. Las piezas que aún no tienen flat no salen aquí, pero sí en la tienda.'],
    ['#armaBuilder .flipb', 'Reversible', 'En los reversibles este botón muestra el otro lado. El círculo del estampado lleva los dos colores. En la tienda, al pasar el mouse se voltea.'],
    ['#armaBuilder .psgs', 'Todos los estampados', 'Los que tienen top y bottom, agrupados por colección. Solo se combina el mismo estampado.'],
    ['#armaBuilder [data-add]', 'Un solo botón', 'Agrega el set a la bolsa, cada pieza con su talla. Para llevar una sola pieza, se desmarca la otra.']
  ],
  hombre: [
    ['.chead .colab', 'Collab', 'Los shorts son una collab con Adventure Seeker. En Shopify es el campo «Proveedor», que ya usas. Ese nombre sale solo en la tienda y en cada producto.'],
    ['.chead h1', 'Hombre', 'Los shorts reversibles, en la misma plantilla de Bikinis.'],
    ['.pg .edit', 'Foto en modelo', 'Una foto grande de día y luego los productos.'],
    ['.pg .card .tile', 'Producto primero', 'Foto del short sobre fondo gris, y en la ficha sus dos lados, porque es reversible. Usamos de ejemplo tus flats de 2024. Con las fotos de producto de estos shorts quedaría igual.']
  ],
  ficha: [
    ['.info h1', 'Ficha de producto', 'Se abre al tocar cualquier producto. Top y bottom del mismo estampado en una sola página, cada uno con su talla, un total y un solo botón.'],
    ['.gal .seg', 'Producto o en modelo', 'Abre en «Producto»: las dos piezas completas, cada una con flechas para cambiar de forma. «En modelo» muestra las fotos. En las enteras la foto es siempre con modelo, a la misma altura en todas.'],
    ['.gal .thumbs', 'Seis fotos', 'Todas las fichas muestran seis fotos. Si una pieza tiene menos, el espacio queda marcado hasta el shooting.'],
    ['.info .psw', 'Un círculo por estampado', 'Cada estampado sale una sola vez, también en las enteras. Los modelos se eligen abajo, con sus botones.'],
    ['.blk .pills', 'Forma', 'Cada pieza cambia de forma aquí o con las flechas de la foto. Solo salen las formas que existen en ese estampado.'],
    ['.blk .szr', 'Tallas', 'Las tallas agotadas salen tachadas solas, según el stock de Shopify.'],
    ['.blk .gl', 'Guía de tallas', 'Abre un panel al costado solo con la tabla de ese modelo. Desde el footer se ven todas. Solo tú y tu equipo las editan, desde Shopify, sin imágenes.'],
    ['.acc', 'Desplegables', 'Detalles, tela y envíos. El texto sale de las descripciones de la tienda, en español. En Shopify son campos por producto que se traducen al inglés ahí mismo.'],
    ['.pstory', 'Historia del estampado', 'Foto, significado del nombre y enlace a su colección.'],
    ['.stds', 'Estándares', 'Solo afirmaciones que ya están en la tienda: botellas recicladas, hecho en Perú, artesanas Shipibo-Konibo y protección UV.'],
    ['.rel', 'Completa el look', 'Otras piezas del mismo estampado y de la misma colección.']
  ],
  carrito: [
    ['#cartBd .grp', 'El set junto', 'El set se ve junto. Se puede cambiar talla y cantidad aquí mismo.'],
    ['#cartBd .ups', 'Te puede servir', 'Las sugerencias salen de lo que hay en la bolsa. Un top pide el bottom del mismo estampado y un bottom pide el top. Luego viene el pareo. Un short de hombre pide otro short y, más adelante, algo de Para aventuras. Cuando tengamos todos los productos definidos, cada uno tendrá sus complementos.'],
    ['#cartFt p', 'Envío', 'El envío lo calcula el checkout de Shopify con la dirección. No hace falta pedir distrito antes. Aquí solo se avisa.'],
    ['#cartFt .btn', 'Códigos', 'Los códigos de descuento van en el checkout. Ya vienen con Shopify.']
  ],
  historia: [
    ['.story .vid', 'Video', 'Un video de las artesanas en vez de la foto grande. Solo se carga si lo tocan. En la computadora, el panel completo entra en una sola pantalla.'],
    ['.wom .w3', 'Cada mujer tiene una historia', 'Sucy, Jovita y Loidi, con su foto y su nombre. Cada una abre su propia página con su historia.'],
    ['.grow .nums', 'Creciendo juntas', 'Tus tres cifras: 10 artesanas, 8 años desde que conociste a Jovita y 2 horas de bordado por bikini.'],
    ['.arte .ag', 'El arte y los detalles', 'Fotos de tu carpeta: tú con las artesanas y el detalle del trabajo. Se cambian desde Shopify.'],
    ['.meet h2', 'Conoce a Carito', 'Tu texto nuevo, con tu nombre en letra manuscrita. Es una tipografía, no tu firma real.'],
    ['.began h2', 'Los orígenes de Tigrilo', 'Tu historia, de tus audios. El español es nuestra traducción del texto en inglés. Corrige lo que no suene a ti.'],
    ['.pucs h3', 'Pucallpa', 'Tus fotos de Pucallpa. Al tocarlas se abren en grande.'],
    ['.nums .b8', 'Tus pilares', 'La franja de tu banner: Kené, las 8 botellas por bikini y Conservación. Va armada en la página, no como imagen, así se lee bien en el celular.'],
    ['.mv', 'Misión y visión', 'Tus textos, en español y en inglés.']
  ],
  artesana: [
    ['.ort h1', 'Su historia', 'Una sola plantilla para todas. Para sumar a otra artesana, por ejemplo Zaida, solo se agregan su foto y su texto. El español es nuestra traducción del texto en inglés.']
  ],
  ropa: [
    ['.chead h1', 'Ropa', 'Vestidos, tops y bottoms. La página ya existe en el menú y se llena sola cuando subas los productos con su tipo.'],
    ['.cats', 'Subcategorías', 'Cada una se vuelve una colección automática en Shopify.']
  ],
  accesorios: [
    ['.chead h1', 'Accesorios', 'Pareos, calzado, carteras y lo que va a la aventura. Se llenan solos al subir productos.'],
    ['.catc:first-child', 'Pareos', 'Todos los pareos viven aquí, con collab o sin ella. El que es de una collab lleva su etiqueta en el producto, por ejemplo Tigrilo × Fringe Mod.'],
    ['.catc:last-child', 'Selección Tigrilo', 'Productos de otras marcas elegidos por Tigrilo. No es una collab: lleva el nombre de la marca original, sin la ×.']
  ],
  collabs: [
    ['.chead h1', 'Collabs', 'Una página para las marcas con las que trabajas. Siempre tiene al menos una activa, así nunca queda vacía. Se llega desde el footer y desde Historia, no desde el menú.'],
    ['.clb .colab', 'La etiqueta', 'El mismo «Tigrilo × Marca» sale en la tienda y en la ficha de cada producto de la collab.'],
    ['.clb.soon .cim', 'Próximas', 'Fringe Mod y Lovie Chocolate esperan sus fotos.']
  ],
  notas: [
    ['.chead h1', 'Notas del estudio', 'Su propia página, separada de Historia. Es el blog de Shopify, sin costo extra. Se llega desde el footer.'],
    ['.notas .tabs', 'Filtros', 'Artículos, reseñas y prensa. En Shopify le pones la etiqueta a cada nota y se ordena sola.'],
    ['.notas .note', 'Tus publicaciones', 'Son las nueve que ya tienes en tu web, con tus títulos y fotos. Cada una abre la nota completa.']
  ],
  contacto: [
    ['.ct3 article', 'Contacto', 'Tus tres canales, con tu WhatsApp y tu correo. Todo se edita desde Shopify.'],
    ['.cform', 'Formulario', 'El mismo de tu web, con el motivo para que sepas de qué se trata. Llega a tu correo.']
  ],
  envios: [
    ['.pol h2', 'Envíos y entregas', 'Tu texto nuevo. Se edita desde Shopify.'],
    ['.pol:nth-of-type(2) h2', 'Internacional y preventa', 'Siguen con el texto de tu web actual, traducido.'],
    ['.pol:nth-of-type(4) h2', 'Cambios y devoluciones', 'Tu texto nuevo.']
  ],
  tiendas: [
    ['.stores', 'Tiendas', 'Una página simple con las tiendas. Cuando se suma una, se agrega desde Shopify. No necesita app.'],
    ['.store .lnk', 'Mapa', 'Cada tienda abre Google Maps. Direcciones y horarios por confirmar.'],
    ['.store a[href*="wa.me"]', 'Showroom privado', 'Abre WhatsApp con un mensaje listo para agendar la cita. Por ahora va a tu número.']
  ]
};

/* ---------------- state ---------------- */
const cart = JSON.parse(sessionStorage.getItem('tg-cart') || '[]'); sessionStorage.removeItem('tg-cart');
let route = 'inicio';
let notesOn = /notes=1/.test(location.search);
if (notesOn) document.body.classList.add('notes');

function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

/* ---------------- product page pieces ---------------- */
/* her store keeps some photos twice under two names (a copy with a long code at the end): each photo shows once */
const photoKey = u => u.split('/').pop().replace(/_[0-9a-f]{8}-[0-9a-f-]{27}(?=\.)/, '').replace('AMELIA_TIEON_BOTTOM_FRONT', 'AMELIA_TRIANGLE_BIKINI_TOP_FRONT');
/* her tight detail shots, framed without the head: they stay in the gallery, after the photos where she is seen whole */
const TIGHT = ['1.USA2025_1126.jpg', '1._USA_2025_1352.jpg', '1._USA_2025_1581.jpg', '1._USA_2025_1728.jpg', '2._PERU_2025_0029.jpg', '2._PERU_2025_0694.jpg', '2._PERU_2025_0858.jpg', 'Foto_17-09-24_13_56_42.jpg', 'Lola-1.jpg', 'MARINI-TRIANGLE.jpg'];
const tightLast = l => [...l.filter(u => !TIGHT.includes(photoKey(u.split('?')[0]))), ...l.filter(u => TIGHT.includes(photoKey(u.split('?')[0])))];
const uniqPhotos = l => tightLast(l.filter((u, i) => l.findIndex(v => photoKey(v) === photoKey(u)) === i));
/* gallery thumbs: always GAL_N slots, empty ones marked until the shoot */
function thumbs(list, onIdx, p) {
  const l = list.slice(0, GAL_N);
  return `<div class="thumbs">${l.map(([src, i]) => `<button class="${i === onIdx ? 'on' : ''}" data-ph="${i}" aria-label="Ver foto"><img src="${src}" alt="" loading="lazy"></button>`).join('')}${Array.from({ length: GAL_N - l.length }, () => `<span class="ph0"><i style="${p ? swBg(p) : ''}"></i>Pronto</span>`).join('')}</div>`;
}
function accHTML(items) {
  const fx = id => FEAT[id] || {};
  const fs = [...new Set(items.flatMap(y => fx(y.id).f || []))];
  const pick = k => (items.map(y => fx(y.id)[k]).find(Boolean));
  const men = items[0].col === 'hombre';
  return `<div class="acc">
    <details open><summary>Detalles</summary>${fs.length ? `<ul class="fl">${fs.map(f => `<li>${f}</li>`).join('')}</ul>` : `<p class="ph2">Aquí van los detalles de esta pieza.</p>`}${pick('fit') ? `<p>${pick('fit')}</p>` : ''}${pick('season') ? `<p>Estación de color: ${pick('season')}.</p>` : ''}</details>
    <details><summary>Tela y cuidado</summary><p>${pick('comp') || 'Tela de fibras recicladas, suave y elástica.'}</p><p>Enjuagar con agua fría después de usar. Lavar a mano y secar a la sombra.</p></details>
    <details><summary>Envíos y cambios</summary><p>${pick('pre') ? 'Preventa: se envía unas tres semanas después del pedido. ' : ''}Envío gratis a 8 distritos de Lima y S/ 15 al resto del Perú.${men ? '' : ' La guía de tallas está junto a cada pieza.'}</p></details>
  </div>`;
}
/* below the product: print story, standards, complete the look */
function renderMore(p, curIds) {
  const el = $('#pdpMore'); if (!el) return;
  const any = firstOf(p), c = colOf(any.col), men = any.col === 'hombre';
  /* each print shows up once. A bikini is completed with the one-piece of its print, a one-piece with the top (and there, its bottom) */
  const cur = byId[curIds[0]] || any, isOne = cur.kind === 'one';
  const same = piecesOf(p).find(y => !curIds.includes(y.id) && y.kind === (isOne ? 'top' : 'one'));
  const others = printsIn(PRODS.filter(y => y.col === any.col && y.p !== p)).map(q => { const l = isOne ? piecesOf(q).filter(y => y.kind === 'one') : []; return l.find(y => y.shape === cur.shape) || l[0] || firstOf(q); });
  const rel = [...(same ? [same] : []), ...others].slice(0, 4);
  const std = men
    ? [['Poliéster reciclado', '96% de botellas PET y 4% Lycra.'], ['OEKO-TEX', 'Tela con certificado Standard 100.'], ['Reversible', 'Dos shorts en uno.'], ['Hecho en Perú', 'Junto a Adventure Seeker.']]
    : [['Telas recicladas', 'Un bikini equivale a unas 8 botellas recicladas.'], ['Hecho en Perú', 'Confeccionado por mujeres en Perú.'], ['Hecho a mano', 'Kené y mostacillas de artesanas Shipibo-Konibo.'], ['Para el mar', 'Protección UV. Resiste el cloro y el agua de mar.']];
  el.innerHTML = `
    <section class="pstory"><div class="wrap psin">
      <img src="${men ? modelImg(any) : cover(p)}" alt="" loading="lazy">
      <div><h2>${men ? any.pn : 'Estampado ' + any.pn}</h2><p class="meta">${men ? 'Tigrilo × Adventure Seeker' : 'Colección ' + c.n} · ${SEASON[c.h]}</p><p class="st">${STORY[p] || c.line}</p>
        <a class="lnk" href="#colecciones/${c.h}">Conocer la colección ${c.n}</a></div>
    </div></section>
    <section class="stds"><div class="wrap">${std.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
    ${rel.length ? `<section class="sec"><div class="wrap"><div class="shead"><div><h2>Completa el look</h2><p>${men ? 'Otros shorts de la colección.' : 'Del mismo estampado y de la colección ' + c.n + '.'}</p></div><a class="lnk" href="${colHref(c.h)}">Ver todo ${c.n}</a></div><div class="rel">${rel.map(card).join('')}</div></div></section>` : ''}`;
}

/* ---------------- set builder: product page, Arma tu bikini page and home ---------------- */
function builder(root, x, opts = {}) {
  const st = { p: x.p, t: null, b: null, size: {}, use: { t: true, b: true }, model: false, ph: 0, flip: false };
  /* Arma tu bikini shows only pieces with a cutout (floating flat). The product page shows every piece of the print */
  const T_ = p => opts.free ? tops(p).filter(y => y.cut) : tops(p);
  const B_ = p => opts.free ? bots(p).filter(y => y.cut) : bots(p);
  const pick = (want) => {
    const T = T_(st.p), B = B_(st.p);
    st.t = (T.find(y => want && y.id === want.id) || T.find(y => st.t && y.shape === st.t.shape) || T.find(y => y.cut) || T[0]) || null;
    st.b = (B.find(y => want && y.id === want.id) || B.find(y => st.b && y.shape === st.b.shape) || B.find(y => y.cut && y.sizes.some(z => z[1])) || B.find(y => y.cut) || B[0]) || null;
    st.use.t = !!st.t; st.use.b = !!st.b;
    if (st.t) st.size.t = firstAvail(st.t); if (st.b) st.size.b = firstAvail(st.b);
    st.ph = 0; st.flip = false;
  };
  pick(x);
  /* free builder: every print that has a top and a bottom, grouped by collection. Product page: prints of the same collection */
  const groups = opts.free
    ? WOMEN.map(c => [c, printsIn(PRODS.filter(y => y.col === c.h && y.kind === 'top')).filter(p => T_(p).length && B_(p).length)]).filter(g => g[1].length)
    : [[colOf(x.col), printsIn(PRODS.filter(y => y.col === x.col && (y.kind === 'top' || y.kind === 'bot')))]];
  const ORDER = groups.flatMap(g => g[1]);
  /* arrows: next model of this piece within the print. Past the last model, the next print (in swatch order), top and bottom together */
  const cycle = (k, d) => {
    const L = p => k === 't' ? T_(p) : B_(p);
    const list = L(st.p), j = list.indexOf(st[k]) + d;
    if (j >= 0 && j < list.length) { st[k] = list[j]; st.size[k] = firstAvail(st[k]); st.flip = false; return; }
    let i = ORDER.indexOf(st.p), np = st.p;
    for (let n = 1; n <= ORDER.length; n++) { const q = ORDER[((i + d * n) % ORDER.length + ORDER.length) % ORDER.length]; if (q !== st.p && L(q).length) { np = q; break; } }
    if (np === st.p) { st[k] = list[(j + list.length) % list.length]; st.size[k] = firstAvail(st[k]); return; }
    st.p = np; pick();
    const nl = L(np); st[k] = d > 0 ? nl[0] : nl[nl.length - 1]; st.size[k] = firstAvail(st[k]);
  };
  const sw = p => `<button class="${p === st.p ? 'on' : ''}" data-print="${p}" title="${firstOf(p).pn}" aria-label="Estampado ${firstOf(p).pn}" style="${swBg(p)}"></button>`;
  const blk = k => {
    const y = st[k]; if (!y) return '';
    const list = k === 't' ? T_(st.p) : B_(st.p);
    return `<div class="blk ${st.use[k] ? '' : 'off'}" data-k="${k}">
      <div class="hd"><input type="checkbox" ${st.use[k] ? 'checked' : ''} data-use="${k}" aria-label="Incluir ${pname(y)}"><b>${pname(y)}</b><span>${soles(y.price)}</span></div>
      <div class="bd"><div class="pills">${list.map(z => `<button class="${z === y ? 'on' : ''}" data-shape="${k}:${z.id}">${z.shape[0].toUpperCase() + z.shape.slice(1)}</button>`).join('')}</div>
      <div class="szr">${y.sizes.map(([z, a]) => `<button class="sz ${st.size[k] === z ? 'on' : ''} ${a ? '' : 'out'}" data-size="${k}:${z}" ${a ? '' : 'aria-disabled="true"'}>${z}</button>`).join('')}<a class="gl" data-act="guide" data-gid="${y.id}" role="button" tabindex="0">Guía de tallas</a></div></div></div>`;
  };
  /* each piece is shown whole: floating cutout where it exists, else the full product photo of the piece */
  const piece = k => {
    const y = st[k]; if (!y) return '';
    const im = y.cut ? `<img class="${st.use[k] ? '' : 'off'}" src="${P(st.flip && y.back ? y.back : y.cut)}" alt="${pname(y)}">`
      : `<div class="pcrop ${st.use[k] ? '' : 'off'}"><img src="${prodImg(y).src}" alt="${pname(y)}"></div>`;
    return `<div class="pc ${y.cut ? 'cut' : ''} ${FRAMED(y) ? 'fr' : ''}"><button class="sa" data-cyc="${k}:-1" aria-label="Anterior">&#8249;</button>${im}<button class="sa" data-cyc="${k}:1" aria-label="Siguiente">&#8250;</button></div>`;
  };
  function draw() {
    const sel = [st.t, st.b].filter(Boolean);
    const photos = uniqPhotos(sel.flatMap(y => y.img));
    if (!photos.length) st.model = false;
    const n = (st.use.t && st.t ? 1 : 0) + (st.use.b && st.b ? 1 : 0);
    const tot = (st.use.t && st.t ? st.t.price : 0) + (st.use.b && st.b ? st.b.price : 0);
    const lead = st.t || st.b, c = colOf(lead.col);
    root.innerHTML = `
      <div class="gal">
        <div class="stage ${st.model ? 'model' : ''}">
          <div class="seg"><button class="${st.model ? '' : 'on'}" data-model="0">Producto</button><button class="${st.model ? 'on' : ''}" data-model="1" ${photos.length ? '' : 'disabled title="Foto con modelo en camino"'}>En modelo</button></div>
          ${REV[st.p] && !st.model ? `<button class="flipb ${st.flip ? 'on' : ''}" data-flip ${(st.t || st.b).back ? '' : 'disabled'} title="${(st.t || st.b).back ? 'Ver el otro lado' : 'Foto del otro lado en camino'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>Reversible</button>` : ''}
          ${piece('t')}${piece('b')}
          ${photos.length ? `<img class="mod" src="${W(photos[st.ph] || photos[0], 1100)}" alt="">` : ''}
        </div>
        ${opts.free ? '' : thumbs(photos.map((f, i) => [W(f, 240), i]), st.model ? st.ph : -2, st.p)}
      </div>
      <div class="info">
        ${opts.free ? (opts.page ? '' : `<span class="cap">Arma tu bikini</span>`) : `<span class="crumb"><a href="#bikinis">Bikinis</a> / <a href="#bikinis/${c.h}">${c.n}</a></span>`}
        <h1>${lead.pn}</h1><p class="sub">Colección ${c.n} · ${SEASON[c.h]}</p>
        <span class="cap">Estampado · ${lead.pn}</span>
        ${opts.free ? `<div class="psgs">${groups.map(([g, ps]) => `<div class="psg"><small>${g.n}</small><div class="psw">${ps.map(sw).join('')}</div></div>`).join('')}</div>` : `<div class="psw">${groups[0][1].map(sw).join('')}</div>`}
        ${blk('t')}${blk('b')}
        <div class="tot"><span>Total (${n} ${n === 1 ? 'pieza' : 'piezas'})</span><b>${soles(tot)}</b></div>
        <button class="btn full" data-add>${n === 2 ? 'Agregar el set' : 'Agregar a la bolsa'}</button>
        ${opts.free ? `<a class="lnk tolink" href="#ficha/${lead.id}">Ver la ficha completa</a>` : `<div class="ship"><span>Envíos a todo el Perú</span><span>Hecho en Perú</span><span>Telas recicladas</span></div>${accHTML(sel)}`}
      </div>`;
    if (opts.onDraw) opts.onDraw(st.p, sel.map(y => y.id));
    layoutPins();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button,[data-act]'); if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.print) { st.p = d.print; pick(); return draw(); }
    if (d.shape) { const [k, id] = d.shape.split(':'); st[k] = byId[id]; st.size[k] = firstAvail(st[k]); return draw(); }
    if (d.size) { const [k, z] = d.size.split(':'); st.size[k] = z; return draw(); }
    if (d.cyc) { const [k, dir] = d.cyc.split(':'); cycle(k, +dir); return draw(); }
    if (b.hasAttribute('data-flip')) { st.flip = !st.flip; return draw(); }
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

/* single product page: one-pieces and men's shorts. One-pieces work like the set page: one circle per print, and the models as pills */
function single(root, x) {
  const st = { size: firstAvail(x), ph: -1 };
  const c = colOf(x.col), men = x.col === 'hombre';
  const family = PRODS.filter(y => y.col === x.col && y.kind === x.kind);
  const inPrint = p => family.filter(y => y.p === p);
  /* another print keeps the model when it exists there */
  const swap = y => { const keep = st.size; x = y; st.ph = -1; st.size = x.sizes.some(([z, a]) => z === keep && a) ? keep : firstAvail(x); history.replaceState(null, '', '#ficha/' + x.id); draw(); renderMore(x.p, [x.id]); setTimeout(drawComments, 60); };
  function draw() {
    const pi = prodImg(x), fl = FLAT(x.p), second = fl ? fl[1] : x.photo && x.alt;
    const main = st.ph === -2 && second ? second : st.ph < 0 ? pi.src : W(x.img[st.ph], 1100);
    const keep = uniqPhotos(x.img), rest = keep.map(f => [W(f, 240), x.img.indexOf(f)]).filter(([, i]) => !(x.skip || []).includes(i));
    root.innerHTML = `
      <div class="gal"><div class="stage model"><img class="mod ${st.ph < 0 ? 'prod' : ''}" src="${main}" alt="${pname(x)}"></div>
        ${thumbs([[pi.src, -1], ...(second ? [[second, -2]] : []), ...rest], st.ph, men ? '' : x.p)}</div>
      <div class="info">
        <span class="crumb">${men ? '<a href="#hombre">Hombre</a>' : `<a href="#enteras">Enteras</a> / <a href="#bikinis/${c.h}">${c.n}</a>`}</span>
        ${colabTag(x)}<h1>${x.pn}</h1><p class="sub">${pname(x)} · ${men ? SEASON.hombre : 'Colección ' + c.n + ' · ' + SEASON[c.h]}</p>
        ${men ? `<span class="cap">Otros shorts</span><div class="psw men">${family.map(y => `<a class="${y === x ? 'on' : ''}" href="#ficha/${y.id}" title="${y.pn}" aria-label="${pname(y)}" style="background-image:url(${prodImg(y).src});background-size:cover"></a>`).join('')}</div>`
        : `<span class="cap">Estampado · ${x.pn}</span><div class="psw">${printsIn(family).map(p => `<button class="${p === x.p ? 'on' : ''}" data-oprint="${p}" title="${firstOf(p).pn}" aria-label="Estampado ${firstOf(p).pn}" style="${swBg(p)}"></button>`).join('')}</div>`}
        <div class="blk"><div class="hd"><b>${pname(x)}</b><span>${soles(x.price)}</span></div>
          <div class="bd">${men ? '' : `<div class="pills">${inPrint(x.p).map(y => `<button class="${y === x ? 'on' : ''}" data-oshape="${y.id}">${cap1(y.shape)}</button>`).join('')}</div>`}<div class="szr">${x.sizes.map(([z, a]) => `<button class="sz ${st.size === z ? 'on' : ''} ${a ? '' : 'out'}" data-size="${z}">${z}</button>`).join('')}<a class="gl" data-act="guide" data-gid="${x.id}" role="button" tabindex="0">Guía de tallas</a></div></div></div>
        <button class="btn full" data-add>Agregar a la bolsa</button>
        <div class="ship"><span>Envíos a todo el Perú</span><span>Hecho en Perú</span><span>Telas recicladas</span></div>
        ${accHTML([x])}
      </div>`;
    layoutPins();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ph !== undefined) { st.ph = +b.dataset.ph; draw(); }
    if (b.dataset.size) { st.size = b.dataset.size; draw(); }
    if (b.dataset.oprint) { const l = inPrint(b.dataset.oprint); swap(l.find(y => y.shape === x.shape) || l[0]); }
    if (b.dataset.oshape) swap(byId[b.dataset.oshape]);
    if (b.hasAttribute('data-add')) { addToCart(x, st.size); openCart(); }
  });
  draw();
  renderMore(x.p, [x.id]);
}

/* ---------------- cart ---------------- */
function addToCart(x, size, set = '') {
  const ex = cart.find(c => c.id === x.id && c.size === size);
  if (ex) ex.qty++; else cart.push({ id: x.id, size, qty: 1, set });
  renderCart();
}
/* Cart suggestions come from relations between product types, not from a fixed product.
   A top asks for the bottom of the same print and the other way round, then the pareo. A one-piece asks for the pareo.
   A men's short asks for another short and, later, Para aventuras. In Shopify this is the free Search & Discovery app:
   "Complementary products" per product (or by rule per type), read in the bag with the recommendations API. */
const COMPLETE = {
  top: [{ k: 'samePrint', kind: 'bot', why: 'Completa el set' }, { k: 'soon', what: 'pareo' }],
  bot: [{ k: 'samePrint', kind: 'top', why: 'Completa el set' }, { k: 'soon', what: 'pareo' }],
  one: [{ k: 'soon', what: 'pareo' }],
  short: [{ k: 'otherPrint', kind: 'short', why: 'Otro estampado para él' }, { k: 'soon', what: 'aventuras' }],
};
const SOON = { pareo: { t: 'Pareo', n: 'Pareo Tigrilo × Fringe Mod', why: 'Completa tu look' }, aventuras: { t: 'Selva', n: 'Bloqueador y repelente', why: 'Para aventuras' } };
function suggestions() {
  const inCart = new Set(cart.map(c => c.id)), seen = new Set(), out = [];
  cart.forEach(c => { const x = byId[c.id]; (COMPLETE[x.kind] || []).forEach(r => {
    if (r.k === 'samePrint') {
      if (cart.some(o => byId[o.id].p === x.p && byId[o.id].kind === r.kind)) return;
      const y = PRODS.find(y => y.p === x.p && y.kind === r.kind && !inCart.has(y.id) && !seen.has(y.id));
      if (y) { seen.add(y.id); out.push({ y, why: r.why + ' ' + x.pn, set: c.set }); }
    }
    if (r.k === 'otherPrint') {
      const y = PRODS.find(y => y.kind === r.kind && y.p !== x.p && !inCart.has(y.id) && !seen.has(y.id) && !cart.some(o => byId[o.id].p === y.p));
      if (y) { seen.add(y.id); out.push({ y, why: r.why }); }
    }
    if (r.k === 'soon' && !seen.has(r.what)) { seen.add(r.what); out.push({ soon: SOON[r.what] }); }
  }); });
  return [...out.filter(o => o.y), ...out.filter(o => o.soon)].slice(0, 2);
}
const thumbOf = x => x.cut ? `<img class="ct" src="${P(x.cut)}" alt="">` : `<img class="cc" src="${prodImg(x).src}" alt="">`;
function renderCart() {
  $('#cc').textContent = cart.reduce((a, c) => a + c.qty, 0);
  const bd = $('#cartBd'), ft = $('#cartFt');
  if (!cart.length) { bd.innerHTML = '<p class="empty">Tu bolsa está vacía.</p>'; ft.innerHTML = ''; return; }
  const groups = {}; cart.forEach((c, i) => { (groups[c.set || 'Piezas sueltas'] = groups[c.set || 'Piezas sueltas'] || []).push([c, i]); });
  const sug = suggestions();
  bd.innerHTML = Object.entries(groups).map(([g, list]) => `<div class="grp">${g}</div>` + list.map(([c, i]) => { const x = byId[c.id]; return `
    <div class="cit"><div class="t">${thumbOf(x)}</div>
      <div><b>${pname(x)}</b>
        <select data-csize="${i}" aria-label="Talla">${x.sizes.map(([z]) => `<option ${z === c.size ? 'selected' : ''}>${z}</option>`).join('')}</select><br>
        <span class="qty"><button data-q="${i}:-1" aria-label="Quitar uno">−</button><span>${c.qty}</span><button data-q="${i}:1" aria-label="Agregar uno">+</button></span>
        <a class="rm" data-rm="${i}">Quitar</a></div>
      <span>${soles(x.price * c.qty)}</span></div>`; }).join('')).join('') +
    (sug.length ? `<div class="ups"><div class="grp">Te puede servir</div>${sug.map(o => o.y
      ? `<div class="up"><img src="${prodImg(o.y).src}" alt=""><p>${pname(o.y)}<small>${o.why} · ${soles(o.y.price)}</small></p><button data-up="${o.y.id}" data-upset="${o.set || ''}">Agregar</button></div>`
      : `<div class="up soon"><span class="ph" aria-hidden="true">${o.soon.t}</span><p>${o.soon.n}<small>${o.soon.why}</small></p><em>Pronto</em></div>`).join('')}</div>` : '');
  const sub = cart.reduce((a, c) => a + byId[c.id].price * c.qty, 0);
  ft.innerHTML = `<div class="l"><span>Subtotal</span><span>${soles(sub)}</span></div><div class="l t"><span>Total</span><span>${soles(sub)}</span></div>
    <p>Envío gratis a 8 distritos de Lima. Al resto del Perú, S/ 15.</p><button class="btn full" data-act="pay">Ir a pagar</button>`;
  layoutPins();
}
$('#cart').addEventListener('click', e => {
  const t = e.target.closest('[data-q],[data-rm],[data-up]'); if (!t) return;
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(':').map(Number); cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); }
  if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
  if (t.dataset.up) { const y = byId[t.dataset.up]; const z = (y.sizes.find(([z, q]) => z === 'M' && q) || y.sizes.find(([, q]) => q) || y.sizes[0])[0]; cart.push({ id: y.id, size: z, qty: 1, set: t.dataset.upset || '' }); }
  renderCart();
});
$('#cart').addEventListener('change', e => { const i = e.target.dataset.csize; if (i !== undefined) { cart[+i].size = e.target.value; toast('Talla cambiada a ' + e.target.value); } });

/* ---------------- panels ---------------- */
function openSide(id) { $$('.side').forEach(s => s.classList.toggle('on', s.id === id)); $('#dim').classList.add('on'); setTimeout(layoutPins, 400); }
function closeSide() { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); if (route === 'carrito') go('ficha/' + SET_DEFAULT, true); setTimeout(layoutPins, 400); }
function openCart() { renderCart(); openSide('cart'); }
/* size guide. From a product: only the table of that model. From the footer: Mujer or Hombre, and in Mujer one table per model.
   Example numbers until she sends her measurements. In Shopify each model is one size chart she edits, linked to its products */
const GD = {
  top: { t: 'Tops', h: ['Talla', 'Busto', 'Bajo busto', 'US'], r: [['XS', '78 a 82', '66 a 70', '2'], ['S', '83 a 87', '71 a 75', '4'], ['M', '88 a 92', '76 a 80', '6'], ['L', '93 a 97', '81 a 85', '8'], ['XL', '98 a 102', '86 a 90', '10']], how: 'Mide el busto en la parte más llena y el bajo busto justo debajo, con la cinta paralela al piso.' },
  bot: { t: 'Bottoms', h: ['Talla', 'Cintura', 'Cadera', 'US'], r: [['XS', '60 a 64', '86 a 90', '2'], ['S', '65 a 69', '91 a 95', '4'], ['M', '70 a 74', '96 a 100', '6'], ['L', '75 a 79', '101 a 105', '8'], ['XL', '80 a 84', '106 a 110', '10']], how: 'Mide la cintura en la parte más angosta y la cadera en la parte más ancha.' },
  one: { t: 'Enteras', h: ['Talla', 'Busto', 'Cintura', 'Cadera', 'US'], r: [['XS', '78 a 82', '60 a 64', '86 a 90', '2'], ['S', '83 a 87', '65 a 69', '91 a 95', '4'], ['M', '88 a 92', '70 a 74', '96 a 100', '6'], ['L', '93 a 97', '75 a 79', '101 a 105', '8'], ['XL', '98 a 102', '80 a 84', '106 a 110', '10']], how: 'Mide el busto en la parte más llena, la cintura en la más angosta y la cadera en la más ancha.' },
  short: { t: 'Hombre', h: ['Talla', 'Cintura', 'US'], r: [['S', '74 a 79', '28 a 30'], ['M', '80 a 85', '31 a 33'], ['L', '86 a 92', '34 a 36'], ['XL', '93 a 99', '37 a 39']], how: 'Mide la cintura donde usas el short.' }
};
/* her own tables: SZT['top/triángulo'] = { n, h, r }. The guide tool saves and shares them (route tallas/...), the latest one wins.
   `off` removes a model she added. Every value is typed by a person, so it is escaped before it is drawn */
const SZT = {};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const okTable = t => t && Array.isArray(t.h) && Array.isArray(t.r) && t.h.length <= 8 && t.r.length <= 14 && t.r.every(Array.isArray);
let gArgs = [null, 'm', 'top'], gEd = null; /* gEd: the table being edited { key, n, h, r, add } */
const gShapes = kind => kind === 'short' ? ['Short reversible'] : [...new Set(PRODS.filter(y => y.kind === kind).map(y => y.shape))];
const gRead = () => { if (!gEd) return; $$('#guideBd [data-gh]').forEach(i => gEd.h[+i.dataset.gh] = i.value.trim()); $$('#guideBd [data-gc]').forEach(i => { const [r, c] = i.dataset.gc.split(':'); gEd.r[+r][+c] = i.value.trim(); }); const n = $('#guideBd [data-gn]'); if (n) gEd.n = n.value.trim(); };
const gForm = () => `<section class="gtb ged"><form>${gEd.add ? `<input class="gn" data-gn value="${esc(gEd.n)}" placeholder="Nombre del modelo" aria-label="Nombre del modelo" maxlength="40" required>` : `<h4>${cap1(gEd.n)}</h4>`}
  <div class="gsc"><table class="sgt"><tr>${gEd.h.map((c, i) => `<th><input data-gh="${i}" value="${esc(c)}" aria-label="Nombre de la columna" maxlength="24">${i ? `<button type="button" data-gdc="${i}" aria-label="Quitar medida">&times;</button>` : ''}</th>`).join('')}<th></th></tr>
  ${gEd.r.map((r, i) => `<tr>${gEd.h.map((h, c) => `<td><input data-gc="${i}:${c}" value="${esc(r[c] || '')}" aria-label="${esc(h)}" maxlength="24"></td>`).join('')}<td><button type="button" data-gdr="${i}" aria-label="Quitar talla">&times;</button></td></tr>`).join('')}</table></div>
  <div class="gad"><button type="button" data-gar>+ Talla</button><button type="button" data-gac>+ Medida</button></div>
  <div class="gok"><button class="btn" type="submit">Guardar</button><button type="button" data-gx>Cancelar</button></div></form></section>`;
function guide(x, who = 'm', kind = 'top') {
  const keep = gArgs[0] === x && gArgs[1] === who && gArgs[2] === kind && $('#guide').classList.contains('on') ? $('#guideBd').scrollTop : 0;
  gArgs = [x, who, kind];
  if (x) { kind = x.kind; who = x.kind === 'short' ? 'h' : 'm'; }
  if (who === 'h') kind = 'short';
  const g = GD[kind];
  const own = Object.keys(SZT).filter(k => k.startsWith(kind + '/') && SZT[k].add && !SZT[k].off).map(k => k.slice(kind.length + 1));
  const shapes = kind === 'short' && x ? ['Short reversible'] : x ? [x.shape] : [...gShapes(kind), ...own];
  let sample = false;
  const table = s => {
    const key = kind + '/' + s, t = SZT[key] || g;
    if (gEd && gEd.key === key) return gForm();
    if (!SZT[key]) sample = true;
    return `<section class="gtb"><h4>${esc(cap1(t.add ? t.n : s))}${edPriv ? `<span>${t.add ? `<button data-goff="${esc(key)}">Quitar</button>` : ''}<button data-ged="${esc(key)}">Editar</button></span>` : ''}</h4><table class="sgt"><tr>${t.h.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${t.r.map(r => `<tr>${t.h.map((h, i) => `<td>${esc(r[i] || '')}</td>`).join('')}</tr>`).join('')}</table></section>`;
  };
  const tables = shapes.map(table).join('');
  $('#guideBd').innerHTML = `${x ? `<p class="gfor">${pname(x)}</p>` : `<div class="gwho"><button class="${who === 'm' ? 'on' : ''}" data-gwho="m">Mujer</button><button class="${who === 'h' ? 'on' : ''}" data-gwho="h">Hombre</button></div>
    ${who === 'm' ? `<div class="tabs">${['top', 'bot', 'one'].map(k => `<button class="${k === kind ? 'on' : ''}" data-gk="${k}">${GD[k].t}</button>`).join('')}</div>` : ''}`}
    <p class="gnote">Medidas del cuerpo en centímetros.</p>
    ${tables}
    ${x || !edPriv ? '' : gEd && gEd.add && !SZT[gEd.key] ? gForm() : '<button class="gnew" data-gnew>+ Agregar modelo</button>'}
    <div class="how"><svg viewBox="0 0 110 150" fill="none" stroke="#1f3a2c" stroke-width="1.2"><path d="M40 10c-4 8-4 16 0 22M70 10c4 8 4 16 0 22M36 34c-10 4-14 14-12 30l6 40h50l6-40c2-16-2-26-12-30"/><path d="M26 56h58" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M28 70h54" stroke-dasharray="3 3" stroke="#c4553b"/><path d="M32 104l-2 40M78 104l2 40"/></svg>
    <p>${g.how}</p></div>
    ${sample ? '<p class="ex">Medidas de ejemplo hasta tener la tabla de Tigrilo.</p>' : ''}
    ${edPriv ? '<p class="ex">Estás editando con tu enlace privado. Nadie más ve estos botones. <button data-goffed>Cerrar edición en este equipo</button></p>' : ''}
    ${x ? `<button class="lnk gall" data-gall="${kind}">Ver todas las tablas</button>` : ''}`;
  $('#guideBd').scrollTop = keep;
  openSide('guide');
}
const gAgain = () => guide(...gArgs);
async function gSave(key, t) {
  if (!edPriv) return;
  const d = JSON.stringify(t = { t: Date.now(), ...t }); SZT[key] = t;
  parent.postMessage({ t: 'szsave', key, body: JSON.stringify({ d, s: b64(await crypto.subtle.sign(ECS, edPriv, szBytes(key, d))) }), device: devNow() }, '*');
}
/* Only Carito edits the tables. Her private link carries a key: the browser signs each table with it, and everybody's browser
   checks the signature against the public half below. A table without her signature is ignored, whoever saves it.
   Saved body: { d: '{"t":time,"n":…,"h":[…],"r":[…]}', s: signature }. The newest signed one wins. The key is never in these files */
const EDK = { kty: 'EC', crv: 'P-256', x: 'lfNZKXRH5CS930i4EhSC96tx_pPaDpnz3vfNjK0KQq4', y: 'A0OCZpA3JI-P6I_E1ALYNsDHH_Lq-PqJ-wZbwa32yOk' }, ECP = { name: 'ECDSA', namedCurve: 'P-256' }, ECS = { name: 'ECDSA', hash: 'SHA-256' };
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''), unb = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const szBytes = (key, d) => new TextEncoder().encode(key + '\n' + d);
let edPriv = null; const edPub = window.crypto && crypto.subtle ? crypto.subtle.importKey('jwk', EDK, ECP, false, ['verify']) : null, szOk = new Map();
async function szCheck(key, body) {
  const id = key + '\n' + body; if (szOk.has(id)) return szOk.get(id);
  let t = null;
  try { const o = JSON.parse(body); if (edPub && o.d && o.s && await crypto.subtle.verify(ECS, await edPub, unb(o.s), szBytes(key, o.d))) { t = JSON.parse(o.d); if (!okTable(t)) t = null; } } catch (e) { /* not hers */ }
  szOk.set(id, t); return t;
}
async function szLoad(rows) {
  const best = {};
  for (const [k, body] of rows) { const t = await szCheck(k, body); if (t && !(best[k] && best[k].t >= t.t)) best[k] = t; }
  Object.entries(best).forEach(([k, t]) => { if (!(SZT[k] && SZT[k].t > t.t)) SZT[k] = t; });
  if (!gEd && $('#guide').classList.contains('on')) gAgain();
}
async function edOn(k) {
  if (!edPub || !/^[\w-]{43}$/.test(k || '')) return false;
  try {
    const p = await crypto.subtle.importKey('jwk', { ...EDK, d: k }, ECP, false, ['sign']), m = szBytes('x', 'x');
    if (!await crypto.subtle.verify(ECS, await edPub, await crypto.subtle.sign(ECS, p, m), m)) return false;
    edPriv = p; return true;
  } catch (e) { return false; }
}
/* her link: …/v2/#editar=<key>. The key leaves the address bar at once and stays in her browser */
(async () => {
  const m = location.hash.match(/^#editar=(.*)$/), store = v => { try { if (v === undefined) return localStorage.getItem('tg-editora'); v ? localStorage.setItem('tg-editora', v) : localStorage.removeItem('tg-editora'); } catch (e) { /* private window */ } };
  if (m) history.replaceState(null, '', location.pathname + location.search + '#inicio');
  window.edOff = () => { store(''); edPriv = null; gEd = null; gAgain(); toast('Edición cerrada en este equipo'); };
  const ok = await edOn(m ? m[1] : store());
  if (!m) return;
  if (!ok) return toast('Este enlace de edición no es válido');
  store(m[1]); hideP10(); guide(); toast('Ya puedes editar tus tablas');
})();
$('#guide').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, kind = gArgs[1] === 'h' ? 'short' : gArgs[0] ? gArgs[0].kind : gArgs[2];
  if (!edPriv) return;
  if (b.hasAttribute('data-goffed')) return edOff();
  if (d.ged) { const s = d.ged.slice(kind.length + 1), t = SZT[d.ged] || GD[kind]; gEd = { key: d.ged, n: t.add ? t.n : s, add: t.add, h: [...t.h], r: t.r.map(r => [...r]) }; return gAgain(); }
  if (b.hasAttribute('data-gnew')) { gEd = { key: kind + '/' + Date.now().toString(36), n: '', add: 1, h: [...GD[kind].h], r: GD[kind].r.map(r => r.map((c, i) => i ? '' : c)) }; gAgain(); const n = $('#guideBd [data-gn]'); n.scrollIntoView({ block: 'center' }); return n.focus(); }
  if (d.goff) { gSave(d.goff, { ...SZT[d.goff], t: Date.now(), off: 1 }); toast('Modelo quitado'); return gAgain(); }
  if (!gEd) return;
  if (b.hasAttribute('data-gx')) { gEd = null; return gAgain(); }
  if (b.hasAttribute('data-gar') || b.hasAttribute('data-gac') || d.gdr || d.gdc) {
    gRead();
    if (b.hasAttribute('data-gar') && gEd.r.length < 14) gEd.r.push(gEd.h.map(() => ''));
    if (b.hasAttribute('data-gac') && gEd.h.length < 8) { gEd.h.push(''); gEd.r.forEach(r => r.push('')); }
    if (d.gdr) gEd.r.splice(+d.gdr, 1);
    if (d.gdc) { gEd.h.splice(+d.gdc, 1); gEd.r.forEach(r => r.splice(+d.gdc, 1)); }
    gAgain();
  }
});
$('#guide').addEventListener('submit', e => {
  e.preventDefault(); if (!gEd) return; gRead();
  const { key, n, add, h } = gEd, r = gEd.r.filter(l => l.some(Boolean));
  if (!h.every(Boolean)) return toast('Ponle nombre a cada medida');
  if (!r.length) return toast('Agrega al menos una talla');
  gEd = null; gSave(key, { ...(add ? { add: 1 } : {}), n, h, r }); gAgain(); toast('Tabla guardada');
});
$('#guide').addEventListener('click', e => { const t = e.target.closest('[data-gwho],[data-gk],[data-gall]'); if (!t) return; gEd = null; if (t.dataset.gwho) guide(null, t.dataset.gwho); else if (t.dataset.gk) guide(null, 'm', t.dataset.gk); else guide(null, t.dataset.gall === 'short' ? 'h' : 'm', t.dataset.gall); });
/* Pucallpa photos, large */
function puc(i) {
  let d = $('#puc'); if (!d) { d = document.createElement('dialog'); d.id = 'puc'; document.body.append(d); d.addEventListener('click', e => { const b = e.target.closest('[data-pd]'); if (b) puc(+b.dataset.pd); else if (e.target.closest('[data-pc]') || e.target === d) d.close(); }); d.addEventListener('keydown', e => { const n = +d.dataset.i; if (e.key === 'ArrowRight') puc(n + 1); if (e.key === 'ArrowLeft') puc(n - 1); }); }
  const n = PUCALLPA.length; i = (i + n) % n; d.dataset.i = i;
  d.innerHTML = `<img src="${F(PUCALLPA[i][0])}" alt="${PUCALLPA[i][2]}"><button class="pp" data-pd="${i - 1}" aria-label="Foto anterior">&lsaquo;</button><button class="pn" data-pd="${i + 1}" aria-label="Foto siguiente">&rsaquo;</button><button class="px" data-pc aria-label="Cerrar">&times;</button>`;
  if (!d.open) d.showModal();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-puc]'); if (b) puc(+b.dataset.puc); });
function video(poster) { const box = $('#vmodal .box'); let im = $('#vposter'); if (!im) { im = document.createElement('img'); im.id = 'vposter'; im.alt = ''; box.prepend(im); } im.src = poster; $('#vmodal').classList.add('on'); }

/* Notas del estudio: her nine blog posts of today, with her titles. In Shopify it is the same blog, sorted by tag.
   [kind, date, title, handle, image, summary, image position] */
const BLOGIMG = 'https://cdn.shopify.com/s/files/1/0673/5252/7125/files/';
const NEWS = [
  ['articulo', 'Sep 2026', 'Sucy Gómez: la nueva voz de Cantagallo', 'sucy-gomez-la-nueva-voz-de-cantagallo', 'Screenshot_2026-09-21_at_3.23.47_PM.png', 'La primera colección de Sucy como diseñadora independiente.', '50% 20%'],
  ['resena', 'Jun 2026', 'Reflexiones de una Parlanchina', 'laparlanchina-latigrila', '1.png', 'La Tigrila, por Isabella Ibañez De La Puente.'],
  ['prensa', 'Ene 2026', 'Chica Asia Sur: Marilei Galindo', 'chica-asia-sur-marilei-galindo-x-tigrilo-swim', 'REVISTA_Asia_Sur_x_Tigrilo._262_Page_2.png', 'Tigrilo en la revista Asia Sur.', '0 50%'],
  ['prensa', 'Ene 2026', 'Asia Sur: The Conscious Universe of Tigrilo Swim', 'asia-sur-sustainable-swimwear-interview', 'Publireportaje_TigriloSwim_AsiaSur.png', 'El universo consciente de Tigrilo Swim.', '50% 0'],
  ['articulo', 'Nov 2025', 'Tigrilo Swim x Inkaterra: Sustainable Fashion Meets Amazon Luxury', 'tigrilo-swim-x-inkaterra-sustainable-fashion-meets-amazon-luxury', 'Cantagallo_Portraits_Edit-11.jpg', 'Las fotos de Hoja Nueva en dos hoteles de Inkaterra.', '72% 50%'],
  ['prensa', 'Ago 2025', 'Featured in British Vogue’s Iconic September Issue', 'featured-in-british-vogue-s-iconic-september-issue', 'Vogue_September_25_Cover.jpg', 'Tigrilo en la edición de septiembre de British Vogue.', '50% 0'],
  ['articulo', 'Ago 2025', 'Sustainable Summer Soirée in the Hamptons', 'sustainable-summer-soiree-in-the-hamptons', 'TIGRILOxPAZLIFESTYLExBAKERHOUSE_Selection-07.jpg', 'El prelanzamiento de Hoja Nueva en East Hampton.'],
  ['prensa', 'Ago 2025', 'British Vogue: Tigrilo x Hoja Nueva', 'tigrilo-x-hoja-nueva-featured-in-vogue-aug-2025', 'Cover_1.png', 'Tigrilo en la edición de agosto de British Vogue.', '50% 0'],
  ['prensa', 'Ago 2025', 'Tigrilo Swim in British Vogue July 2025', 'british-vogue-x-tigrilo-swim', 'VOGUERETAIL_TIGRILOSWIM_JULY.png', 'Tigrilo en la edición de julio de British Vogue.', '50% 22%']
];
document.addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if (!b) return; $$('[data-nf]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); $$('.notas .note').forEach(n => n.hidden = !!b.dataset.nf && n.dataset.k !== b.dataset.nf); });

/* ---------------- views ---------------- */
const SET_DEFAULT = 'kira-triangle-bikini-top-pre-order';
const BUILD_DEFAULT = 'aurelia-triangle-top-cacao';
const NEW = printsIn(PRODS.filter(x => x.col === 'cacao'));
const LOGOS = { prensa: [['british-vogue.png', 'Vogue', 'vg'], ['cover.png', 'Cover'], ['asia-sur.svg', 'Asia Sur', 'sq'], ['cosas.png', 'COSAS', 'cs'], ['la-parlanchina.png', 'La Parlanchina']], alianzas: [['hoja-nueva.png', 'Hoja Nueva', 'hn'], ['adventure-seeker.png', 'Adventure Seeker'], ['paz-lifestyle.png', 'Paz Lifestyle']] };
const shopSkeleton = () => `<div id="shopHead"></div><div class="bar"><div class="in" id="filt"></div></div><div class="wrap" id="colBody"></div>`;

function colBlock(h, i) {
  const c = colOf(h), info = COLINFO[h], list = PRODS.filter(x => x.col === h), ps = printsIn(list), men = h === 'hombre';
  const strip = [...new Set([...ps.map(firstOf), ...list])].slice(0, 4);
  return `<section class="cblk ${i % 2 ? 'flip' : ''}" id="c-${h}"><div class="wrap cin">
    <a class="cim" href="${colHref(h)}" aria-label="Ver ${c.n}"><img src="${info.img(1200)}" alt="" loading="${i ? 'lazy' : 'eager'}"></a>
    <div class="ctx">
      <span class="ssn">${SEASON[h]}${men ? ' · Tigrilo × Adventure Seeker' : ''}</span>
      <h2>${c.n}</h2>
      <p class="cst">${info.story}</p>
      ${men ? '' : `<div class="cps">${ps.map(p => `<a href="#ficha/${firstOf(p).id}"><i style="${swBg(p)}"></i><span>${firstOf(p).pn}</span></a>`).join('')}</div>`}
      <div class="cstrip">${strip.map(x => { const pi = prodImg(x); return `<a class="${pi.cut ? 'cut' : ''}" href="#ficha/${x.id}" aria-label="${pname(x)}"><img src="${pi.src}" alt="" loading="lazy"></a>`; }).join('')}</div>
      <a class="btn" href="${colHref(h)}">${men ? 'Ver los shorts' : 'Ver la colección'}</a>
    </div></div></section>`;
}

/* the next collection: cover, beadwork details and the technical drawings of its six prints, before the model photos */
const CACAO_PRINTS = ['aurelia', 'flora', 'nativa', 'solana', 'torampi', 'valentina'];
function cacaoBlock() {
  const I = f => '../img/cacao/' + f;
  return `<section class="cblk soon" id="c-cacao"><div class="wrap cin">
    <div class="cim"><img src="${I('portada.jpg')}" alt="Bikini Cacao con detalles de mostacilla" loading="eager"></div>
    <div class="ctx">
      <span class="ssn">${SEASON.cacao} · Próximamente</span>
      <h2>Cacao</h2>
      <p class="cst">La naturaleza encuentra su expresión en infinitas formas, colores y texturas. El cacao, con sus tonalidades vibrantes, superficies irregulares y flores delicadas, revela una belleza que habita tanto en lo exuberante como en lo sutil.</p><p class="cst">Esta colección toma inspiración de ese universo para explorar la feminidad en todas sus expresiones: fuerte y delicada, espontánea y cambiante, única e imperfecta. Una interpretación de la naturaleza a través del diseño, donde las formas orgánicas, los contrastes y las texturas celebran la belleza de ser y expresarse libremente.</p>
      <div class="ctech">${CACAO_PRINTS.map(k => `<figure><img src="${I('tech-' + k + '.png')}" alt="" loading="lazy"><figcaption>${cap1(k)}</figcaption></figure>`).join('')}</div>
      <div class="cstrip">${['detalle-2.jpg', 'detalle-3.jpg', 'detalle-5.jpg', 'detalle-4.jpg'].map(f => `<span><img src="${I(f)}" alt="" loading="lazy"></span>`).join('')}</div>
      <form class="notify" onsubmit="event.preventDefault();toast('Gracias. Así avisaría el lanzamiento.')"><input type="email" placeholder="Tu correo" aria-label="Tu correo"><button class="btn">Avísame</button></form>
    </div></div></section>`;
}
/* category pages that open later (Ropa, Accesorios): same template, honest about what is coming */
const CATS = {
  ropa: { t: 'Ropa', crumb: 'Mujer', p: 'Vestidos, tops y bottoms para después del mar.', subs: [['Vestidos', 'Para la playa y la ciudad.'], ['Tops', 'Para combinar con tus bikinis.'], ['Bottoms', 'Faldas, shorts y pantalones.']] },
  accesorios: { t: 'Accesorios', crumb: 'Tienda', p: 'Lo que completa el look, del pareo a lo que llevas a la selva.', subs: [['Pareos', 'Dale un toque especial a tu look de verano con pareos únicos, diseñados en colaboración con artistas peruanos.'], ['Calzado', 'Sandalias y más.'], ['Carteras', 'Para la playa.'], ['Para aventuras', 'Accesorios versátiles y funcionales, pensados para acompañarte dentro y fuera del agua.'], ['Selección Tigrilo', 'Una selección curada de accesorios, objetos y piezas especiales de artistas, artesanas y marcas que admiramos, inspiradas en nuestra cultura y naturaleza.', 'Elegidos por Tigrilo']] }
};
function catView(k) {
  const c = CATS[k];
  return `
    <div class="wrap chead"><span class="crumb">${c.crumb}</span><h1>${c.t}</h1><p>${c.p}</p></div>
    <section class="sec catsec"><div class="wrap"><div class="cats">${c.subs.map(([n, d, tag]) => `<div class="catc"><div class="im"><span>${n}</span></div>${tag ? `<span class="colab">${tag}</span>` : ''}<b>${n}</b><p>${d}</p><em>Próximamente</em></div>`).join('')}</div>
    <p class="catnote">Mientras tanto: <a class="lnk" href="#bikinis">Ver bikinis</a> <a class="lnk" href="#hombre">Ver hombre</a></p></div></section>`;
}

const VIEWS = {
  ropa: () => catView('ropa'),
  accesorios: () => catView('accesorios'),
  collabs() {
    const men = PRODS.filter(x => x.col === 'hombre');
    return `
    <div class="wrap chead"><span class="crumb">Tigrilo</span><h1>Collabs</h1><p>Productos que diseñamos junto a otras marcas. Cada uno vive en su categoría y lleva el nombre de la collab.</p></div>
    ${COLLABS.map((c, i) => `<section class="clb ${c.live ? '' : 'soon'}"><div class="wrap clin">
      <div class="clt"><span class="colab">Tigrilo × ${c.n}</span><h2>${c.n}</h2><span class="ssn">${c.what} · ${c.st}</span><p class="cst">${c.txt}</p>
        ${c.live ? `<a class="btn" href="#hombre">Ver los shorts</a>` : ''}</div>
      ${c.live ? `<div class="cstrip">${men.map(x => `<a href="#ficha/${x.id}" aria-label="${pname(x)}"><img src="${prodImg(x).src}" alt="" loading="lazy"></a>`).join('')}</div>`
        : `<div class="cim ph"><span>${c.n}</span><small>Fotos en camino</small></div>`}
    </div></section>`).join('')}`;
  },
  inicio() {
    const tiles = [['hoja-nueva', F('hn-portada-v')], ['butterfly', F('mariposa-portada')], ['agua-dulce', F('ad-portada-chair')], ['hombre', MEN_PHOTO(900)]];
    return `
    <section class="hero" id="hero">
      <div class="slide on s1"><picture><source media="(max-width: 819px)" srcset="${F('portada-cacao-m')}"><img src="${F('portada-cacao-wide')}" alt="Bikini Valentina, colección Cacao"></picture>
        <div class="tx"><span class="cap">Tigrilo Swim · Perú</span><h1>Inspirado en los colores del Perú.</h1><p>Todos nuestros bikinis están hechos con materiales reciclados y confeccionados por mujeres en Perú.</p>
        <div class="bt"><a class="btn light" href="#bikinis">Ver bikinis</a><a class="btn line" href="#arma">Arma tu bikini</a></div></div>
        <button class="play" data-video="cantagallo-portrait"><i>&#9654;</i>Video de campaña</button></div>
      <div class="slide s2"><picture><source media="(max-width: 819px)" srcset="${F('hn-rio-m')}"><img src="${F('hn-rio')}" alt="Bikini Hoja Nueva junto al río"></picture>
        <div class="tx"><span class="cap">Hoja Nueva · SS26</span><h1>Inspirado en la Amazonía. <em>Diseñado para protegerla.</em></h1>
        <div class="bt"><a class="btn light" href="#bikinis/hoja-nueva">Comprar Hoja Nueva</a><a class="btn line" href="#arma">Arma tu bikini</a></div></div>
        <button class="play" data-video="teal-boat"><i>&#9654;</i>Video de campaña</button></div>
      <button class="arr l" data-slide="-1" aria-label="Anterior">&#8249;</button><button class="arr r" data-slide="1" aria-label="Siguiente">&#8250;</button>
      <div class="dots"><button class="on" data-dot="0" aria-label="Diapositiva 1"></button><button data-dot="1" aria-label="Diapositiva 2"></button></div>
    </section>
    <div class="vals"><span>Telas recicladas</span><span>Producción ética</span><span>Liderado por mujeres</span><span>Detalles hechos a mano</span></div>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Lo nuevo · Cacao Sunset</h2><p>Compra el set por estampado.</p></div><a class="lnk" href="#bikinis/cacao">Ver la colección</a></div>
      <div class="prints" id="homePrints">${NEW.map(p => { const x = firstOf(p); return `<a class="pcard" href="#ficha/${x.id}"><div class="im" style="background:url(../img/cacao/fondo-${p}.jpg) center/cover"><img class="ph set" src="../img/cacao/home-${p}.jpg" alt="Set ${x.pn}">${[x, piecesOf(p).find(y => y.kind === 'bot')].filter(Boolean).map((y, i) => `<img class="cut ${i ? 'cb' : 'ct'}" src="${prodImg(y).src}" alt="">`).join('')}</div><div class="ft"><i class="sw" style="${swBg(p)}"></i><div><b>${x.pn}</b><small>${piecesOf(p).length} piezas · desde ${soles(Math.min(...piecesOf(p).map(y => y.price)))}</small></div></div></a>`; }).join('')}</div>
    </div></section>
    <section class="sec off" id="arma"><div class="wrap">
      <div class="shead"><div><h2>Arma tu bikini</h2><p>El top y el bottom van por separado. Elige forma y talla de cada pieza.</p></div><a class="lnk" href="#arma">Abrir en página completa</a></div>
      <div class="bld" id="homeBuilder"></div>
    </div></section>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Colecciones</h2><p>Cada una pinta una parte del Perú y de la Amazonía.</p></div><a class="lnk" href="#colecciones">Ver todas las colecciones</a></div>
      <div class="ctiles">${tiles.map(([h, src]) => `<a class="ctile" href="${colHref(h)}"><div class="im"><img src="${src}" alt="" loading="lazy"></div><b>${colOf(h).n}</b><small>${SEASON[h]}</small></a>`).join('')}</div>
    </div></section>
    <section class="story">
      <div class="vid" data-video="art-2"><img src="${F('art-2')}" alt=""><span class="pl" aria-hidden="true">&#9654;</span><span class="vl">Video · Artesanas Shipibo-Konibo</span></div>
      <div class="green"><span class="cap">Artesanas Shipibo-Konibo</span><div><h2 class="qt">Sin ellas este sueño no sería posible.</h2><p>Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.</p><a class="btn light" href="#historia">Conoce la historia</a></div></div>
    </section>
    <section class="sec"><div class="wrap">
      <div class="shead"><div><h2>Tigrilo Bajo el Sol</h2><p><a href="https://www.instagram.com/tigrilo.swim/" target="_blank" rel="noopener">@tigrilo.swim</a></p></div></div>
      <div class="ig">${['mariposa-shirt', 'hn-jungle', 'mariposa-coconut', 'hn-azura-lancha', 'mariposa-boat'].map(f => `<img src="${F(f)}" alt="" loading="lazy">`).join('')}</div>
    </div></section>
    <section class="sec off press"><div class="wrap">
      <span class="cap">As featured in</span>
      <div class="plogos">${LOGOS.prensa.map(([f, n, c]) => `<img class="${c || ''}" src="../img/press/${f}" alt="${n}" title="${n}">`).join('')}</div>
    </div></section>
    <section class="sec"><div class="wrap news">
      <div><h2>Regístrate y recibe 10% OFF <br class="dk">en tu primera compra</h2><p>Colecciones nuevas e historias del estudio.</p></div>
      <form onsubmit="event.preventDefault();toast('Gracias. Así llegaría tu código de 10% OFF.')"><input placeholder="Tu correo" aria-label="Tu correo" type="email"><button>Suscribirme</button></form>
    </div></section>`;
  },
  colecciones() {
    return `
    <div class="wrap chead"><span class="crumb">Tienda</span><h1>Colecciones</h1><p>Cada colección pinta una parte de la Amazonía y del Perú. Las anteriores siguen a la venta mientras queden piezas.</p></div>
    <nav class="cidx" aria-label="Colecciones"><div class="wrap">${IDX_ORDER.map(h => `<a href="#colecciones/${h}" data-cidx="${h}">${cname(h)}<small>${SEASON[h]}</small></a>`).join('')}</div></nav>
    ${COL_ORDER.map((h, i) => colBlock(h, i)).join('')}`;
  },
  arma() {
    return `
    <div class="wrap chead"><span class="crumb">Tienda</span><h1>Arma tu bikini</h1><p>Elige el estampado y combina el top y el bottom que quieras, cada uno en su talla.</p>
      <ol class="steps"><li>Elige el estampado</li><li>Cambia el modelo o el estampado con las flechas</li><li>Elige la talla de cada pieza</li></ol></div>
    <section class="sec armasec"><div class="wrap"><div class="bld" id="armaBuilder"></div></div></section>`;
  },
  bikinis: shopSkeleton,
  hombre: shopSkeleton,
  ficha() { return `<div class="wrap"><div class="pdp" id="pdp"></div></div><div id="pdpMore"></div>`; },
  /* Our Story, in the order of Ale's proposal (2026-12-21), with the texts and photos of 2026-12-25. Texts live in historia.js */
  historia() {
    const para = l => l.map(([es, , k]) => `<p${k ? ' class="q"' : ''}>${es}</p>`).join('');
    const ARTE = [['carito-taller', 'g8', 'Carito eligiendo colores con las artesanas en Cantagallo'], ['tira', 'g4', 'Una flor de mostacilla tejida en la punta de una tira'], ['elisa', 'g4', 'Elisa tejiendo mostacillas'], ['elisa-risa', 'g8', 'Elisa riendo durante el trabajo'], ['flor', 'g4', 'Una flor de mostacilla unida a la tira'], ['mostacilla', 'g4', 'Tejidos de mostacilla con diseños Kené'], ['colores', 'g4', 'Muestras de tela y flores de mostacilla']];
    return `
    <section class="story tall">
      <div class="vid" data-video="art-2"><img src="${F('art-2')}" alt=""><span class="pl" aria-hidden="true">&#9654;</span><span class="vl">Video · Artesanas Shipibo-Konibo</span></div>
      <div class="green"><span class="cap">Nuestra historia</span><div><h2 class="qt">Sin ellas este sueño no sería posible.</h2><p>Colaboramos con artesanas Shipibo-Konibo para transformar el arte ancestral en piezas audaces y duraderas.</p><button class="btn light" data-act="wom">Conoce la historia</button></div></div>
    </section>
    <section class="sec wom"><div class="wrap">
      <div class="sch"><span class="cap">Las mujeres detrás de Tigrilo</span><h2>Cada mujer tiene una historia</h2><p>Sus manos. Sus raíces. Su talento.</p></div>
      <div class="w3">${Object.entries(ARTISANS).map(([k, a]) => `<article><a href="#artesana/${k}" tabindex="-1" aria-hidden="true"><img src="${F(a.card)}" alt="" loading="lazy"></a><span class="cap">${a.at}</span><h3>${a.n}</h3><a class="lnk" href="#artesana/${k}">Conoce su historia</a></article>`).join('')}</div>
    </div></section>
    <section class="sec off grow"><div class="wrap">
      <div class="sch"><h2>Creciendo juntas</h2></div>
      <div class="nums"><div><b>10</b><span>mujeres artesanas</span></div><div><b>8</b><span>años juntas, desde 2018</span></div><div><b>2</b><span>horas de bordado a mano por bikini</span></div></div>
    </div></section>
    <section class="sec arte"><div class="wrap">
      <div class="sch"><h2>El arte y los detalles detrás de cada pieza</h2></div>
      <div class="ag">${ARTE.map(([f, c, a]) => `<img class="${c}" src="${F('arte-' + f)}" alt="${a}" loading="lazy">`).join('')}</div>
    </div></section>
    <section class="sec meet"><div class="wrap found"><img src="${F('carito-boat')}" alt="Carito" loading="lazy"><div><h2>Conoce a Carito</h2>${para([[...MEET[0].slice(0, 2), 'q'], ...MEET.slice(1)])}<p class="firma"><span>Caroline Adamy</span>Fundadora y directora creativa</p></div></div></section>
    <section class="sec began"><div class="wrap ori"><div class="orp"><img src="${F('origenes')}" alt="Una artesana Shipiba toma la mano de otra" loading="lazy"></div><div class="ort"><span class="cap">Cómo se cruzaron nuestros caminos</span><h2>Los orígenes de Tigrilo</h2>${para(ORIGINS)}<p class="sign">Con amor, Carito.</p></div></div>
      <div class="wrap pucs"><h3>Fotos de mis primeras visitas a Pucallpa</h3><div class="pg3">${PUCALLPA.map(([f, r, a], i) => `<button data-puc="${i}" style="--r:${r}" aria-label="Ver la foto en grande"><img src="${F(f)}" alt="${a}" loading="lazy"></button>`).join('')}</div></div></section>
    <section class="pil"><div class="wrap"><div class="nums"><div><b>Kené</b><span>Colaboraciones<br>Shipibo - Konibo</span></div><div><b class="b8">8<img class="btl" src="../img/photos/botella.png" alt=""></b><span>Botellas Recicladas<em>POR CADA BIKINI</em></span></div><div><b>Conservación</b><span>Compromiso con<br>la Amazonía</span></div></div></div></section>
    <section class="sec mv"><div class="wrap mvg">
      <div><span class="cap">Nuestra misión</span><p class="mvt">Crear oportunidades sostenibles para las comunidades más alejadas del Perú, preservando sus técnicas artesanales ancestrales y diseñando piezas audaces y duraderas que inspiren a las mujeres a vivir con confianza y propósito.</p></div>
      <div><span class="cap">Nuestra visión</span><p class="mvt">Inspirar a una generación de mujeres que vivan con propósito, conectadas con la naturaleza, orgullosas de sus raíces y sin miedo a ser auténticas.</p></div>
    </div></section>
    <section class="sec alz"><div class="wrap clbband"><div><span class="colab">Alianzas creativas</span><h2>Creemos en crear con propósito.</h2><p>Colaboramos con marcas y proyectos que comparten nuestra admiración por la naturaleza, el valor de nuestra cultura y el espíritu de exploración.</p><p>Descubre nuestras colaboraciones con Lovie Chocolate, Fringe Mod, Hoja Nueva y Adventure Seeker.</p></div><a class="btn line" href="#collabs">Ver las collabs</a></div></section>`;
  },
  /* one template, one story per artisan: #artesana/jovita */
  artesana(arg) {
    const k = ARTISANS[arg] ? arg : 'jovita', a = ARTISANS[k];
    return `
    <section class="arts"><div class="wrap ori">
      <div class="orp"><img src="${F(a.img)}" alt="${a.n}"></div>
      <div class="ort"><a class="crumb" href="#historia">Volver a Historia</a><span class="cap">${a.at}</span><h1>Conoce a ${a.n}</h1>${a.t.map(([es, , q]) => `<p${q ? ' class="q"' : ''}>${es}</p>`).join('')}</div>
    </div></section>
    <section class="sec off wom otras"><div class="wrap">
      <div class="sch"><h2>Sigue conociéndolas</h2></div>
      <div class="w3 w2">${Object.entries(ARTISANS).filter(([x]) => x !== k).map(([x, b]) => `<article><a href="#artesana/${x}" tabindex="-1" aria-hidden="true"><img src="${F(b.card)}" alt="" loading="lazy"></a><span class="cap">${b.at}</span><h3>${b.n}</h3><a class="lnk" href="#artesana/${x}">Conoce su historia</a></article>`).join('')}</div>
    </div></section>`;
  },
  notas() {
    const L = [['', 'Todo'], ['articulo', 'Artículos'], ['resena', 'Reseñas'], ['prensa', 'Prensa']];
    return `
    <div class="wrap chead"><span class="crumb">Tigrilo</span><h1>Notas del estudio</h1><p>Artículos, reseñas y prensa sobre Tigrilo.</p></div>
    <section class="sec notas"><div class="wrap">
      <div class="tabs">${L.map(([k, l], i) => `<button class="${i ? '' : 'on'}" data-nf="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
      <div class="snotes">${NEWS.map(([k, d, t, u, f, x, pos]) => `<a class="note" data-k="${k}" href="https://tigriloswim.com/blogs/news/${u}" target="_blank" rel="noopener"><img src="${W(BLOGIMG + f, 800)}" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}><span class="cap">${L.find(l => l[0] === k)[1].replace('Artículos', 'Artículo').replace('Reseñas', 'Reseña')} · ${d}</span><h3>${t}</h3><p>${x}</p></a>`).join('')}</div>
    </div></section>`;
  },
  contacto() {
    const WA = 'https://wa.me/13473234936?text=', M = 'info@carolineadamy.com';
    const mail = s => `<a class="lnk" href="mailto:${M}?subject=${encodeURIComponent(s)}">${M}</a>`, wa = t => `<a class="lnk" href="${WA + encodeURIComponent(t)}" target="_blank" rel="noopener">WhatsApp +1 347 323 4936</a>`;
    return `
    <div class="wrap chead"><span class="crumb">Contacto</span><h1>Hablemos</h1><p>Estamos aquí para ayudarte. Encuentra el canal adecuado para tu consulta.</p></div>
    <section class="sec contact"><div class="wrap">
      <div class="ct3">
        <article><h2>Atención al cliente</h2><p>Para consultas sobre productos, tallas, envíos y pedidos.</p><p>Atendemos de lunes a viernes, de 9 a. m. a 5 p. m. (hora ET), excepto feriados. Respondemos tu correo en 24 a 48 horas hábiles.</p><div>${wa('Hola Tigrilo, tengo una consulta.')}${mail('Atención al cliente')}</div></article>
        <article><h2>Pedidos grupales y especiales</h2><p class="ld">¿Planeas un viaje o una celebración en grupo?</p><p>Nos encanta ser parte de esos momentos especiales. Por eso, diseñamos ropas de baño a pedido.</p><p>Tenemos experiencia creando conjuntos exclusivos para novias, despedidas de soltera, lunas de miel, viajes en familia o con amigas, así como piezas coordinadas para mamá e hija.</p><p>Descubre nuestras opciones para pedidos grupales y diseños personalizados.</p><div>${wa('Hola Tigrilo, quiero un pedido grupal o personalizado.')}${mail('Pedidos grupales y especiales')}</div></article>
        <article><h2>Ventas al por mayor y colaboraciones</h2><p class="ld">¿Te gustaría tener Tigrilo en tu tienda?</p><p>Buscamos boutiques y tiendas multimarca que compartan nuestra pasión por el diseño, la naturaleza y el talento de las artesanas peruanas.</p><p>Escríbenos para conocer nuestras colecciones, precios al por mayor y condiciones de venta, o para compartirnos tu propuesta comercial.</p><div>${mail('Ventas al por mayor y colaboraciones')}</div></article>
      </div>
      <form class="cform" onsubmit="event.preventDefault();this.reset();toast('Gracias. Así te llegaría su mensaje.')">
        <h2>Escríbenos</h2>
        <label>Motivo<select name="motivo"><option>Atención al cliente</option><option>Pedidos grupales y especiales</option><option>Ventas al por mayor y colaboraciones</option></select></label>
        <label>Nombre<input name="nombre" autocomplete="name"></label>
        <label>Correo<input name="correo" type="email" required autocomplete="email"></label>
        <label>Teléfono<input name="telefono" type="tel" autocomplete="tel"></label>
        <label class="w">Mensaje<textarea name="mensaje" rows="5" required></textarea></label>
        <button class="btn">Enviar</button>
      </form>
    </div></section>`;
  },
  envios() {
    const S = [
      ['Envíos y entregas', ['Preparamos tu pedido en 1 a 2 días hábiles.', '<b>Lima Metropolitana</b>', 'Envío gratuito a Magdalena, Miraflores, San Isidro, Chorrillos, Barranco, Surco, San Borja y La Molina.', 'Tiempo de entrega de 1 a 2 días hábiles.', '<b>Resto del Perú</b>', 'Tarifa fija de S/ 15, sin mínimo de compra.', 'Tiempo de entrega de 3 a 7 días hábiles, según tu ubicación.']],
      ['Envíos internacionales', ['Envío estándar gratis en todos los pedidos, con courier y número de seguimiento. Preparamos tu pedido en 1 a 2 días hábiles y llega en unos 10 días hábiles.', 'Envío exprés con DHL por US$ 70. Llega en unos 3 días hábiles después de preparar el pedido.', 'No pagas aduanas ni impuestos de importación al recibirlo. Nosotros nos encargamos.']],
      ['Preventa', ['Algunas piezas salen en preventa porque son producciones limitadas o próximos lanzamientos. La fecha estimada de llegada está en la descripción de cada producto.']],
      ['Cambios y devoluciones', ['No se aceptan cambios ni devoluciones. Sin embargo, podemos evaluar solicitudes especiales caso por caso, previa coordinación con nuestro equipo.', 'Para ser consideradas, las prendas deben conservar sus protectores higiénicos y etiquetas originales intactos, y no haber sido usadas.']]
    ];
    return `
    <div class="wrap chead"><span class="crumb">Ayuda</span><h1>Envíos y cambios</h1></div>
    <section class="sec policy"><div class="wrap">${S.map(([t, l]) => `<section class="pol"><h2>${t}</h2><div>${l.map(p => `<p>${p}</p>`).join('')}</div></section>`).join('')}
      <section class="pol"><h2>¿Tienes una duda?</h2><div><p>Escríbenos y te ayudamos.</p><a class="lnk" href="#contacto">Ir a Contacto</a></div></section></div></section>`;
  },
  tiendas() {
    const S = [['The Showroom', 'Miraflores, Lima', 'Perú'], ['Casa Lerner', 'Lima', 'Perú'], ['Astral Point', 'Punta Hermosa', 'Perú'], ['Inkaterra Cabo Blanco', 'Cabo Blanco, Piura', 'Perú'], ['Showroom privado', 'Sol de La Molina, Lima', 'Perú', 'cita'], ['Atlas', 'Westfield UTC, San Diego', 'Estados Unidos'], ['Calle Las Ferias', 'Savannah, Georgia', 'Estados Unidos']];
    return `
    <div class="wrap chead"><span class="crumb">Tigrilo</span><h1>Dónde encontrarnos</h1><p>Tiendas donde puedes ver y probarte Tigrilo.</p></div>
    <section class="sec storesec"><div class="wrap"><div class="stores">${S.map(([n, c, k, cita]) => `<div class="store"><span class="cap">${k}</span><b>${n}</b><span>${c}</span>${cita ? `<span>Solo con cita.</span><a class="lnk" href="https://wa.me/13473234936?text=Hola%20Carito%2C%20quiero%20agendar%20una%20cita%20en%20el%20showroom%20de%20Tigrilo." target="_blank" rel="noopener">Agenda tu cita por WhatsApp</a>` : `<a class="lnk" href="https://www.google.com/maps/search/${encodeURIComponent(n + ' ' + c)}" target="_blank" rel="noopener">Ver en Google Maps</a>`}</div>`).join('')}</div></div></section>`;
  }
};

function card(x) {
  const pi = prodImg(x), sl = slidesOf(x);
  return `<div class="card" data-id="${x.id}"><a class="tile ${pi.cut ? 'cut' : ''} ${FRAMED(x) ? 'fr' : ''} ${sl.length > 1 ? 'two' : ''}" href="#ficha/${x.id}" draggable="false"><span class="trk">${sl.map(([src, c], i) => `<img class="${c}" src="${src}" alt="${i ? '' : pname(x)}" loading="lazy" draggable="false">`).join('')}</span>${sl.length > 1 ? `<span class="pts" aria-hidden="true">${sl.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>` : ''}${REV[x.p] ? '<span class="revtag">Reversible</span>' : ''}
    <div class="qa"><small>Agregar rápido</small><div class="szs">${x.sizes.map(([z, a]) => `<button class="${a ? '' : 'out'}" data-quick="${x.id}:${z}" ${a ? '' : 'disabled'}>${z}</button>`).join('')}</div></div>
    <div class="szb">${x.sizes.map(([z, a]) => `<button class="${a ? '' : 'out'}" data-quick="${x.id}:${z}" ${a ? '' : 'disabled'}>${z}</button>`).join('')}</div>
    <button class="plus" data-plus="${x.id}" aria-label="Elegir talla de ${pname(x)}" aria-expanded="false">+</button></a>
    ${colabTag(x)}<h3><a href="#ficha/${x.id}">${pname(x)}</a></h3><div class="pr">${soles(x.price)}</div></div>`;
}

/* ---------------- shop: one template for all women's pieces and for men.
   Filters: Pieza (buttons), Estilo and Color (dropdowns). The collection is no longer a filter here:
   it comes from the Colecciones page as a removable chip. One colour per print. ---------------- */
const shop = { col: '', kind: '', shape: '', color: '', shownP: 6, open: '' };
const men = () => shop.col === 'hombre';
const scope = () => shop.col ? PRODS.filter(x => x.col === shop.col) : SHOP;
const kindsIn = sc => ['top', 'bot', 'one'].filter(k => sc.some(x => x.kind === k));
const hasColor = (x, c) => (PCOLOR[x.p] || []).includes(c);
const fits = x => (!shop.kind || x.kind === shop.kind) && (!shop.shape || x.shape === shop.shape) && (!shop.color || hasColor(x, shop.color));
const cap1 = s => s[0].toUpperCase() + s.slice(1);
const KINDS_PL = { top: 'Tops', bot: 'Bottoms', one: 'Enteras' };
function shopHash() { return men() ? 'hombre' : 'bikinis' + (shop.col ? '/' + shop.col : ''); }
function renderShopAll() { renderHead(); renderFilters(); renderShop(); }
function renderHead() {
  const el = $('#shopHead'); if (!el) return;
  const c = colOf(shop.col);
  el.innerHTML = `<div class="wrap chead"><span class="crumb">${c && !men() ? '<a href="#bikinis">Bikinis</a> / Colección' : men() ? 'Tienda' : 'Mujer'}</span>
    ${men() ? `<span class="colab">Tigrilo × Adventure Seeker</span>` : ''}<h1>${c ? c.n : shop.kind === 'one' ? 'Enteras' : 'Bikinis'}</h1><p>${c ? c.line : shop.kind === 'one' ? 'Ropas de baño enteras de todas las colecciones.' : 'Todos los estampados, cada uno con su foto en modelo. Filtra por pieza, estilo o color.'}</p>
    ${c ? `<a class="lnk" href="#colecciones/${c.h}">La historia de ${c.n}</a>` : ''}</div>`;
}
function dd(key, label, value, body) {
  const on = shop.open === key;
  return `<div class="dd ${on ? 'on' : ''} ${value ? 'set' : ''}"><button class="ddb" data-ddt="${key}" aria-expanded="${on}" aria-haspopup="true">${label}${value ? `<span>: <span>${value}</span></span>` : ''}<i aria-hidden="true"></i></button><div class="ddp" role="menu">${body}</div></div>`;
}
function renderFilters() {
  const el = $('#filt'); if (!el) return;
  const sc = scope(), kinds = kindsIn(sc);
  const n = sc.filter(fits).length;
  const seg = `<div class="pz" role="group" aria-label="Pieza">${[['', 'Todo'], ...kinds.map(k => [k, KINDS_PL[k]])].map(([v, l]) => `<button class="${shop.kind === v ? 'on' : ''}" data-kind="${v}" aria-pressed="${shop.kind === v}">${l}</button>`).join('')}</div>`;
  /* Estilo: the shapes that exist for the chosen piece, grouped when Pieza is Todo */
  const groups = (shop.kind ? [shop.kind] : kinds).map(k => [k, [...new Set(sc.filter(x => x.kind === k).map(x => x.shape))]]);
  const shapeBody = `<button class="opt ${shop.shape ? '' : 'on'}" data-fshape="">Todos los estilos</button>` + groups.map(([k, list]) => `${shop.kind ? '' : `<small>${KINDS_PL[k]}</small>`}${list.map(s => `<button class="opt ${shop.shape === s && (!shop.kind || shop.kind === k) ? 'on' : ''}" data-fshape="${s}" data-fkind="${k}">${cap1(s)}</button>`).join('')}`).join('');
  /* Color: colour dot, name and the prints that carry it. One colour per print */
  const pool = SHOP.filter(x => (!shop.col || x.col === shop.col));
  const printsOf = c => printsIn(pool.filter(x => hasColor(x, c)));
  const avail = COLORS.filter(([c]) => printsOf(c).length);
  const colorBody = `<div class="cva"><button class="opt ${shop.color ? '' : 'on'}" data-fcolor="">Todos los colores</button>${avail.map(([c, l, hex]) => { const ps = printsOf(c); return `<button class="copt ${shop.color === c ? 'on' : ''}" data-fcolor="${c}"><i class="dot" style="background:${hex}"></i><b>${l}</b><span class="mini">${ps.slice(0, 5).map(p => `<i style="${swBg(p)}"></i>`).join('')}</span><small>${ps.length}</small></button>`; }).join('')}</div>`;
  const colorLabel = shop.color ? COLORS.find(c => c[0] === shop.color)[1] : '';
  const chip = shop.col && !men() ? `<button class="fchip" data-col="" aria-label="Quitar colección ${colOf(shop.col).n}">${colOf(shop.col).n}<i aria-hidden="true">&times;</i></button>` : '';
  const any = shop.kind || shop.shape || shop.color || (shop.col && !men());
  el.innerHTML = (kinds.length > 1 ? seg : '') +
    (men() ? '' : `<div class="dds">${dd('shape', 'Estilo', shop.shape ? cap1(shop.shape) : '', shapeBody)}${dd('color', 'Color', colorLabel, colorBody)}</div>`) + chip +
    `<span class="cnt">${n} ${n === 1 ? 'pieza' : 'piezas'}${any && !men() ? ` · <button class="clr" data-clear>Quitar filtros</button>` : ''}</span>`;
}
/* src is the computer photo, msrc the phone one (portrait) when it is another file */
function editTile(href, src, title, sub, rows = 2, msrc = '', cls = '') {
  return `<a class="edit ${cls}" href="${href}" style="grid-row:span ${rows}">${msrc ? `<picture><source media="(max-width: 819px)" srcset="${msrc}"><img src="${src}" alt="" loading="lazy"></picture>` : `<img src="${src}" alt="" loading="lazy">`}<span><b>${title}</b>${sub}</span></a>`;
}
function renderShop() {
  const body = $('#colBody'); if (!body) return;
  const sc = scope().filter(fits);
  if (men()) {
    body.innerHTML = `<section class="pg">${editTile('#ficha/' + sc[0].id, MEN_PHOTO(1100), 'Shorts reversibles', 'Tigrilo × Adventure Seeker · Ver el short')}${sc.map(card).join('')}</section>`;
    return layoutPins();
  }
  /* With a piece, style or colour filter on, the model photos and set tiles step aside:
     every matching piece sits in one continuous grid, so the page has no gaps. */
  if (shop.kind || shop.shape || shop.color) {
    const lim = shop.shownP * 4, vis = sc.slice(0, lim);
    body.innerHTML = sc.length ? `<section class="pg flat">${vis.map(card).join('')}</section><div class="more"><span class="count">Viendo ${vis.length} de ${sc.length} piezas</span>${sc.length > lim ? `<div class="pb"><i style="width:${vis.length / sc.length * 100}%"></i></div><button class="btn line" data-more>Ver más piezas</button>` : ''}</div>`
      : `<div class="empty"><p>No hay piezas con esos filtros.</p><button class="btn line" data-clear>Quitar filtros</button></div>`;
    return layoutPins();
  }
  const ps = printsIn(sc);
  const vis = ps.slice(0, shop.shownP);
  let out = '', lastCol = '';
  vis.forEach((p, i) => {
    const items = sc.filter(x => x.p === p), c = colOf(items[0].col);
    if (!shop.col && c.h !== lastCol) { out += `<header class="chap"><div><h2>${c.n}</h2><span class="yr">${SEASON[c.h]}</span></div><p>${c.line}</p><button class="lnk" data-col="${c.h}">Ver solo ${c.n}</button></header>`; lastCol = c.h; }
    const link = (items.find(x => x.kind === 'top') || items[0]).id, k = items.length;
    /* every print: one landscape photo, one row high (Carito, 2026-12-21). Empty cells in the last row: 1, the set tile. 2, a second landscape photo. 3, both */
    const gap = (4 - (2 + k) % 4) % 4, hole = gap % 2 === 1, second = gap >= 2 && TWO.includes(p);
    const set = tops(p).length && bots(p).length;
    const fill = hole ? `<a class="settile" href="${set ? '#ficha/' + link : '#arma'}"><i style="${swBg(p)}"></i><b>${set ? 'Set ' + items[0].pn : 'Arma tu bikini'}</b><span>${set ? 'El top y el bottom en una sola página, cada uno en su talla.' : 'Combina top y bottom del mismo estampado.'}</span><em>${set ? 'Armar el set' : 'Empezar'}</em></a>` : '';
    out += `<section class="pg ${i % 2 ? 'flip' : ''}">${editTile('#ficha/' + link, WIDE(p), items[0].pn, c.n + ' · Ver el set', 1, cover(p))}${(() => { /* on alternate prints the second photo opens its row on the left, so the two photos never stack */
      const cards = items.map(card), two = second ? editTile('#ficha/' + link, WIDE(p + '-2'), '', '', 1, '', 'sec2') : '';
      if (i % 2 && two) { cards.splice(hole ? -1 : -2, 0, two); return cards.join('') + fill; }
      return cards.join('') + fill + two; })()}</section>`;
  });
  body.innerHTML = ps.length ? out + `<div class="more"><span class="count">Viendo ${vis.length} de ${ps.length} ${ps.length === 1 ? 'estampado' : 'estampados'}</span>${ps.length > shop.shownP ? `<div class="pb"><i style="width:${vis.length / ps.length * 100}%"></i></div><button class="btn line" data-more>Ver más estampados</button>` : ''}</div>`
    : `<div class="empty"><p>No hay piezas con esos filtros.</p><button class="btn line" data-clear>Quitar filtros</button></div>`;
  layoutPins();
}

/* ---------------- router ---------------- */
function go(h, silent) {
  if (!silent) location.hash = h; else history.replaceState(null, '', '#' + h);
  render();
}
function render() {
  let h = (location.hash || '#inicio').slice(1);
  if (h.startsWith('coleccion') && !h.startsWith('colecciones')) h = 'colecciones';
  if (h === 'inicio/arma') h = 'arma';
  if (h === 'bikinis/hombre') h = 'hombre';
  if (h.startsWith('estampado-')) h = 'bikinis';
  const ent = h === 'enteras'; if (ent) h = 'bikinis';
  const i = h.indexOf('/'), name = i < 0 ? h : h.slice(0, i), arg = i < 0 ? '' : h.slice(i + 1);
  route = VIEWS[name] ? name : (name === 'carrito' ? 'carrito' : 'inicio');
  const view = route === 'carrito' ? 'ficha' : route;
  $('#view').innerHTML = VIEWS[view](arg);
  $$('.hdr nav [data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav.split(' ').includes(view)));
  $('#mnav').classList.remove('on');
  if (view === 'inicio') { builder($('#homeBuilder'), byId[BUILD_DEFAULT], { free: true }); startSlider(); }
  if (view === 'arma') builder($('#armaBuilder'), byId[BUILD_DEFAULT], { free: true, page: true });
  if (view === 'ficha') {
    const x = byId[route === 'carrito' ? SET_DEFAULT : arg] || byId[SET_DEFAULT];
    if (x.kind === 'top' || x.kind === 'bot') { let last = ''; builder($('#pdp'), x, { onDraw: (p, ids) => { if (p !== last) { last = p; renderMore(p, ids); if (ids[0] && route !== 'carrito') history.replaceState(null, '', '#ficha/' + ids[0]); } } }); }
    else single($('#pdp'), x);
  }
  if (view === 'bikinis' || view === 'hombre') {
    const c = arg.split('/')[0];
    Object.assign(shop, { col: view === 'hombre' ? 'hombre' : (colOf(c) && c !== 'hombre' ? c : ''), kind: ent ? 'one' : '', shape: '', color: '', open: '', shownP: 6 });
    renderShopAll();
  }
  if (route === 'carrito') {
    if (!cart.length) { addToCart(byId[SET_DEFAULT], 'S', 'Set Kira'); addToCart(byId['kira-tie-on-bikini-bottom-pre-order'], 'M', 'Set Kira'); }
    openCart();
  } else { $$('.side').forEach(s => s.classList.remove('on')); $('#dim').classList.remove('on'); }
  const anchor = view === 'colecciones' && arg && $('#c-' + arg);
  if (anchor) requestAnimationFrame(() => window.scrollTo(0, anchor.getBoundingClientRect().top + scrollY - stickTop()));
  else window.scrollTo(0, 0);
  if (view === 'colecciones') watchCidx();
  parent.postMessage({ t: 'route', route: view === 'ficha' && route !== 'carrito' ? 'ficha' : route, notes: (NOTES[route] || []).map(n => [n[1], n[2]]) }, '*');
  setTimeout(layoutPins, 60); setTimeout(layoutPins, 700);
}
window.addEventListener('hashchange', () => /^#editar=/.test(location.hash) ? location.reload() : render());

/* Colecciones: the index bar sticks under the header and marks the collection in view */
const stickTop = () => (innerWidth < 820 ? 58 : 68) + (($('.cidx') || {}).offsetHeight || 0) - 1;
let cidxObs;
function watchCidx() {
  if (cidxObs) cidxObs.disconnect();
  const mark = h => $$('.cidx a').forEach(a => a.classList.toggle('on', a.dataset.cidx === h));
  cidxObs = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) { mark(v.target.id.slice(2)); const a = $('.cidx a.on'); if (a && a.parentElement.scrollWidth > a.parentElement.clientWidth) a.parentElement.scrollTo({ left: a.offsetLeft - 18, behavior: 'smooth' }); } }, { rootMargin: '-35% 0px -60% 0px' });
  $$('.cblk').forEach(s => cidxObs.observe(s));
}
document.addEventListener('click', e => {
  const a = e.target.closest('.cidx a'); if (!a) return;
  const s = $('#c-' + a.dataset.cidx); if (!s) return;
  e.preventDefault(); history.replaceState(null, '', a.getAttribute('href'));
  window.scrollTo({ top: s.getBoundingClientRect().top + scrollY - stickTop(), behavior: 'smooth' });
});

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

/* mobile: the + opens size bubbles on its card */
function closePicks() { $$('.card.pick').forEach(k => { k.classList.remove('pick'); $('.plus', k).setAttribute('aria-expanded', 'false'); }); }
/* welcome card: 10% OFF for an email. Opens once per visit, never over the bag, the size guide or the comment mode. The bar on top opens it again */
const p10 = $('#p10');
function showP10() { if (document.body.classList.contains('cmode') || $('.side.on')) return; sessionStorage.p10 = 1; p10.classList.add('on'); }
function hideP10() { p10.classList.remove('on'); }
if (!sessionStorage.p10 && !/nopop/.test(location.search)) setTimeout(() => { if (!sessionStorage.p10) showP10(); }, 1400);

/* ---------------- global clicks ---------------- */
document.addEventListener('click', e => {
  /* menu links always open the page fresh, even when it is the page already open */
  const nav = e.target.closest('.hdr nav a,.mnav a');
  if (nav && nav.getAttribute('href') === location.hash) { e.preventDefault(); render(); return; }
  const t = e.target.closest('[data-act],[data-slide],[data-dot],[data-video],[data-kind],[data-more],[data-quick],[data-plus],[data-col],[data-clear],[data-ddt],[data-fshape],[data-fcolor]');
  if (shop.open && !e.target.closest('.dd')) { shop.open = ''; renderFilters(); }
  if (!e.target.closest('.card.pick')) closePicks();
  if (!t) return;
  const d = t.dataset;
  if (d.quick || d.plus) e.preventDefault();
  if (d.act === 'menu') { const m = $('#mnav'); m.classList.toggle('on'); t.setAttribute('aria-expanded', m.classList.contains('on')); }
  if (d.act === 'cart') openCart();
  if (d.act === 'guide') gEd = null, guide(d.gid ? byId[d.gid] : null);
  if (d.act === 'close') closeSide();
  if (d.act === 'wom') window.scrollTo({ top: $('.wom').getBoundingClientRect().top + scrollY - $('.hdr').offsetHeight, behavior: 'smooth' });
  if (d.act === 'vclose') $('#vmodal').classList.remove('on');
  if (d.act === 'pay') toast('Aquí sigue el checkout de Shopify.');
  if (d.slide) { slide(+d.slide); startSlider(); }
  if (d.dot) { slide(0, +d.dot); startSlider(); }
  if (d.video) video(F(d.video));
  const shopChange = () => { history.replaceState(null, '', '#' + shopHash()); renderShopAll(); };
  if (d.col !== undefined) {
    shop.col = d.col; shop.shownP = 6;
    if (shop.kind && !kindsIn(scope()).includes(shop.kind)) shop.kind = '';
    shopChange(); if (t.closest('.chap')) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (t.hasAttribute('data-clear')) { Object.assign(shop, { col: men() ? 'hombre' : '', kind: '', shape: '', color: '', open: '', shownP: 6 }); shopChange(); }
  if (d.kind !== undefined) { shop.kind = d.kind; if (shop.shape && !scope().some(x => x.kind === shop.kind && x.shape === shop.shape) && shop.kind) shop.shape = ''; shop.shownP = 6; renderShopAll(); }
  if (d.ddt) { shop.open = shop.open === d.ddt ? '' : d.ddt; renderFilters(); }
  if (d.fshape !== undefined) { shop.shape = d.fshape; if (d.fkind && !shop.kind) shop.kind = d.fkind; shop.open = ''; shop.shownP = 6; renderFilters(); renderShop(); }
  if (d.fcolor !== undefined) { shop.color = d.fcolor; shop.open = ''; shop.shownP = 6; renderFilters(); renderShop(); }
  if (t.hasAttribute('data-more')) { shop.shownP += 6; renderShop(); }
  if (d.quick) { const [id, z] = d.quick.split(':'), x = byId[id]; addToCart(x, z); toast(pname(x) + ', talla ' + z + ', agregado'); }
  if (d.plus) { const c = t.closest('.card'), on = !c.classList.contains('pick'); closePicks(); c.classList.toggle('pick', on); t.setAttribute('aria-expanded', on); }
  if (d.quick) closePicks();
  if (d.act === 'p10') showP10();
  if (d.act === 'p10x') hideP10();
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('a[data-act]:not([href])')) { e.preventDefault(); e.target.click(); } if (e.key === 'Escape') { hideP10(); if ($('.side.on')) closeSide(); $('#vmodal').classList.remove('on'); if (shop.open) { shop.open = ''; renderFilters(); } } });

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
  if (m.t === 'esc') hideP10();
  if (m.t === 'notes') { notesOn = m.on; document.body.classList.toggle('notes', notesOn); openBub = -1; layoutPins(); }
  if (m.t === 'go') go(m.route);
  if (m.t === 'cmode') setCmode(m.on);
  if (m.t === 'sizes') szLoad(m.rows || []);
  if (m.t === 'comments') { comments = m.list || []; drawComments(); }
  if (m.t === 'cgo') { const go2 = () => { window.scrollTo({ top: Math.max(0, m.y - 160), behavior: 'smooth' }); cFocus = m.id; drawComments(); }; if (curKey() !== m.route) { location.hash = m.route; setTimeout(go2, 500); } else go2(); }
  if (m.t === 'focus') {
    const n = (NOTES[route] || [])[m.i]; if (!n) return;
    const el = $$(n[0]).find(x => x.offsetParent !== null); if (!el) return;
    if (!el.closest('.side')) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'smooth' });
    openBub = m.i; setTimeout(() => { layoutPins(); const p = $(`.pin[data-i="${m.i}"]`); if (p) p.classList.add('hl'); }, 450);
  }
});

/* ---------------- comments: the guide's comment mode. Click a point, the guide opens the form ---------------- */
let comments = [], cFocus = '', cTemp = null;
const curKey = () => (location.hash || '#inicio').slice(1) || 'inicio';
const devNow = () => innerWidth < 820 ? 'mob' : 'desk';
function setCmode(on) {
  if (on) hideP10();
  document.body.classList.toggle('cmode', on);
  let sh = $('#cshield');
  if (on && !sh) { sh = document.createElement('div'); sh.id = 'cshield'; sh.innerHTML = '<span>Toca el punto que quieres comentar</span>'; document.body.appendChild(sh); sh.addEventListener('click', cClick); }
  if (!on) { if (sh) sh.remove(); cTemp = null; drawComments(); }
}
function cClick(e) {
  cTemp = { x: e.clientX / innerWidth, y: e.clientY + scrollY };
  drawComments();
  parent.postMessage({ t: 'cnew', route: curKey(), x: cTemp.x, y: cTemp.y, device: devNow() }, '*');
}
function drawComments() {
  let layer = $('#cpins');
  if (!layer) { layer = document.createElement('div'); layer.id = 'cpins'; document.body.appendChild(layer); layer.addEventListener('click', e => { const p = e.target.closest('.cpin[data-id]'); if (p) { cFocus = p.dataset.id; drawComments(); parent.postMessage({ t: 'cfocus', id: p.dataset.id }, '*'); } }); }
  const here = comments.filter(c => c.route === curKey() && c.device === devNow());
  layer.innerHTML = here.map(c => `<button class="cpin ${c.status === 'done' ? 'done' : ''} ${c.id === cFocus ? 'on' : ''}" data-id="${c.id}" style="left:min(${c.x * 100}%, calc(100% - 32px));top:${c.y}px" aria-label="Comentario ${c.n}">${c.n}</button>`).join('') +
    (cTemp ? `<span class="cpin new" style="left:${cTemp.x * 100}%;top:${cTemp.y}px">+</span>` : '');
}
window.addEventListener('hashchange', () => { cTemp = null; setTimeout(drawComments, 80); });
window.addEventListener('resize', drawComments);

/* announcement bar: the messages rotate */
setInterval(() => { const l = $$('.ann span'); if (l.length < 2 || document.hidden) return; const i = l.findIndex(x => x.classList.contains('on')); l[i].classList.remove('on'); l[(i + 1) % l.length].classList.add('on'); }, 4500);
/* a click or tap outside the 10% card closes it and does nothing else */
document.addEventListener('click', e => { if (p10.classList.contains('on') && !e.target.closest('#p10,[data-act="p10"],#tk')) { e.preventDefault(); e.stopPropagation(); hideP10(); } }, true);
/* card photos on a phone: native swipe, the dots follow. With a mouse (phone view on a computer) the photo can be dragged */
document.addEventListener('scroll', e => { const t = e.target; if (!t.classList || !t.classList.contains('trk')) return; const i = Math.round(t.scrollLeft / t.clientWidth), p = t.nextElementSibling; if (p && p.classList.contains('pts')) [...p.children].forEach((d, k) => d.classList.toggle('on', k === i)); }, true);
let drag = null;
document.addEventListener('pointerdown', e => { const t = e.pointerType === 'mouse' && e.button === 0 && innerWidth < 820 && e.target.closest('.trk'); drag = t ? { t, x: e.clientX, l: t.scrollLeft, moved: false } : null; });
document.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { drag.moved = true; drag.t.classList.add('drag'); } if (drag.moved) drag.t.scrollLeft = drag.l - dx; });
document.addEventListener('pointerup', e => { if (!drag) return; const { t, x, l, moved } = drag; drag = null; if (!moved) return; const w = t.clientWidth, dx = e.clientX - x, n = Math.max(0, Math.min(t.children.length - 1, Math.round(l / w) + (dx < -30 ? 1 : dx > 30 ? -1 : 0))); t.scrollTo({ left: n * w, behavior: 'smooth' }); setTimeout(() => t.classList.remove('drag'), 350); const stop = ev => { ev.preventDefault(); ev.stopPropagation(); }; addEventListener('click', stop, true); setTimeout(() => removeEventListener('click', stop, true), 60); });
renderCart();
render();
drawComments();
